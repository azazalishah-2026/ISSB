export type MockLevel = "foundation" | "intermediate" | "advanced";

export type MockConfig = {
  verbal: number;
  nonverbal: number;
  gk: number;
  science: number;
  maths: number;
  wat: number;
  srt: number;
  timeMultiplier: number;
  totalTasks: number;
};

const CONFIGS: Record<MockLevel, MockConfig> = {
  foundation: { verbal: 3, nonverbal: 3, gk: 2, science: 2, maths: 2, wat: 3, srt: 2, timeMultiplier: 1.25, totalTasks: 17 },
  intermediate: { verbal: 4, nonverbal: 4, gk: 3, science: 2, maths: 3, wat: 4, srt: 2, timeMultiplier: 1, totalTasks: 22 },
  advanced: { verbal: 5, nonverbal: 5, gk: 4, science: 3, maths: 4, wat: 5, srt: 3, timeMultiplier: 0.85, totalTasks: 29 },
};

export function getMockConfig(level: MockLevel): MockConfig {
  return CONFIGS[level];
}
