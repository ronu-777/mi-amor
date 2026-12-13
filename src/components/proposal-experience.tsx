import { useEffect, useRef, useState } from "react";
import { Flower2, Gift, Heart, Music2, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import playlistCover from "@/assets/playlist-cover.jpg";
import roseBouquetSticker from "@/assets/rose-bouquet-sticker-transparent.png";
import nightCityBackground from "@/assets/proposal-letter-background.jpg";
import {
  isSpotifyPlaylistConfigured,
  LETTER_PARAGRAPHS,
  SPOTIFY_PLAYLIST_URL,
} from "@/lib/proposal-content";
import { transitionProposalStage, type ProposalStage } from "@/lib/proposal-flow";

const petals = Array.from({ length: 12 }, (_, index) => index + 1);
const openingStars = Array.from({ length: 10 }, (_, index) => index + 1);
const playlistHearts = Array.from({ length: 6 }, (_, index) => index + 1);
const highlightedParagraphs = new Set([
  "And then you happened.",
  "I listened to my heart.",
  "I LOVE YOU.",
  "I LOVE YOU A LOT.",
  "Forever?",
]);

export function ProposalExperience() {
  const [stage, setStage] = useState<ProposalStage>("opening");
  const [answer, setAnswer] = useState<"not-yet" | null>(null);
  const [giftOpening, setGiftOpening] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const previousStage = useRef<ProposalStage>("opening");
  const revealTimer = useRef<number | null>(null);
  const preloadedImages = useRef<HTMLImageElement[]>([]);
  const hasPlaylist = isSpotifyPlaylistConfigured(SPOTIFY_PLAYLIST_URL);

  useEffect(() => {
    if (previousStage.current === stage) return;
    previousStage.current = stage;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    headingRef.current?.focus({ preventScroll: true });
  }, [stage]);

  useEffect(() => {
    const preloaded = [roseBouquetSticker, nightCityBackground, playlistCover].map((src) => {
      const image = new Image();
      image.decoding = "async";
      image.src = src;
      image.decode?.().catch(() => undefined);
      return image;
    });
    preloadedImages.current = preloaded;
  }, []);

  useEffect(
    () => () => {
      if (revealTimer.current !== null) window.clearTimeout(revealTimer.current);
    },
    [],
  );

  function openLetter() {
    setStage((current) => transitionProposalStage(current, "open-letter"));
  }

  function answerYes() {
    setAnswer(null);
    setCelebrating(true);
    setStage((current) => transitionProposalStage(current, "yes-always"));
  }

  function answerNotYet() {
    setAnswer("not-yet");
  }

  function openGift() {
    if (giftOpening || stage !== "gift") return;

    setGiftOpening(true);
    revealTimer.current = window.setTimeout(() => {
      setStage((current) => transitionProposalStage(current, "unwrap"));
    }, 850);
  }

  return (
    <main className="proposal-experience">
      <div className="garden-backdrop" aria-hidden="true">
        <div className="night-sky" />
        <div className="starlight" />
      </div>

      {stage === "opening" && (
        <div className="opening-starfield" aria-hidden="true">
          {openingStars.map((star) => (
            <span className={`opening-star opening-star-${star}`} key={star} />
          ))}
        </div>
      )}

      {stage === "letter" && (
        <div className="letter-backdrop" aria-hidden="true">
          <img src={nightCityBackground} alt="" />
        </div>
      )}

      {celebrating && stage === "gift" && (
        <div className="petal-shower" aria-hidden="true">
          {petals.map((petal) => (
            <span className={`falling-petal petal-${petal}`} key={petal} />
          ))}
        </div>
      )}

      {stage === "playlist" && (
        <div className="playlist-hearts" aria-hidden="true">
          {playlistHearts.map((heart) => (
            <Heart className={`glow-heart glow-heart-${heart}`} key={heart} />
          ))}
        </div>
      )}

      {stage === "opening" && (
        <section className="opening-screen stage-enter" aria-labelledby="opening-title">
          <div className="opening-copy">
            <h1 className="opening-title" id="opening-title" ref={headingRef} tabIndex={-1}>
              hey, you.
            </h1>
            <div className="opening-intro">
              <p>i made something special for you.</p>
              <p>something I've been wanting to tell you for a while.</p>
              <p>so, take a little moment, get comfortable, and open it whenever you're ready.</p>
            </div>
          </div>

          <div className="bouquet-wrap" aria-hidden="true">
            <img className="bouquet-image" src={roseBouquetSticker} alt="" />
          </div>

          <Button className="garden-button opening-button" onClick={openLetter}>
            <span>open your surprise</span>
            <Heart aria-hidden="true" className="button-heart" />
          </Button>
        </section>
      )}

      {stage === "letter" && (
        <section className="letter-scene stage-enter" aria-labelledby="letter-heading">
          <article className="letter-sheet">
            <div className="paper-flower paper-flower-left" aria-hidden="true">
              <Flower2 />
            </div>
            <div className="paper-flower paper-flower-right" aria-hidden="true">
              <Flower2 />
            </div>

            <header className="letter-header">
              <span className="letter-rule" aria-hidden="true" />
              <p>THE LETTER</p>
              <span className="letter-rule" aria-hidden="true" />
            </header>

            <div className="letter-copy">
              {LETTER_PARAGRAPHS.map((paragraph, index) => (
                <p
                  className={
                    paragraph.startsWith('"')
                      ? "letter-quote"
                      : highlightedParagraphs.has(paragraph)
                        ? "letter-highlight"
                        : undefined
                  }
                  key={`${index}-${paragraph}`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <section className="proposal-ending" aria-labelledby="proposal-heading">
              <div className="proposal-divider" aria-hidden="true">
                <span />
                <Flower2 />
                <span />
              </div>
              <p className="proposal-prelude">Let's make it official.</p>
              <h2 id="proposal-heading" ref={headingRef} tabIndex={-1}>
                Will you be my other half?
              </h2>
              <div className="answer-buttons">
                <Button className="garden-button yes-button" onClick={answerYes}>
                  <span>YES, ALWAYS</span>
                  <Heart aria-hidden="true" className="button-heart" />
                </Button>
                <Button className="garden-button not-yet-button" onClick={answerNotYet} variant="outline">
                  NOT YET
                </Button>
              </div>
              {answer === "not-yet" && (
                <p className="gentle-answer" role="status">
                  That's okay. Take all the time you need. ♡
                  <br />
                  I'm jss glad I got the time to spend with you.
                </p>
              )}
            </section>
          </article>
          <p className="letter-signoff" aria-hidden="true">
            <Sparkles />
          </p>
        </section>
      )}

      {stage === "gift" && (
        <section className="gift-scene stage-enter" aria-labelledby="gift-heading">
          <div className="gift-copy">
            <p className="gift-eyebrow">a little more, just for you</p>
            <h1 id="gift-heading" ref={headingRef} tabIndex={-1}>
              hehe, there's one more thing.
            </h1>
            <p>I made something for you.</p>
          </div>

          <div className={`gift-art${giftOpening ? " is-opening" : ""}`} aria-hidden="true">
            <div className="gift-shadow" />
            <div className="gift-box-body">
              <span className="gift-ribbon gift-ribbon-vertical" />
              <span className="gift-ribbon gift-ribbon-horizontal" />
            </div>
            <div className="gift-box-lid">
              <span className="gift-lid-ribbon" />
              <span className="gift-bow gift-bow-left" />
              <span className="gift-bow gift-bow-right" />
              <Flower2 className="gift-flower" />
            </div>
          </div>

          <Button className="garden-button unwrap-button" onClick={openGift} disabled={giftOpening}>
            <span>{giftOpening ? "opening your gift" : "unwrap your gift"}</span>
            <Gift aria-hidden="true" />
          </Button>
        </section>
      )}

      {stage === "playlist" && (
        <section
          className="playlist-scene stage-enter"
          aria-label="Playlist gift"
          ref={headingRef}
          tabIndex={-1}
        >
          <div className="playlist-layout">
            <img
              className="playlist-cover"
              src={playlistCover}
              alt="The illustrated playlist cover you made for me"
            />

            <div className="playlist-details">
              {hasPlaylist ? (
                <>
                  <Button asChild className="garden-button spotify-button">
                    <a href={SPOTIFY_PLAYLIST_URL} target="_blank" rel="noreferrer noopener">
                      <Music2 aria-hidden="true" />
                      <span>Listen on Spotify</span>
                      <Heart aria-hidden="true" className="button-heart" />
                    </a>
                  </Button>

                </>
              ) : (
                <div className="playlist-not-configured" role="status">
                  <p>The playlist link isn't configured yet.</p>
                </div>
              )}
            </div>
          </div>

          <p className="playlist-note">A little piece of me, and a little piece of you.</p>
          <p className="playlist-signoff" aria-hidden="true">
            <Sparkles />
          </p>
        </section>
      )}
    </main>
  );
}
