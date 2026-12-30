'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Download,
  Film,
  Layers,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { Archetype } from '@/domain/types';
import {
  getVideoLessonForArchetype,
  type VideoCardTone,
  type VideoChapterTimestamp,
} from '@/lib/videos/archetype-videos';
import { MathText } from './MathText';

interface ArchetypeVideoModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly archetype: Archetype;
}

const CARD_TONE_CLASSES: Record<
  VideoCardTone,
  { border: string; bg: string; badge: string }
> = {
  neutral: {
    border: 'border-slate-200',
    bg: 'bg-slate-50',
    badge: 'bg-slate-200 text-slate-800',
  },
  indigo: {
    border: 'border-indigo-200',
    bg: 'bg-indigo-50/70',
    badge: 'bg-indigo-100 text-indigo-800',
  },
  emerald: {
    border: 'border-emerald-200',
    bg: 'bg-emerald-50/70',
    badge: 'bg-emerald-100 text-emerald-900',
  },
  amber: {
    border: 'border-amber-200',
    bg: 'bg-amber-50/70',
    badge: 'bg-amber-100 text-amber-900',
  },
  rose: {
    border: 'border-rose-200',
    bg: 'bg-rose-50/70',
    badge: 'bg-rose-100 text-rose-900',
  },
};

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = String(s % 60).padStart(2, '0');
  return `${m}:${rem}`;
}

export function ArchetypeVideoModal({
  isOpen,
  onClose,
  archetype,
}: ArchetypeVideoModalProps) {
  const lesson = getVideoLessonForArchetype(archetype);
  const hasMp4 = Boolean(lesson.mp4Url);

  const [viewMode, setViewMode] = useState<'mp4' | 'interactive'>(
    hasMp4 ? 'mp4' : 'interactive',
  );
  const [chapters, setChapters] = useState<VideoChapterTimestamp[]>([]);
  const [currentVideoSec, setCurrentVideoSec] = useState(0);

  // Interactive slideshow state
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlayingSlides, setIsPlayingSlides] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setViewMode(hasMp4 ? 'mp4' : 'interactive');
    setSceneIdx(0);
    setIsPlayingSlides(false);
    setCurrentVideoSec(0);
  }, [archetype.id, hasMp4, isOpen]);

  // Load chapter timestamps JSON when MP4 exists
  useEffect(() => {
    if (!isOpen || !lesson.chaptersJsonUrl) {
      setChapters([]);
      return;
    }
    let alive = true;
    fetch(lesson.chaptersJsonUrl)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { chapters?: VideoChapterTimestamp[] } | null) => {
        if (alive && data?.chapters) {
          setChapters(data.chapters);
        }
      })
      .catch(() => {
        // Fallback if chapters json not yet loaded
      });
    return () => {
      alive = false;
    };
  }, [isOpen, lesson.chaptersJsonUrl]);

  // Interactive slideshow timer + Web Speech French voiceover
  useEffect(() => {
    if (!isOpen || viewMode !== 'interactive' || !isPlayingSlides) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }

    const currentScene = lesson.scenes[sceneIdx];
    if (!currentScene) return;

    let timer: ReturnType<typeof setTimeout> | null = null;
    const advance = () => {
      if (sceneIdx + 1 < lesson.scenes.length) {
        setSceneIdx((i) => i + 1);
      } else {
        setIsPlayingSlides(false);
      }
    };

    if (
      voiceEnabled &&
      typeof window !== 'undefined' &&
      'speechSynthesis' in window
    ) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(currentScene.narration);
      utter.lang = 'fr-FR';
      utter.rate = 1.02;
      const voices = window.speechSynthesis.getVoices();
      const frVoice = voices.find((v) => v.lang.toLowerCase().startsWith('fr'));
      if (frVoice) utter.voice = frVoice;
      utter.onend = () => {
        timer = setTimeout(advance, 650);
      };
      utter.onerror = () => {
        timer = setTimeout(advance, currentScene.defaultDurationSec * 1000);
      };
      window.speechSynthesis.speak(utter);
    } else {
      timer = setTimeout(advance, currentScene.defaultDurationSec * 1000);
    }

    return () => {
      if (timer) clearTimeout(timer);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isOpen, viewMode, isPlayingSlides, sceneIdx, voiceEnabled, lesson.scenes]);

  if (!isOpen) return null;

  const activeChapterIdx = (() => {
    if (chapters.length === 0) return 0;
    let idx = 0;
    for (let i = 0; i < chapters.length; i++) {
      if (currentVideoSec >= chapters[i].startSec - 0.15) {
        idx = i;
      }
    }
    return idx;
  })();

  const jumpToChapter = (startSec: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = startSec;
    void el.play().catch(() => undefined);
  };

  const currentScene = lesson.scenes[sceneIdx] ?? lesson.scenes[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-xs">
      <div className="relative my-6 w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-900 px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500 text-white shadow-xs">
              <Film className="h-5 w-5" />
            </span>
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                <span>Capsule Vidéo Méthode Bac</span>
                <span>·</span>
                <span>{lesson.themeLabel}</span>
                <span>·</span>
                <span>~{lesson.typicalPoints} pts</span>
              </div>
              <h2 className="text-base font-bold text-white">{lesson.title}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {hasMp4 && (
              <div className="inline-flex rounded-lg bg-slate-800 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => {
                    setIsPlayingSlides(false);
                    setViewMode('mp4');
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
                    viewMode === 'mp4'
                      ? 'bg-indigo-600 text-white shadow-2xs'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Film className="h-3.5 w-3.5" />
                  Vidéo HD (MP4)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    videoRef.current?.pause();
                    setViewMode('interactive');
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
                    viewMode === 'interactive'
                      ? 'bg-indigo-600 text-white shadow-2xs'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Fiches pas à pas
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la vidéo"
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="max-h-[80vh] overflow-y-auto p-6">
          {viewMode === 'mp4' && lesson.mp4Url ? (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-lg">
                <video
                  ref={videoRef}
                  src={lesson.mp4Url}
                  controls
                  playsInline
                  preload="metadata"
                  onTimeUpdate={(e) =>
                    setCurrentVideoSec(e.currentTarget.currentTime)
                  }
                  className="aspect-video w-full bg-slate-950"
                />
              </div>

              {/* Chapters bar */}
              {chapters.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Chapitres de la démonstration (cliquer pour accéder à l’étape)
                    </span>
                    <a
                      href={lesson.mp4Url}
                      download={`${lesson.archetypeId}-methode-bac.mp4`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      <Download className="h-3.5 w-3.5 text-indigo-600" />
                      Télécharger la vidéo (.mp4)
                    </a>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                    {chapters.map((ch, idx) => {
                      const isActive = idx === activeChapterIdx;
                      return (
                        <button
                          key={ch.sceneId}
                          type="button"
                          onClick={() => jumpToChapter(ch.startSec)}
                          className={`flex flex-col items-start rounded-xl border p-2.5 text-left transition ${
                            isActive
                              ? 'border-indigo-500 bg-indigo-50/80 ring-1 ring-indigo-500'
                              : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex w-full items-center justify-between text-[10px] font-bold uppercase tracking-wide text-indigo-600">
                            <span>Étape {idx + 1}</span>
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-600">
                              {formatTime(ch.startSec)}
                            </span>
                          </div>
                          <div className="mt-1 line-clamp-2 text-xs font-semibold text-slate-900">
                            <MathText inline content={ch.title} />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Interactive step-by-step animated player (works for all 28 archetypes) */
            <div className="space-y-4">
              {/* Stepper controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlayingSlides((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-2xs hover:bg-indigo-700"
                  >
                    {isPlayingSlides ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        Lecture commentée
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setVoiceEnabled((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    {voiceEnabled ? (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-indigo-600" />
                        Voix activée
                      </>
                    ) : (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-slate-400" />
                        Muet
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={sceneIdx === 0}
                    onClick={() => {
                      setIsPlayingSlides(false);
                      setSceneIdx((i) => Math.max(0, i - 1));
                    }}
                    className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="px-2 text-xs font-bold text-slate-700">
                    Scène {sceneIdx + 1} / {lesson.scenes.length}
                  </span>
                  <button
                    type="button"
                    disabled={sceneIdx >= lesson.scenes.length - 1}
                    onClick={() => {
                      setIsPlayingSlides(false);
                      setSceneIdx((i) =>
                        Math.min(lesson.scenes.length - 1, i + 1),
                      );
                    }}
                    className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Slide canvas */}
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <div>
                  <span className="inline-block rounded-md bg-indigo-100 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-indigo-800">
                    {currentScene.stepBadge}
                  </span>
                  <h3 className="mt-2 text-xl font-extrabold text-slate-900">
                    <MathText inline content={currentScene.title} />
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600">
                    <MathText inline content={currentScene.subtitle} />
                  </p>
                </div>

                <div
                  className={`grid gap-4 ${
                    currentScene.cards.length > 1 ? 'md:grid-cols-2' : ''
                  }`}
                >
                  {currentScene.cards.map((card, cIdx) => {
                    const tone = CARD_TONE_CLASSES[card.tone];
                    return (
                      <div
                        key={cIdx}
                        className={`rounded-2xl border-2 p-4 ${tone.border} ${tone.bg}`}
                      >
                        {card.badge && (
                          <span
                            className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-bold ${tone.badge}`}
                          >
                            {card.badge}
                          </span>
                        )}
                        <h4 className="mt-2 text-sm font-bold text-slate-900">
                          <MathText inline content={card.heading} />
                        </h4>
                        <div className="mt-2 text-sm text-slate-800">
                          <MathText content={card.content} />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs font-semibold text-amber-950">
                  <span className="mr-2 rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-slate-950">
                    À retenir
                  </span>
                  <MathText inline content={currentScene.takeaway} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
