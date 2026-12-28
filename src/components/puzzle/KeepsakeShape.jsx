const leaves = [
  [68, 20, -4], [54, 31, -72], [43, 44, 12], [33, 60, -66],
  [27, 77, 26], [24, 93, -43], [25, 112, 38], [29, 130, -28],
  [36, 145, 55], [46, 158, -12], [59, 171, 70],
]

function Sprig() {
  return (
    <>
      <path d="M82 185C4 151 8 46 84 13" stroke="#815932" strokeWidth="6" />
      <path d="M82 184C5 151 9 46 84 12" stroke="#d5b475" strokeWidth="3" />
      {leaves.map(([x, y, rotation], i) => (
        <g key={y} transform={`translate(${x} ${y}) rotate(${rotation})`}>
          <path d="M0 0Q3 -20 27 -17Q24 3 0 0" fill={i % 2 ? '#91a869' : '#608457'} stroke="#405635" />
          <path d="M0 0L22 -14M9 -6L12 -13M14 -9L21 -9" stroke="#d9d69a" strokeWidth="1.4" />
        </g>
      ))}
      <g fill="#c86c43" stroke="#ffcca1" strokeWidth="1.5">
        <circle cx="25" cy="56" r="5" /><circle cx="35" cy="50" r="5" />
        <circle cx="40" cy="150" r="5" /><circle cx="45" cy="141" r="4" />
      </g>
    </>
  )
}

function Lights() {
  const wire = 'M79 13C154 38 155 157 80 185'
  return (
    <>
      <path d={wire} stroke="#513b2a" strokeWidth="7" />
      <path d={wire} stroke="#b98e54" strokeWidth="3" />
      <path d={wire} stroke="#ffe0a0" strokeWidth="2" strokeDasharray="3 7" />
      {[[83,15],[108,30],[125,55],[134,83],[135,110],[128,139],[110,164],[85,183]].map(([x,y], i) => (
        <g key={y} transform={`translate(${x} ${y}) rotate(${i * 21 - 64})`}>
          <circle r="16" fill="#ffc66b" opacity=".19" />
          <path d="M-7 -6L4 -5V5L-7 6Z" fill="#946342" stroke="#503421" />
          <circle cx="6" r="9" fill="#ffd37b" stroke="#d69742" strokeWidth="1.6" />
          <circle cx="7" cy="-1" r="5.5" fill="#fff8ce" />
        </g>
      ))}
    </>
  )
}

function Film() {
  const path = 'M118 20C54 27 24 79 30 139'
  return (
    <g strokeLinecap="butt">
      <path d={path} stroke="#c5864d" strokeWidth="37" />
      <path d={path} stroke="#432b23" strokeWidth="34" />
      <path d={path} stroke="#f8e6b5" strokeWidth="31" strokeDasharray="4 5" />
      <path d={path} stroke="#4a3024" strokeWidth="24" />
      <path d={path} stroke="#d6a86c" strokeWidth="20" strokeDasharray="26 5" />
      <path d={path} stroke="#fff3d4" strokeWidth="16" strokeDasharray="18 13" strokeDashoffset="-4" opacity=".35" />
    </g>
  )
}

function Reel() {
  return (
    <g transform="translate(77 132)">
      <circle r="61" fill="#4d3b2c" stroke="#bea273" strokeWidth="2" />
      <circle r="56" fill="#b7aa94" stroke="#f7e8c7" strokeWidth="3" />
      <circle r="51" stroke="#857563" strokeWidth="2" />
      {Array.from({length: 5}, (_, i) => (
        <g key={i} transform={`rotate(${i * 72})`}>
          <circle cy="-33" r="15" fill="#49362b" stroke="#ffedca" strokeWidth="2" />
          <path d="M-12 -37Q0 -32 12 -37M-11 -27Q0 -23 11 -27" stroke="#8f6a40" strokeWidth="2" />
          <circle cy="-13" r="2.5" fill="#665038" />
        </g>
      ))}
      <circle r="8" fill="#514337" stroke="#f0debf" strokeWidth="3" />
    </g>
  )
}

function Headset() {
  return (
    <>
      <path d="M17 100V80C17 -10 143 -10 143 80V100" stroke="#241d17" strokeWidth="19" />
      <path d="M17 100V80C17 -10 143 -10 143 80V100" stroke="#d1b887" strokeWidth="12" />
      <path d="M18 65C28 -6 132 -6 142 65" stroke="#39675f" strokeWidth="22" />
      <path d="M15 64C25 -10 135 -10 145 64" stroke="#a2c0a0" strokeWidth="2" strokeDasharray="3 4" />
      {[false,true].map(right => (
        <g key={String(right)} transform={right ? 'translate(160 0) scale(-1 1)' : undefined}>
          <rect x="4" y="80" width="31" height="39" rx="12" fill="#26443e" stroke="#172c26" strokeWidth="3" />
          <path d="M11 87V108" stroke="#8cad9e" strokeWidth="3" />
          <circle cx="18" cy="99" r="6" fill="#dfb97b" />
          <rect x="24" y="73" width="20" height="52" rx="8" fill="#ad6945" stroke="#572e21" strokeWidth="3" />
          <path d="M36 78V119" stroke="#ecc093" strokeWidth="2" strokeDasharray="3 4" />
        </g>
      ))}
    </>
  )
}

function Cable() {
  const wire = 'M20 111C26 207 140 213 140 127'
  return (
    <>
      <path d={wire} stroke="#201c19" strokeWidth="12" />
      <path d={wire} stroke="#a35c38" strokeWidth="8" />
      <path d={wire} stroke="#f1bc86" strokeWidth="3" strokeDasharray="2 6" />
      <rect x="13" y="95" width="14" height="23" rx="3" fill="#38332c" stroke="#d4b98a" strokeWidth="2" />
      <rect x="57" y="174" width="45" height="17" rx="7" fill="#294f48" stroke="#d9b87b" strokeWidth="2" />
      <path d="M66 183H72M87 183H93M90 180V186" stroke="#fff0cc" strokeWidth="2" />
      <rect x="136" y="88" width="8" height="29" rx="3" fill="#e0ba6a" />
      <path d="M136 95H144M136 103H144" stroke="#392a1e" strokeWidth="3" />
      <rect x="131" y="112" width="18" height="29" rx="4" fill="#2e4d46" stroke="#d1a968" strokeWidth="2" />
      <path d="M134 129H146M134 134H146" stroke="#98b49e" strokeWidth="2" />
    </>
  )
}

function Clip() {
  const clip = 'M48 47L81 14C93 2 109 19 97 31L55 72C42 85 21 65 35 51L71 15C80 6 94 18 85 27L50 62'
  return (
    <>
      <path d={clip} stroke="#68442d" strokeWidth="9" />
      <path d={clip} stroke="#dc9461" strokeWidth="6" />
      <path d={clip} stroke="#ffdaae" strokeWidth="2" transform="translate(-1 -1)" />
    </>
  )
}

function Pencil() {
  return (
    <>
      <rect x="83" y="8" width="26" height="31" rx="6" fill="#d98175" stroke="#985945" strokeWidth="2" />
      <path d="M83 28H109V163L96 195L83 163Z" fill="#e9c48d" stroke="#704a26" strokeWidth="2" />
      <path d="M83 36H109V163L101 159L91 163L83 160Z" fill="#e6ab40" />
      <path d="M84 38H91V162L84 159Z" fill="#ffe396" />
      <path d="M101 38H109V162L101 159Z" fill="#ad6228" />
      <path d="M91 182L96 195L101 182Z" fill="#332c2b" />
      <rect x="82" y="24" width="28" height="19" rx="2" fill="#d6cead" stroke="#70644d" strokeWidth="2" />
      <path d="M84 29H108M84 38H108" stroke="#8d785a" strokeWidth="2" />
      <path d="M96 55V84" stroke="#88511e" strokeWidth="3" strokeDasharray="7 3" />
    </>
  )
}

const objects = { sprig: Sprig, lights: Lights, film: Film, reel: Reel, headset: Headset, cable: Cable, clip: Clip, pencil: Pencil }

export default function KeepsakeShape({ piece }) {
  const { id, x, y, width, height } = piece
  const ObjectArt = objects[id]
  return (
    <svg viewBox={`${x} ${y} ${width} ${height}`} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ObjectArt />
    </svg>
  )
}
