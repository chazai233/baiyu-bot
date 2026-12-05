import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createFrameClock } from "../src/agent/clock";

function fakeTimers() {
  let now = 0;
  let nextId = 1;
  const intervals = new Map<number, { fn: () => void; ms: number }>();
  return {
    timers: {
      now: () => now,
      setInterval: (fn: () => void, ms: number) => {
        const id = nextId++;
        intervals.set(id, { fn, ms });
        return id;
      },
      clearInterval: (id: unknown) => {
        intervals.delete(id as number);
      },
    },
    advance(ms: number) {
      now += ms;
      for (const i of [...intervals.values()]) i.fn();
    },
    get count() {
      return intervals.size;
    },
    get ms() {
      return [...intervals.values()][0]?.ms;
    },
  };
}

test("the clock runs only while someone listens and the app is active", () => {
  const f = fakeTimers();
  const clock = createFrameClock(25, f.timers);
  expect(clock.running).toBe(false);
  const seen: number[] = [];
  const off = clock.subscribe((t) => seen.push(t));
  expect(clock.running).toBe(true);
  expect(f.ms).toBe(40);
  f.advance(1000);
  expect(seen).toEqual([1]);
  clock.setPaused(true);
  expect(f.count).toBe(0);
  clock.setPaused(false);
  expect(f.count).toBe(1);
  off();
  expect(clock.running).toBe(false);
  expect(f.count).toBe(0);
});

test("one timer for many listeners", () => {
  const f = fakeTimers();
  const clock = createFrameClock(25, f.timers);
  const a = clock.subscribe(() => {});
  const b = clock.subscribe(() => {});
  expect(f.count).toBe(1);
  a();
  expect(f.count).toBe(1);
  b();
  expect(f.count).toBe(0);
});

test("a hold stops the clock until every hold is released (a list scrolling, a screen sliding in)", () => {
  const f = fakeTimers();
  const clock = createFrameClock(25, f.timers);
  clock.subscribe(() => {});
  const scrolling = clock.hold();
  const sliding = clock.hold();
  expect(f.count).toBe(0);
  scrolling();
  // Released twice counts once: the slide still holds it.
  scrolling();
  expect(f.count).toBe(0);
  sliding();
  expect(f.count).toBe(1);
  // The app's own pause still wins over no holds.
  clock.setPaused(true);
  expect(f.count).toBe(0);
});

test("this fork's faces are pictures: decoded at the size shown on Android, and the engine's frame kept for the Live Activity", () => {
  const src = readFileSync(join(import.meta.dir, "../src/agent/AgentAvatar.tsx"), "utf8");
  expect(src).toContain('const DECODE = Platform.OS === "android" ? ({ resizeMethod: "resize" } as const) : {};');
  expect(src).toContain('export { agentFrame } from "./frame";');
});

test("living faces wait for the launch; a sticker's frames reach its canvas with no render of its own", () => {
  const live = readFileSync(join(import.meta.dir, "../src/agent/live.tsx"), "utf8");
  expect(live).toContain("const FACES_WAKE_MS = 1500;");
  expect(live).toMatch(/afterLaunch\(\(\) => \{\s*setTimeout\(\(\) => \{\s*facesAwake = true;/);
  // A sticker's frames go the same way, at its own rate.
  const sticker = readFileSync(join(import.meta.dir, "../src/agent/StickerCanvas.tsx"), "utf8");
  expect(sticker).not.toContain("useFrameTime");
  expect(sticker).toContain("<Picture picture={playing ? frame : still} />");
  expect(sticker).toContain("const stepOf = (now: number) => Math.floor(now * STICKER_FPS) / STICKER_FPS;");
  expect(sticker).toContain("let step = firstStep.current;");
});

test("whether living things hold still is told at once and on each change, listened to or not", () => {
  const f = fakeTimers();
  const clock = createFrameClock(25, f.timers);
  const seen: boolean[] = [];
  const off = clock.watchStill((still) => seen.push(still));
  expect(seen).toEqual([false]);
  const scrolling = clock.hold();
  const sliding = clock.hold();
  scrolling();
  sliding();
  clock.setPaused(true);
  clock.setPaused(true);
  clock.setPaused(false);
  expect(seen).toEqual([false, true, false, true, false]);
  // No frame listener: the frames never ran, and holding still was told all the same.
  expect(f.count).toBe(0);
  off();
  clock.hold();
  expect(seen).toHaveLength(5);
  // The UI thread's mirror of it, read by the orbit's clock on each frame.
  const live = readFileSync(join(import.meta.dir, "../src/agent/live.tsx"), "utf8");
  expect(live).toContain("export const livingStill = makeMutable(false);");
  expect(live).toContain("if (livingStill.value !== still) livingStill.value = still;");
});
