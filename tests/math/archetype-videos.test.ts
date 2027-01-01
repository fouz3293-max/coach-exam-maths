import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { BAC_ARCHETYPES, DEFAULT_ARCHETYPES, getArchetypeById } from '@/domain/archetypes';
import {
  AUX_GEOM_VIDEO_LESSON,
  REC_TYPE1_VIDEO_LESSON,
  REC_TYPE2_VIDEO_LESSON,
  REC_TYPE3_VIDEO_LESSON,
  getVideoLessonForArchetype,
} from '@/lib/videos/archetype-videos';

describe('Archetype Explanatory Video Lessons', () => {
  it('provides a dedicated 7-scene MP4 video lesson for Récurrence Type 1 (suites_rec_type1)', () => {
    const rec1 = getArchetypeById('suites_rec_type1');
    expect(rec1).toBeDefined();
    const lesson = getVideoLessonForArchetype(rec1!);
    expect(lesson).toEqual(REC_TYPE1_VIDEO_LESSON);
    expect(lesson.mp4Url).toContain('/videos/cours-recurrence-methode.mp4');
    expect(lesson.chaptersJsonUrl).toContain('/videos/cours-recurrence-methode.chapters.json');
    expect(lesson.scenes.length).toBe(7);
  });

  it('provides a dedicated cloned-voice MP4 video lesson for Suite auxiliaire géométrique (suites_aux_geom)', () => {
    const auxGeom = getArchetypeById('suites_aux_geom');
    expect(auxGeom).toBeDefined();
    const lesson = getVideoLessonForArchetype(auxGeom!);
    expect(lesson).toEqual(AUX_GEOM_VIDEO_LESSON);
    expect(lesson.mp4Url).toContain('/videos/cours-suite-aux-geom.mp4');
    expect(lesson.chaptersJsonUrl).toContain('/videos/cours-suite-aux-geom.chapters.json');
    expect(lesson.scenes.length).toBe(4);
  });

  it('provides dedicated cloned-voice MP4 video lessons for Récurrence Type 2 and Type 3', () => {
    const rec2 = getArchetypeById('suites_rec_type2');
    const rec3 = getArchetypeById('suites_rec_type3');
    expect(rec2).toBeDefined();
    expect(rec3).toBeDefined();
    expect(getVideoLessonForArchetype(rec2!)).toEqual(REC_TYPE2_VIDEO_LESSON);
    expect(getVideoLessonForArchetype(rec2!).mp4Url).toContain('/videos/cours-rec-type2.mp4');
    expect(getVideoLessonForArchetype(rec3!)).toEqual(REC_TYPE3_VIDEO_LESSON);
    expect(getVideoLessonForArchetype(rec3!).mp4Url).toContain('/videos/cours-rec-type3.mp4');
  });

  it('provides a valid multi-scene interactive lesson and existing MP4 + chapters JSON for all 28 official Bac archetypes', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    expect(DEFAULT_ARCHETYPES.length).toBe(80);
    for (const arch of BAC_ARCHETYPES) {
      const lesson = getVideoLessonForArchetype(arch);
      expect(lesson.archetypeId).toBe(arch.id);
      expect(lesson.mp4Url).toBeDefined();
      expect(lesson.chaptersJsonUrl).toBeDefined();

      const mp4Rel = lesson.mp4Url!.split('?')[0].replace(/^\//, '');
      const chRel = lesson.chaptersJsonUrl!.split('?')[0].replace(/^\//, '');
      expect(fs.existsSync(path.join(publicDir, mp4Rel))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, chRel))).toBe(true);

      expect(lesson.scenes.length).toBeGreaterThanOrEqual(3);
      for (const scene of lesson.scenes) {
        expect(scene.narration.length).toBeGreaterThan(20);
        expect(scene.cards.length).toBeGreaterThanOrEqual(1);
      }
    }
  });
});
