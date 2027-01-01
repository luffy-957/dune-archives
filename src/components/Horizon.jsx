import React from 'react'

export default function Horizon(){
  return <svg aria-hidden="true" className="absolute right-0 h-full" viewBox="0 0 820 300">
    <defs>
      <linearGradient id="sun" x2="0" y2="1">
        <stop stopColor="#ffe09a"/><stop offset="1" stopColor="#f65e14"/>
      </linearGradient>
      <pattern id="lines" width="4" height="5" patternUnits="userSpaceOnUse">
        <path d="M0 0H4" stroke="#30170c" strokeWidth="2"/>
      </pattern>
    </defs>
    <g fill="none" stroke="#9e6c36" strokeDasharray="3 7">
      {[132,149,182,232].map(r=><circle key={r} cx="588" cy="154" r={r}/>)}
      <path d="M588 0V300M235 154H820"/>
    </g>
    <circle cx="588" cy="154" r="107" fill="url(#sun)"/>
    <circle cx="588" cy="154" r="107" fill="url(#lines)"/>
    <path fill="#b9511e" d="M0 260L402 190 446 197 503 180 607 212 750 152 820 165V300H0"/>
    <path fill="#ec9137" d="M0 300Q375 125 550 213T820 162V300"/>
    <path fill="#5a2814" d="M0 300Q310 127 550 213T820 162V300"/>
    <path fill="#ef9c49" d="M0 300Q405 300 597 220Q723 160 820 204V300"/>
    <path fill="#20140e" d="M0 300Q395 301 597 220Q740 170 820 204V300"/>
    <path fill="url(#lines)" d="M0 300L420 203 646 260 820 200V300"/>
    <g fill="#150e09"><path d="M512 181l4-36 4 36 10 11h-28z"/>
    <path d="M487 171l-47-10 46 5 38-19-27 20 22 1-26 4-25 12z"/></g>
  </svg>
}
