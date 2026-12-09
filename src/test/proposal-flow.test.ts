import { describe, expect, it } from "vitest";

import { isSpotifyPlaylistConfigured, SPOTIFY_PLAYLIST_URL } from "@/lib/proposal-content";
import { transitionProposalStage } from "@/lib/proposal-flow";

describe("proposal flow", () => {
  it("keeps the gift locked unless YES, ALWAYS is chosen", () => {
    expect(transitionProposalStage("letter", "not-yet")).toBe("letter");
    expect(transitionProposalStage("opening", "yes-always")).toBe("opening");
    expect(transitionProposalStage("letter", "yes-always")).toBe("gift");
  });

  it("shows the playlist only after the gift is unwrapped", () => {
    expect(transitionProposalStage("gift", "open-letter")).toBe("gift");
    expect(transitionProposalStage("gift", "unwrap")).toBe("playlist");
  });

  it("uses the provided Spotify playlist link as the single configured destination", () => {
    expect(SPOTIFY_PLAYLIST_URL).toBe(
      "https://open.spotify.com/playlist/4hsKInS8RdQVi9zDqpNi7a?si=WxsVkew6SEOhzKYPc9xFKg&utm_source=copy-link&pt=809d449f97a5b77eadc19a75ecd21c26&pi=tYCP4qpoRJ2e-",
    );
    expect(isSpotifyPlaylistConfigured(SPOTIFY_PLAYLIST_URL)).toBe(true);
    expect(isSpotifyPlaylistConfigured("")).toBe(false);
  });
});