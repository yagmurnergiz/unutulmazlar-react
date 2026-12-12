import { useExperience } from "@/store/experienceStore";

/**
 * Real loading progress: each critical task reports when it has finished.
 * The percentage is the share of weighted tasks completed, not a timer.
 */
const TASKS = {
  fonts: 1,
  textures: 2,
  shaders: 3,
  frame: 1,
} as const;

export type LoadTask = keyof typeof TASKS;

const done = new Set<LoadTask>();
const total = Object.values(TASKS).reduce((a, b) => a + b, 0);

export function completeTask(task: LoadTask) {
  if (done.has(task)) return;
  done.add(task);
  let sum = 0;
  done.forEach((t) => (sum += TASKS[t]));
  useExperience.getState().setLoadProgress(sum / total);
}

/** Without WebGL only the fonts matter. */
export function completeAllTasks() {
  (Object.keys(TASKS) as LoadTask[]).forEach(completeTask);
}

export function isLoaded() {
  return done.size === Object.keys(TASKS).length;
}
