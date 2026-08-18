import { type CSSProperties, useEffect, useMemo } from "react";

const TICKETS_URL =
  "https://www.district.in/events/anime-india-mumbai-2026-buy-tickets";

function AnimeSnow() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        size: `${2 + Math.random() * 7}px`,
        delay: `${Math.random() * -18}s`,
        duration: `${8 + Math.random() * 14}s`,
        drift: `${-70 + Math.random() * 140}px`,
        blur:
          Math.random() > 0.72
            ? "2px"
            : Math.random() > 0.45
              ? "1px"
              : "0px",
        opacity: 0.25 + Math.random() * 0.7,
      })),
    [],
  );

  return (
    <div className="snow-layer" aria-hidden="true">
      <div className="snow-glow" />
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={
            {
              left: flake.left,
              width: flake.size,
              height: flake.size,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
              opacity: flake.opacity,
              filter: `blur(${flake.blur})`,
              "--snow-drift": flake.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export default function App() {
  useEffect(() => {
    document.title = "Anime India Mumbai 2026";
  }, []);

  return (
    <main className="invite-page">
      
      
      <div className="background-art" aria-hidden="true" />
      <div className="atmosphere atmosphere-one" aria-hidden="true" />
      <div className="atmosphere atmosphere-two" aria-hidden="true" />
      <AnimeSnow />

      <div className="anya-fun" aria-hidden="true">
        <div className="anya-bubble">WAKU WAKU! ✨</div>
        <img src="/images/happy-anya-spy-x-family.gif" alt="" />
        <div className="anya-hearts">♥ ✦ ♥</div>
      </div>

      <div className="anya-fun-more" aria-hidden="true">
        <div className="anya-bubble">WAKU WAKU! ✨</div>
        <img src="/images/anime-happy-anime-excited.gif" alt="" />
        <div className="anya-hearts">♥ ✦ ♥</div>
      </div>

      <div className="anya-funny" aria-hidden="true">
        <div className="anya-bubble">WAKU WAKU! ✨</div>
        <img src="/images/shachiku-san-anime-happy.gif" alt="" />
        <div className="anya-hearts">♥ ✦ ♥</div>
      </div>

      <div className="anya-fun-fun" aria-hidden="true">
        <div className="anya-bubble">WAKU WAKU! ✨</div>
        <img src="/images/anya-cute.gif" alt="" />
        <div className="anya-hearts">♥ ✦ ♥</div>
      </div>
    
        
      <section className="invite-card" aria-labelledby="invite-question">

        
        <div className="sparkle sparkle-one" aria-hidden="true">
          ✦
        </div>
        <div className="sparkle sparkle-two" aria-hidden="true">
          ✧
        </div>

        <div className="brand-logo" aria-label="Anime India Mumbai 2026">
          <img src="/images/anime-india-logo.png" alt="Anime India Mumbai 2026" />
        </div>

        <div className="question-wrap">
          <p className="eyebrow">INDIA'S LARGEST ANIME CONVENTION</p>
          <h1 id="invite-question">
            Do you want to be at
            <br />
            Anime India Mumbai 2026?
          </h1>
        </div>

        <div className="answer-buttons">
          <a
            className="answer-button yes-button"
            href={TICKETS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>YES</span>
            <span className="button-sparkle">✦</span>
          </a>

          <a
            className="answer-button hell-button"
            href={TICKETS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>HELL YEAH</span>
            <span className="button-sparkle">✦</span>
          </a>
        </div>
      </section>
    </main>
  );
}
