import { afterEach, expect, spyOn, test } from "bun:test";
import type { ReactNode } from "react";
import { motion } from "./native";
import { show } from "./render";

const { InkOrbit, PixelStop } = await import("../src/agent/PixelMarks");
const { PixelOrbit } = await import("../src/agent/PixelOrbit");
const { LivePause } = await import("../src/agent/live");
const { frameClock } = await import("../src/agent/clock");

const joins = spyOn(frameClock, "subscribe");
afterEach(() => joins.mockClear());

/** Drawn on a screen that shows, or one that doesn't (`paused`), for someone who wants less motion (`less`) or not. */
const draw = async (ui: ReactNode, { paused = false, less = false } = {}) => {
  joins.mockClear();
  motion.less = less;
  await show(<LivePause paused={paused}>{ui}</LivePause>);
};
/** How the marks on screen loop: "running", or "paused" where they are; none when they stand still. */
const loops = () => [
  ...new Set([...document.querySelectorAll("[data-loops]")].map((el) => el.getAttribute("data-loops"))),
];

test("the marks of work loop on a screen that shows, wait on one that doesn't, and never move with less motion", async () => {
  for (const mark of [
    <PixelOrbit key="agent" color="sky" />,
    <InkOrbit key="ink" />,
    <PixelStop key="stop" color="#111" />,
  ]) {
    await draw(mark);
    expect(loops()).toEqual(["running"]);
    await draw(mark, { paused: true });
    expect(loops()).toEqual(["paused"]);
    await draw(mark, { less: true });
    expect(loops()).toEqual([]);
  }
  await draw(<PixelOrbit color="sky" still />);
  expect(loops()).toEqual([]);
  await draw(<PixelStop color="#111" moving={false} />);
  expect(loops()).toEqual([]);
});
