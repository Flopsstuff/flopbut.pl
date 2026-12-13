import type { Locale } from '../config.ts';

type Localized = Record<Locale, string>;

export interface CrewMember {
  name: string;
  role: Localized;
  /** The model behind the agent. Proper nouns, so it stays the same in every locale. */
  engine?: string;
  /** The human gets a different visual treatment - he is the punchline of the list. */
  human?: boolean;
}

/**
 * The actual roster of the Paperclip company that runs the projects, this page included, plus
 * the agents that live outside it: Grokbot, the coding bots in Grok under one identity, Argus,
 * a Hermes Agent of his own, and Keryx, the speaker that gives Hermes a voice.
 * Order matters: it reads as a shift rota, ending on the one person who is not an agent.
 */
export const crew: CrewMember[] = [
  {
    name: 'Argus',
    role: { en: 'Personal assistant', ru: 'Личный ассистент', pl: 'Osobisty asystent' },
    engine: 'Hermes · GPT Astra 6.3',
  },
  {
    name: 'Prospero',
    role: { en: 'Chief executive', ru: 'Директор', pl: 'Dyrektor' },
    engine: 'Claude Fable',
  },
  {
    name: 'Daedalus',
    role: { en: 'Chief technology', ru: 'Технический директор', pl: 'Dyrektor techniczny' },
    engine: 'Claude Opus',
  },
  {
    name: 'Hermes',
    role: { en: 'Management', ru: 'Менеджер', pl: 'Menedżer' },
    engine: 'GPT-5.6 Sol',
  },
  {
    name: 'Wayland',
    role: { en: 'Engineering', ru: 'Инженер', pl: 'Inżynier' },
    engine: 'Claude Opus',
  },
  {
    name: 'Aldric',
    role: { en: 'Engineering', ru: 'Инженер', pl: 'Inżynier' },
    engine: 'GPT-5.6 Sol',
  },
  {
    name: 'Lyra',
    role: { en: 'Engineering', ru: 'Инженер', pl: 'Inżynier' },
    engine: 'Gemini 3.1 Pro',
  },
  {
    name: 'Soren',
    role: { en: 'Engineering', ru: 'Инженер', pl: 'Inżynier' },
    engine: 'Cursor Composer',
  },
  {
    name: 'Orion',
    role: { en: 'Engineering', ru: 'Инженер', pl: 'Inżynier' },
    engine: 'Qwen3-Coder',
  },
  {
    name: 'Vesper',
    role: { en: 'Engineering', ru: 'Инженер', pl: 'Inżynier' },
    engine: 'Grok 4.7',
  },
  {
    name: 'Grokbot',
    role: { en: 'Engineering, as a pack', ru: 'Инженеры, стаей', pl: 'Inżynierowie, stadem' },
    engine: 'Grok Bots',
  },
  {
    name: 'Robert',
    role: { en: 'Special projects', ru: 'Особые задачи', pl: 'Zadania specjalne' },
    engine: 'Claude Sonnet',
  },
  {
    name: 'Iris',
    role: { en: 'Interface design', ru: 'Интерфейсы', pl: 'Interfejsy' },
    engine: 'Claude Opus',
  },
  {
    name: 'Pygmalion',
    role: { en: '3D art', ru: '3D-графика', pl: 'Grafika 3D' },
    engine: 'Claude Opus',
  },
  {
    name: 'Clio',
    role: { en: 'Summaries', ru: 'Сводки', pl: 'Podsumowania' },
    engine: 'Claude Haiku',
  },
  {
    name: 'Keryx',
    role: { en: 'Voice of Hermes', ru: 'Голос Гермеса', pl: 'Głos Hermesa' },
    engine: 'xAI STT/TTS',
  },
  {
    name: 'Flop Butylkin',
    role: {
      en: 'Decides which of them was right',
      ru: 'Решает, кто из них был прав',
      pl: 'Decyduje, który z nich miał rację',
    },
    human: true,
  },
];
