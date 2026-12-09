import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { Flower2, Gift, Heart, Music2, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import playlistCover from "@/assets/playlist-cover.jpg.asset.json";
import lilyBouquet from "@/assets/lily-bouquet.jpg";
import {
  isSpotifyPlaylistConfigured,
  LETTER_PARAGRAPHS,
  SPOTIFY_PLAYLIST_URL,
} from "@/lib/proposal-content";
import { transitionProposalStage, type ProposalStage } from "@/lib/proposal-flow";

const petals = Array.from({ length: 12 }, (_, index) => index + 1);

export function ProposalExperience() {
  const [stage, setStage] = useState<ProposalStage>("opening");
  const [answer, setAnswer] = useState<"not-yet" | null>(null);
  const [giftOpening, setGiftOpening] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [qrCodeFailed, setQrCodeFailed] = useState(false);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const previousStage = useRef<ProposalStage>("opening");
  const revealTimer = useRef<number | null>(null);
  const hasPlaylist = isSpotifyPlaylistConfigured(SPOTIFY_PLAYLIST_URL);

  useEffect(() => {
    let active = true;

    if (hasPlaylist) {
      void QRCode.toDataURL(SPOTIFY_PLAYLIST_URL, {
        width: 256,
        margin: 1,
        errorCorrectionLevel: "H",
      })
        .then((dataUrl) => {
          if (active) setQrCode(dataUrl);
        })
        .catch(() => {
          if (active) setQrCodeFailed(true);
        });
    }

    return () => {
      active = false;
    };
  }, [hasPlaylist]);

  useEffect(() => {
    if (previousStage.current === stage) return;
    previousStage.current = stage;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    headingRef.current?.focus({ preventScroll: true });
  }, [stage]);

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

      {celebrating && stage === "gift" && (
        <div className="petal-shower" aria-hidden="true">
          {petals.map((petal) => (
            <span className={`falling-petal petal-${petal}`} key={petal} />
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
            <img className="bouquet-image" src={lilyBouquet} alt="" />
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
                  className={paragraph.startsWith('"') ? "letter-quote" : undefined}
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
        <section className="playlist-scene stage-enter" aria-labelledby="playlist-heading">
          <p className="playlist-eyebrow">your little gift</p>
          <h1 id="playlist-heading" ref={headingRef} tabIndex={-1}>
            your playlist
          </h1>

          <div className="playlist-layout">
            <img
              className="playlist-cover"
              src={playlistCover.url}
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

                  <div className="qr-area">
                    {qrCode ? (
                      <div className="qr-frame">
                        <img src={qrCode} alt="QR code linking to the same Spotify playlist" />
                      </div>
                    ) : qrCodeFailed ? (
                      <p className="qr-message" role="status">
                        The playlist code couldn't be prepared. You can still open the playlist above.
                      </p>
                    ) : (
                      <div className="qr-placeholder" role="status">
                        <span className="qr-placeholder-mark" aria-hidden="true">
                          ♡
                        </span>
                      </div>
                    )}
                    <p className="qr-caption">or scan to listen</p>
                  </div>
                </>
              ) : (
                <div className="playlist-not-configured" role="status">
                  <p>The playlist link isn't configured yet.</p>
                </div>
              )}
            </div>
          </div>

          <p className="playlist-note">44 songs. A little piece of me, and a little piece of you.</p>
          <p className="playlist-signoff" aria-hidden="true">
            <Sparkles />
          </p>
        </section>
      )}
    </main>
  );
}