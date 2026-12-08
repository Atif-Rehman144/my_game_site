import { afterEach, describe, expect, it, vi } from "vitest";
import { analyticsScript, countFinished, EVENTS } from "../src/lib/analytics";

describe("the counter script", () => {
  it("is built from the bare code", () => {
    expect(analyticsScript("example")).toBe(
      '<script data-goatcounter="https://example.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>',
    );
  });
  it("also accepts a pasted GoatCounter address", () => {
    expect(analyticsScript("https://example.goatcounter.com/count")).toBe(analyticsScript("example"));
    expect(analyticsScript(" Example.goatcounter.com ")).toBe(analyticsScript("example"));
  });
  it("is left out when the code is empty", () => {
    expect(analyticsScript("")).toBe("");
  });
  it("explains a code it can't use", () => {
    expect(() => analyticsScript("my code!")).toThrow(/just your GoatCounter code/);
  });
});

describe("counting a finished game", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("sends one event, marked won or lost", () => {
    const count = vi.fn();
    vi.stubGlobal("window", { goatcounter: { count } });
    countFinished(true);
    countFinished(false);
    expect(count.mock.calls).toEqual([[{ ...EVENTS.won, event: true }], [{ ...EVENTS.lost, event: true }]]);
  });

  it("does nothing, without errors, when the counter isn't loaded or fails", () => {
    vi.stubGlobal("window", {});
    expect(() => countFinished(true)).not.toThrow();
    vi.stubGlobal("window", { goatcounter: { count: () => { throw new Error("blocked"); } } });
    expect(() => countFinished(true)).not.toThrow();
  });
});
