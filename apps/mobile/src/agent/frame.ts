import {
  bodyTones,
  drawAccessory,
  drawAgent,
  drawSleep,
  type Expression,
  EYE_COLOR,
  type Pose,
  type SkyPair,
  sleepCells,
} from "@agenteschat/ui/agent/engine";
import { avatarSkyCell, avatarSkyCells, avatarSkyTones } from "@agenteschat/ui/sky/avatar";
import type { AgentLookInput } from "./looks";
import { type AgentMode, agentLayout, framedLayout, memberLayout, nodded, poseFor, STILL_T } from "./poses";
import { asCtx, compile, RecordingContext } from "./recorder";

/*
 * The engine's flat agent as drawing commands, for what draws outside React (the Live Activity's faces,
 * `features/live-activity/faces.ts`). The app's own faces are the 3D pictures of `AgentAvatar`; this keeps the
 * engine's drawing (as upstream's AgentAvatar has it) where only commands will do.
 */

/**
 * Up or down the screen; `aside`, turned a little so one side shows (a DM's header, where it stands on its
 * own over its name); `you`, straight at whoever holds the phone (a tap on it); `hand`, up and to its right, at its
 * raised hand (the web's call tile looks the same way).
 */
export type Gaze = "up" | "down" | "aside" | "you" | "hand";

/** The eyes and the head turned toward `gaze` (fractions of the body, as the engine's `look` and `turn`). */
const GAZE: Record<Gaze, { look: [number, number]; turn: [number, number] }> = {
  up: { look: [0, -0.14], turn: [0, -0.35] },
  down: { look: [0, 0.14], turn: [0, 0.35] },
  aside: { look: [-0.06, 0.02], turn: [-0.42, 0.16] },
  you: { look: [0, 0], turn: [0, 0] },
  hand: { look: [0.1, -0.1], turn: [0.35, -0.35] },
};

/**
 * One frame of an agent as drawing commands (the engine draws, the recorder keeps the commands). `extra.px`: screen
 * pixels per unit of `size` (the screen's scale when `size` is in points). The engine's thinnest line, its pixel
 * snapping and its overlaps are in canvas pixels, as on the web's canvas, so it draws at that scale: in points, the
 * eyes' 1.4 floor came out three times as thick, and on a 13pt face the two arcs of happy or closed eyes met in one bar.
 */
export function agentFrame(
  agent: AgentLookInput,
  size: number,
  mode: AgentMode,
  t: number,
  seed: number,
  reduced: boolean,
  frame?: { dark: boolean; member?: boolean },
  expression?: Expression,
  dark = frame?.dark ?? false,
  extra?: {
    gaze?: Gaze | undefined;
    bodyless?: boolean | undefined;
    sky?: boolean | undefined;
    px?: number;
    /** Held in this pose, whatever its mode has it do. */
    pose?: Pose | undefined;
    /** Its body in these, whatever its color is by now (`sky` follows the workspace's accent). */
    body?: SkyPair | undefined;
    /** A nod playing, from `at` on the clock (`nodded`). */
    nod?: { at: number; amp: number } | undefined;
  },
) {
  const accessory = agent.accessory && agent.accessory !== "none" ? agent.accessory : undefined;
  const box = frame?.member
    ? memberLayout(size, accessory)
    : frame
      ? framedLayout(size, Boolean(accessory))
      : agentLayout(size, Boolean(accessory));
  const rec = new RecordingContext();
  if (frame && !frame.member && extra?.sky !== false) drawSky(rec, agent.color, size, frame.dark);
  // Away on a routine: the frame keeps its sky and waits for it.
  if (frame && extra?.bodyless) return compile(rec.commands);
  // Member portraits face forward so even a wide accessory fits on the canvas.
  const base = extra?.pose ?? (frame?.member ? {} : poseFor(mode, t, seed, reduced));
  const looked = nodded(extra?.gaze ? { ...base, ...GAZE[extra.gaze] } : base, t, extra?.nod, reduced);
  const px = extra?.px ?? 1;
  rec.save();
  rec.scale(1 / px, 1 / px);
  drawAgent(asCtx(rec), box.x * px, box.y * px, box.inner * px, {
    color: extra?.body ?? agent.color,
    eyes: agent.eyes,
    cells: box.cells,
    pose: expression ? { ...looked, expression, blink: false } : looked,
    after: (ctx, side, body) => {
      // A still frame shows both z's.
      const zt = reduced || t === STILL_T ? undefined : t;
      // A sleeping agent's zz: the body's darkest tone on a light ground, white on a dark one.
      const ink = mode === "sleep" ? (dark ? EYE_COLOR : (bodyTones(agent.color)[0] ?? EYE_COLOR)) : "";
      if (box.withAccessory && accessory)
        drawAccessory(
          ctx,
          side,
          accessory,
          body,
          t,
          mode === "run",
          dark,
          mode === "sleep" ? { cells: sleepCells(zt), ink } : undefined,
        );
      if (mode === "sleep") drawSleep(ctx, side, body, ink, zt);
    },
  });
  rec.restore();
  return compile(rec.commands);
}

/** The tile's sky (`@agenteschat/ui/sky/avatar`): a Bayer dither from the top tone to the bottom one. */
function drawSky(rec: RecordingContext, color: AgentLookInput["color"], size: number, dark: boolean) {
  const [top, bottom] = avatarSkyTones(color, dark);
  const n = avatarSkyCells(size * 2);
  const cell = size / n;
  rec.fillStyle = top;
  rec.fillRect(0, 0, size, size);
  rec.fillStyle = bottom;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      if (avatarSkyCell(x, y, n)) rec.fillRect(x * cell, y * cell, cell, cell);
    }
}
