import { describe, expect, it } from "vitest";
import { formatClock } from "./format";

describe("formatClock", () => {
  it.each([
    [0, "00:00"],
    [59, "00:59"],
    [60, "01:00"],
    [125, "02:05"],
    [25 * 60, "25:00"],
    [-3, "00:00"],
    [59.9, "00:59"],
  ])("formata %s segundos como %s", (seconds, expected) => {
    expect(formatClock(seconds)).toBe(expected);
  });
});
