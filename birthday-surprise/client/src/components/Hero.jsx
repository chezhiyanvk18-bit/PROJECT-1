import Countdown from "./Countdown.jsx";

function Candle() {
  return (
    <svg className="candle" viewBox="0 0 40 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g className="candle__flame">
        <path
          d="M20 6C14 16 12 24 20 34C28 24 26 16 20 6Z"
          fill="#C9A66B"
        />
        <path
          d="M20 14C17 20 16 25 20 31C24 25 23 20 20 14Z"
          fill="#F4F0E6"
          opacity="0.85"
        />
      </g>
      <rect x="15" y="34" width="10" height="48" fill="#F4F0E6" opacity="0.9" />
      <rect x="15" y="34" width="10" height="4" fill="#C9A66B" opacity="0.6" />
    </svg>
  );
}

export default function Hero({ name = "Mohanapirasad", age = 25 }) {
  return (
    <header className="hero">
      <p className="eyebrow">A little surprise for</p>
      <h1 className="hero__name">{name}</h1>
      <div className="hero__candle-row">
        <Candle />
        <span className="hero__age">{age}</span>
        <Candle />
      </div>
      <p className="hero__sub">
        Twenty-five years of you — and every one of them worth celebrating.
        Here's to the day, and to everything after it.
      </p>
      <Countdown />
    </header>
  );
}
