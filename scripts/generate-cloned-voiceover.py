#!/usr/bin/env python3
"""
Générateur de voix off clonée (voix réelle de l'enseignant — Coach Fouzi)
100 % local et hors-ligne via Chatterbox Multilingual Q4 ONNX.

Respecte les règles acoustiques optimales du modèle :
- Phrases courtes et naturelles (75–98 caractères), diction mathématique fluide
- Détection et coupe nette des artefacts de fin (`detect_clean_speech_end`)
- Chaîne vocale studio (filtre passe-haut, égalisation chaleur/présence, compression douce, normalisation broadcast)
"""
from __future__ import annotations

import os
import re
import subprocess
import sys
import time
from pathlib import Path

AUDIO_TOOLS = Path("/Users/fouzimezouari/.gemini/antigravity/scratch/audio-tools")
REF_AUDIO = AUDIO_TOOLS / "voices" / "coach_fouzi_ref_19s.wav"

if str(AUDIO_TOOLS) not in sys.path:
    sys.path.insert(0, str(AUDIO_TOOLS))

from chatterbox_local_onnx import LocalChatterboxMultilingual  # noqa: E402


VOICE_SCRIPTS: dict[str, list[list[str]]] = {
    "suites_rec_type1": [
        [
            "Bienvenue dans cette capsule méthode Bac sur la démonstration par récurrence de type un.",
            "Comme une file de dominos, elle prouve qu'une égalité est vraie pour tout entier naturel.",
        ],
        [
            "Prenons le sujet officiel Métropole deux mille vingt-quatre sur une somme géométrique.",
            "L'objectif est de démontrer par récurrence la formule explicite affichée à l'écran.",
        ],
        [
            "Première étape : commence toujours par nommer clairement la propriété au rang enne.",
            "Attention au piège : une propriété est une égalité complète entre guillemets, jamais un nombre.",
        ],
        [
            "Deuxième étape : l'initialisation au premier rang, ici pour enne égale zéro.",
            "Calcule séparément le membre de gauche puis celui de droite : tous deux valent quatre.",
        ],
        [
            "Troisième étape : l'hérédité. Fixe un seul entier ka où la propriété est supposée vraie.",
            "Ne suppose jamais qu'elle est vraie pour tout enne, sinon tu supposes déjà la conclusion.",
        ],
        [
            "Dans le calcul au rang suivant, fais apparaître la somme au rang ka pour injecter l'hypothèse.",
            "Réduis ensuite les termes, puis factorise par vingt pour obtenir exactement la formule cible.",
        ],
        [
            "Dernière étape : conclus explicitement par le principe de récurrence pour tout entier naturel.",
            "Relis ta copie avec ces cinq critères du barème : tous tes points sont verrouillés.",
        ],
    ],
}


def probe_duration(path: Path) -> float:
    out = (
        subprocess.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "format=duration",
                "-of",
                "default=noprint_wrappers=1:nokey=1",
                str(path),
            ]
        )
        .decode()
        .strip()
    )
    return float(out)


def detect_clean_speech_end(wav_path: Path) -> float | None:
    """Coupe toute respiration ou traînée après un silence >= 0.42s en fin de prise."""
    total = probe_duration(wav_path)
    proc = subprocess.run(
        [
            "ffmpeg",
            "-i",
            str(wav_path),
            "-af",
            "silencedetect=n=-30dB:d=0.42",
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    matches = re.findall(r"silence_start:\s*([0-9.]+)", proc.stderr)
    for m in reversed(matches):
        t = float(m)
        if t > total * 0.55:
            return min(total, t + 0.08)
    return None


def polish_subtake(raw_wav: Path, clean_wav: Path) -> float:
    clean_end = detect_clean_speech_end(raw_wav)
    trim_wav = raw_wav.with_name(raw_wav.stem + "_trim.wav")
    trim_filter = (
        "silenceremove=start_periods=1:start_threshold=-38dB:detection=peak,"
        "areverse,silenceremove=start_periods=1:start_threshold=-38dB:detection=peak,areverse"
    )
    cmd = ["ffmpeg", "-y", "-i", str(raw_wav)]
    if clean_end is not None:
        cmd.extend(["-to", f"{clean_end:.3f}"])
    cmd.extend(["-af", trim_filter, "-ar", "48000", "-ac", "2", str(trim_wav)])
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    dur = probe_duration(trim_wav)
    fade_start = max(0.05, dur - 0.06)
    af_chain = ",".join(
        [
            "highpass=f=75",
            "equalizer=f=180:t=q:w=1.1:g=2.2",
            "equalizer=f=3000:t=q:w=1.2:g=2.8",
            "equalizer=f=8500:t=q:w=0.9:g=1.5",
            "acompressor=threshold=-17dB:ratio=2.5:attack=8:release=130:makeup=3.0",
            f"afade=t=out:st={fade_start:.3f}:d=0.06",
            "loudnorm=I=-16:TP=-1.5:LRA=9",
        ]
    )
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(trim_wav),
            "-af",
            af_chain,
            "-ar",
            "48000",
            "-ac",
            "2",
            str(clean_wav),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    if trim_wav.exists():
        trim_wav.unlink()
    return probe_duration(clean_wav)


def join_subtakes_with_pause(takes: list[Path], out_scene_wav: Path, pause_sec: float = 0.28) -> float:
    if len(takes) == 1:
        os.replace(takes[0], out_scene_wav)
        return probe_duration(out_scene_wav)

    inputs: list[str] = []
    filter_parts: list[str] = []
    concat_refs: list[str] = []
    idx = 0
    for i, take in enumerate(takes):
        inputs.extend(["-i", str(take)])
        concat_refs.append(f"[{idx}:a]")
        idx += 1
        if i + 1 < len(takes):
            inputs.extend(["-f", "lavfi", "-t", f"{pause_sec:.2f}", "-i", "anullsrc=r=48000:cl=stereo"])
            concat_refs.append(f"[{idx}:a]")
            idx += 1

    total_segments = len(concat_refs)
    filter_parts.append(f"{''.join(concat_refs)}concat=n={total_segments}:v=0:a=1[outa]")
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            *inputs,
            "-filter_complex",
            ";".join(filter_parts),
            "-map",
            "[outa]",
            "-ar",
            "48000",
            "-ac",
            "2",
            str(out_scene_wav),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    return probe_duration(out_scene_wav)


def main() -> None:
    archetype_id = sys.argv[1] if len(sys.argv) > 1 else "suites_rec_type1"
    out_dir = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(f"/tmp/bac-cloned-vo-{archetype_id}")
    out_dir.mkdir(parents=True, exist_ok=True)

    if archetype_id not in VOICE_SCRIPTS:
        raise SystemExit(f"Aucun script vocal défini pour {archetype_id}")

    if not REF_AUDIO.exists():
        raise FileNotFoundError(f"Échantillon vocal introuvable : {REF_AUDIO}")

    scenes = VOICE_SCRIPTS[archetype_id]
    cpu_threads = min(8, max(4, (os.cpu_count() or 4)))
    tts = LocalChatterboxMultilingual(threads=cpu_threads)

    for s_idx, sub_lines in enumerate(scenes):
        final_scene_wav = out_dir / f"scene-{s_idx}.wav"
        if final_scene_wav.exists() and final_scene_wav.stat().st_size > 20_000:
            dur = probe_duration(final_scene_wav)
            if 3.0 <= dur <= 22.0:
                print(f"[Scène {s_idx + 1}/{len(scenes)}] Déjà en cache ({dur:.2f}s)", flush=True)
                continue

        polished_takes: list[Path] = []
        for p_idx, line in enumerate(sub_lines):
            raw_wav = out_dir / f"raw_s{s_idx}_p{p_idx}.wav"
            clean_wav = out_dir / f"clean_s{s_idx}_p{p_idx}.wav"

            for attempt, (exag, rep) in enumerate([(0.48, 1.20), (0.42, 1.30), (0.45, 1.25)], start=1):
                t0 = time.perf_counter()
                tts.synthesize(
                    text=line,
                    lang="fr",
                    ref_audio=REF_AUDIO,
                    out_path=raw_wav,
                    exaggeration=exag,
                    repetition_penalty=rep,
                    max_new_tokens=290,
                    normalize=True,
                )
                dur = polish_subtake(raw_wav, clean_wav)
                print(
                    f"  -> Scène {s_idx + 1}.{p_idx + 1} (essai {attempt}): {dur:.2f}s en {time.perf_counter() - t0:.1f}s",
                    flush=True,
                )
                if 2.0 <= dur <= 10.5:
                    break
                print(f"  WARN durée atypique ({dur:.2f}s), nouvel essai...", flush=True)

            if raw_wav.exists():
                raw_wav.unlink()
            polished_takes.append(clean_wav)

        scene_dur = join_subtakes_with_pause(polished_takes, final_scene_wav, pause_sec=0.28)
        for p in polished_takes:
            if p.exists():
                p.unlink()
        print(f"✓ Scène {s_idx + 1}/{len(scenes)} assemblée : {scene_dur:.2f}s -> {final_scene_wav.name}", flush=True)


if __name__ == "__main__":
    main()
