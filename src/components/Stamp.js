"use client";

import { cheapest, useMoney } from "@/lib/money";

const many = (s, n) => Array(n).fill(s).join("");
const EDGE = `M0 0${many("h2a3 3 0 0 0 6 0h2", 16)}${many("v2a3 3 0 0 0 0 6v2", 20)}${many("h-2a3 3 0 0 0 -6 0h-2", 16)}${many("v-2a3 3 0 0 0 0 -6v-2", 20)}Z`;
const W = "#fffdf6";
const N = "#14264d";

// One small landmark per country, drawn on a 140 x 130 picture.
const ART = {
  malta: ["#ffb52e", "#1f6fc4", <><circle cx="108" cy="30" r="15" fill={W} /><path d="M0 96h22V72h16v-9a22 22 0 0 1 44 0v9h14v-14h14v38h30v34H0Z" fill="#c9622a" /><path d="M59 41v-14M103 58v-9" stroke="#c9622a" strokeWidth="4" /><path d="M0 104h140v26H0Z" fill="#1f6fc4" /><path d="M66 106h42l-9 13H75Z" fill={W} /><path d="M86 104V80l19 24Z" fill="#e23b2e" /></>],
  lithuania: ["#8fd3a8", "#1d7a4b", <><circle cx="30" cy="30" r="13" fill="#ffd84d" /><path d="M0 130V104Q66 48 140 98v32Z" fill="#1d7a4b" /><path d="M53 76V38h34v38Z" fill="#c2402f" /><path d="M50 38v-9h7v5h9v-5h8v5h9v-5h7v9Z" fill="#8d2a1e" /><path d="M70 29V8" stroke={N} strokeWidth="2.6" /><path d="M71 9h20v5H71Z" fill="#ffd84d" /><path d="M71 14h20v5H71Z" fill="#1d7a4b" /><path d="M71 19h20v5H71Z" fill="#d8322a" /><path d="M66 76V62a4 4 0 0 1 8 0v14ZM60 46h5v8h-5ZM75 46h5v8h-5Z" fill={N} /></>],
  greece: ["#7cc7f2", "#1b57b8", <><path d="M0 130v-22h140v22Z" fill="#1b57b8" /><path d="M16 108v-8h108v8ZM22 100v-5h96v5ZM20 52h100v-7H20ZM70 18l56 27H14Z" fill={W} /><path d="M28 52h9v43h-9ZM47 52h9v43h-9ZM66 52h9v43h-9ZM85 52h9v43h-9ZM104 52h9v43h-9Z" fill={W} /><path d="M70 26l33 16H37Z" fill="#1b57b8" /></>],
  spain: ["#ffcf3f", "#d63a2a", <><path d="M0 130v-14h140v14Z" fill="#8d1f18" /><path d="M24 116V62q7-36 11-46q4 10 11 46v54ZM50 116V48Q57 14 61 4q4 10 11 44v68ZM76 116V48Q83 14 87 4q4 10 11 44v68ZM102 116V62q7-36 11-46q4 10 11 46v54Z" fill="#d63a2a" /><path d="M56 116V94a18 18 0 0 1 36 0v22Z" fill="#8d1f18" /><path d="M33 60h4v12h-4ZM59 48h4v14h-4ZM85 48h4v14h-4ZM111 60h4v12h-4Z" fill="#ffcf3f" /></>],
  hungary: ["#f59a8c", "#2f6d50", <><path d="M0 130v-18h140v18Z" fill="#2f6d50" /><path d="M8 112V84h124v28Z" fill={W} /><path d="M52 84V62q0-24 18-28q18 4 18 28v22Z" fill="#a62b32" /><path d="M70 36V12" stroke="#a62b32" strokeWidth="4" /><path d="M20 84V56l6-20 6 20v28ZM108 84V56l6-20 6 20v28Z" fill={W} /><path d="M40 84V68l4-13 4 13v16ZM92 84V68l4-13 4 13v16Z" fill={W} /><path d="M18 92h6v13h-6ZM32 92h6v13h-6ZM46 92h6v13h-6ZM60 92h6v13h-6ZM74 92h6v13h-6ZM88 92h6v13h-6ZM102 92h6v13h-6ZM116 92h6v13h-6Z" fill="#a62b32" /></>],
  usa: ["#ff8a5c", "#24459c", <><circle cx="102" cy="40" r="19" fill="#ffe07a" /><path d="M0 130V74h16V58h20v28h14V34h8l5-22 5 22h8v46h12V54h22v22h14V62h16v68Z" fill="#24459c" /><path d="M56 44h4v6h-4ZM66 44h4v6h-4ZM56 58h4v6h-4ZM66 58h4v6h-4ZM56 72h4v6h-4ZM66 72h4v6h-4ZM22 68h4v6h-4ZM22 82h4v6h-4ZM96 64h4v6h-4ZM96 78h4v6h-4Z" fill="#ffe07a" /><path d="M0 116h140v14H0Z" fill="#172c66" /></>],
  uk: ["#f7b7c8", "#a51f3b", <><path d="M0 130v-16h140v16Z" fill="#a51f3b" /><path d="M54 114V46h32v68Z" fill="#c08a2e" /><path d="M51 46v-8h38v8ZM57 38l13-30 13 30Z" fill="#7d5312" /><circle cx="70" cy="62" r="12" fill={W} /><path d="M70 62v-8M70 62l6 3" stroke={N} strokeWidth="2.6" strokeLinecap="round" /><path d="M0 114V92h54v22ZM86 114V92h54v22Z" fill="#c08a2e" /><path d="M8 92l5-14 5 14ZM30 92l5-14 5 14ZM100 92l5-14 5 14ZM122 92l5-14 5 14Z" fill="#7d5312" /><path d="M60 82h5v24h-5ZM75 82h5v24h-5Z" fill="#7d5312" /></>],
  australia: ["#6fd0d8", "#17527f", <><circle cx="28" cy="32" r="14" fill="#ffd84d" /><path d="M0 130v-24h140v24Z" fill="#17527f" /><path d="M16 106V98h110v8Z" fill="#d98b4a" /><path d="M24 98Q24 60 58 40Q66 70 50 98ZM50 98Q54 54 86 30Q96 66 76 98ZM78 98Q86 62 114 50Q120 78 104 98Z" fill={W} /><path d="M58 40Q58 74 50 98M86 30Q84 70 76 98M114 50Q112 78 104 98" stroke="#17527f" strokeWidth="2" fill="none" /></>],
  canada: ["#bfe6f5", "#c22b2b", <><path d="M-4 112L38 42l22 34 26-48 58 84Z" fill="#5c7fae" /><path d="M38 42l-12 20 9-3 6 8 8-8ZM86 28L70 57l10-4 8 10 8-9 9 2Z" fill={W} /><path d="M0 130v-22q70-12 140 0v22Z" fill="#c22b2b" /><path d="M20 112l9-24 9 24ZM102 112l10-28 10 28ZM42 116l7-18 7 18Z" fill="#1c5b43" /></>],
  malaysia: ["#b7a4ec", "#2c2a7a", <><circle cx="70" cy="26" r="13" fill="#ffe07a" /><path d="M0 130v-14h140v14Z" fill="#2c2a7a" /><path d="M30 116V60l4-18 7-16 3-18 3 18 7 16 4 18v56ZM82 116V60l4-18 7-16 3-18 3 18 7 16 4 18v56Z" fill={W} /><path d="M58 72h24v7H58ZM60 79l10 14 10-14Z" fill={W} /><path d="M30 62h28M30 76h28M30 90h28M30 104h28M82 62h28M82 76h28M82 90h28M82 104h28M35 44h18M87 44h18" stroke="#7a6fd0" strokeWidth="3" /></>],
  cyprus: ["#ffd9a0", "#0e8f94", <><circle cx="104" cy="36" r="17" fill="#ff8a4c" /><path d="M0 130V92h140v38Z" fill="#0e8f94" /><path d="M16 100V56h10v-9h9v9h9v-9h9v9h9v-9h9v9h9v44Z" fill="#a8683a" /><path d="M40 100V80a8 8 0 0 1 16 0v20Z" fill="#5d3417" /><path d="M96 110q9-6 18 0t18 0M12 116q9-6 18 0t18 0t18 0" stroke={W} strokeWidth="3" fill="none" strokeLinecap="round" /></>],
  ireland: ["#ffe28a", "#178a4c", <><path d="M0 130v-20h140v20Z" fill="#1c6aa3" /><path d="M0 130V66h52l8 20-5 14 8 30ZM74 130l6-32 14-18h46v50Z" fill="#7b5a3c" /><path d="M0 72V58q28-9 53 5l3 13ZM78 92l14-20q24-8 48-2v16H94Z" fill="#178a4c" /><path d="M100 72V30l8-14 8 14v41Z" fill={W} /><path d="M105 40h6v9h-6Z" fill={N} /></>],
};
const PLAIN = ["#cfd9ea", "#14264d", <><path d="M0 130v-20h140v20Z" fill="#14264d" /><path d="M20 110V62h100v48ZM70 24l58 32H12Z" fill={W} /><path d="M34 68h10v42H34ZM56 68h10v42H56ZM78 68h10v42H78ZM100 68h10v42h-10Z" fill="#14264d" /></>];

export default function Stamp({ country, className = "", label = false }) {
  const { one, usd } = useMoney();
  const [sky, ink, art] = ART[country.slug] || PLAIN;
  const low = cheapest(country.universities || [], usd);
  const clip = `clip-${country.slug}`;
  return (
    <svg viewBox="-1 -1 162 202" className={`stamp ${className}`} role={label ? "img" : undefined} aria-label={label ? `${country.name} stamp` : undefined} aria-hidden={label ? undefined : true}>
      <path d={EDGE} fill={W} />
      <clipPath id={clip}><path d="M0 0h140v130H0Z" /></clipPath>
      <path d="M10 10h140v130H10Z" fill={sky} />
      <g transform="translate(10 10)" clipPath={`url(#${clip})`}>{art}</g>
      <text x="11" y="164" fill={ink} className="stamp-name" textLength={country.name.length > 10 ? 138 : undefined}>{country.name}</text>
      <text x="11" y="184" fill={ink} className="stamp-fee">{low ? `from ${one(low.min, low.code)}` : "Ask us"}</text>
    </svg>
  );
}
