import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Stage } from "@/lib/brainy/types";

const playerMocks = vi.hoisted(() => ({
  stop: vi.fn(),
}));

vi.mock("@/components/brainy/use-player", () => ({
  usePlayer: () => ({
    state: "idle",
    plays: 0,
    toggle: vi.fn(),
    replay: vi.fn(),
    stop: playerMocks.stop,
  }),
}));

import { VideoStage } from "@/components/brainy/stages";

describe("VideoStage playback", () => {
  const stage: Stage = {
    id: "video-1",
    type: "video",
    title: "A short story",
    text: "A short story",
    mediaUrl: "/demo-story.mp4",
    items: [],
  };

  const onPlay = vi.fn();

  beforeEach(() => {
    onPlay.mockClear();
    playerMocks.stop.mockClear();
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(() => Promise.resolve());
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("starts the video after the playback button is pressed", async () => {
    render(
      <VideoStage
        stage={stage}
        paused={false}
        review={false}
        onDone={vi.fn()}
        onMistake={vi.fn()}
        onPlay={onPlay}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Play" }));

    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(onPlay).toHaveBeenCalledTimes(1));
  });

  it("pauses the video when the stage is unmounted", () => {
    const pause = vi
      .spyOn(HTMLMediaElement.prototype, "pause")
      .mockImplementation(() => {});
    const { unmount } = render(
      <VideoStage
        stage={stage}
        paused={false}
        review={false}
        onDone={vi.fn()}
        onMistake={vi.fn()}
        onPlay={onPlay}
      />,
    );

    unmount();

    expect(pause).toHaveBeenCalledTimes(1);
  });
 });
