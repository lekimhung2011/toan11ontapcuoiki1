import { lessonData as rawLessonData } from '../data/lessonData';
import type {
  Chapter,
  ContentTopic,
  Example,
  LessonData,
  LessonItem,
  ExamDef,
  BlueprintSlot,
} from '../types/lesson';

const raw = (rawLessonData ?? {}) as Partial<LessonData>;

export const data: LessonData = {
  title: typeof raw.title === 'string' && raw.title.trim() ? raw.title : 'Ôn tập cuối kì 1 Toán 11',
  school: typeof raw.school === 'string' ? raw.school : '',
  durationMinutes: typeof raw.durationMinutes === 'number' && raw.durationMinutes > 0 ? raw.durationMinutes : 90,
  chapters: Array.isArray(raw.chapters) ? raw.chapters : [],
  contents: Array.isArray(raw.contents) ? raw.contents : [],
  examples: Array.isArray(raw.examples) ? raw.examples : [],
  items: Array.isArray(raw.items) ? raw.items : [],
  exams: Array.isArray(raw.exams) ? raw.exams : [],
  blueprint: Array.isArray(raw.blueprint) ? raw.blueprint : [],
};

export const chapterById = new Map<number, Chapter>();
data.chapters.forEach((ch) => chapterById.set(ch.id, ch));

export const contentById = new Map<number, ContentTopic>();
data.contents.forEach((c) => contentById.set(c.id, c));

export const itemById = new Map<string, LessonItem>();
data.items.forEach((item) => itemById.set(item.id, item));

export const contentsByChapter = new Map<number, ContentTopic[]>();
data.chapters.forEach((ch) => contentsByChapter.set(ch.id, []));
data.contents.forEach((c) => {
  const list = contentsByChapter.get(c.chapter) ?? [];
  list.push(c);
  contentsByChapter.set(c.chapter, list);
});

export const examplesByContent = new Map<number, Example[]>();
data.examples.forEach((ex) => {
  const list = examplesByContent.get(ex.contentId) ?? [];
  list.push(ex);
  examplesByContent.set(ex.contentId, list);
});

export const itemsByContent = new Map<number, LessonItem[]>();
data.items.forEach((item) => {
  if (item.contentId == null) return;
  const list = itemsByContent.get(item.contentId) ?? [];
  list.push(item);
  itemsByContent.set(item.contentId, list);
});

/**
 * Resolve all items related to a content topic, including DT2 statements
 * whose statementMeta references that contentId.
 */
export function getPracticeItemsForContent(contentId: number): LessonItem[] {
  const direct = itemsByContent.get(contentId) ?? [];
  const seen = new Set<string>(direct.map((i) => i.id));
  const extra: LessonItem[] = [];
  for (const item of data.items) {
    if (seen.has(item.id)) continue;
    if (
      item.type === 'DT2' &&
      Array.isArray(item.statementMeta) &&
      item.statementMeta.some((m) => m?.contentId === contentId)
    ) {
      extra.push(item);
      seen.add(item.id);
    }
  }
  return [...direct, ...extra];
}

export function getExamById(examId: string): ExamDef | undefined {
  return data.exams.find((e) => e.id === examId);
}

export function getBlueprintSlots(): BlueprintSlot[] {
  return [...data.blueprint].sort((a, b) => a.number - b.number);
}
