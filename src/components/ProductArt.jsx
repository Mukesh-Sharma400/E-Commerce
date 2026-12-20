// A drawing for each product, by id. They share a few colours, so that they
// look like one family on any background.
const INK = "#14171a";
const PAPER = "#ffffff";
const STEEL = "#c3cad1";
const CORAL = "#ff5c3e";
const SUN = "#ffd24a";

const Lens = ({ x, y, r = 9 }) => (
  <>
    <circle cx={x} cy={y} r={r} fill="#2c333a" />
    <circle cx={x} cy={y} r={r * 0.55} fill="#5d7fa3" />
    <circle cx={x - r * 0.2} cy={y - r * 0.2} r={r * 0.18} fill={PAPER} />
  </>
);

const Phone = ({ fill, children }) => (
  <g transform="rotate(9 100 100)">
    <rect x="141" y="66" width="5" height="24" rx="2.500" fill={INK} />
    <rect x="58" y="16" width="85" height="168" rx="17" fill={INK} />
    <rect x="61" y="19" width="79" height="162" rx="14" fill={fill} />
    {children}
  </g>
);

const Watch = ({ strap, children }) => (
  <>
    <path d="M74 8h52l7 52H67z" fill={strap} />
    <path d="M67 140h66l-7 52H74z" fill={strap} />
    <path
      d="M100 152v28"
      stroke={INK}
      strokeOpacity="0.35"
      strokeWidth="5"
      strokeLinecap="round"
      strokeDasharray="0.100 9"
    />
    {children}
  </>
);

const Hands = ({ colour = INK }) => (
  <>
    <path
      d="M100 100V70M100 100l20 12"
      stroke={colour}
      strokeWidth="5"
      strokeLinecap="round"
    />
    <circle cx="100" cy="100" r="5" fill={CORAL} />
  </>
);

const art = {
  "samosa-pro": (
    <Phone fill={PAPER}>
      <path
        d="M100 32q5 0 8 5l20 36q4 9-6 9H78q-10 0-6-9l20-36q3-5 8-5z"
        fill={INK}
      />
      <Lens x={100} y={48} />
      <Lens x={87} y={69} />
      <Lens x={113} y={69} />
      <circle cx="100" cy="150" r="7" fill={SUN} />
    </Phone>
  ),
  "vada-12": (
    <Phone fill={SUN}>
      <circle cx="100" cy="62" r="29" fill={INK} />
      <circle
        cx="100"
        cy="62"
        r="22"
        fill="none"
        stroke={STEEL}
        strokeWidth="2"
      />
      <Lens x={100} y={62} r={14} />
      <rect x="88" y="150" width="24" height="5" rx="2.500" fill={INK} />
    </Phone>
  ),
  "bhel-mini": (
    <g transform="translate(14 14) scale(0.860)">
      <Phone fill="#2f7d6b">
        <rect x="69" y="28" width="32" height="54" rx="16" fill={INK} />
        <Lens x={85} y={44} />
        <Lens x={85} y={66} />
        {[
          [116, 48, SUN],
          [124, 78, CORAL],
          [108, 104, PAPER],
          [78, 108, SUN],
          [122, 122, PAPER],
          [94, 134, CORAL],
          [76, 154, PAPER],
          [114, 156, SUN],
        ].map(([x, y, fill]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill={fill} />
        ))}
      </Phone>
    </g>
  ),
  "dosa-fold": (
    <>
      <path d="M24 40q0-12 12-13l62-7v160l-62-7q-12-1-12-13z" fill={INK} />
      <path d="M176 40q0-12-12-13l-62-7v160l62-7q12-1 12-13z" fill={INK} />
      <path d="M30 42q0-8 8-9l58-6v146l-58-6q-8-1-8-9z" fill="#ffe9bd" />
      <path d="M170 42q0-8-8-9l-58-6v146l58-6q8-1 8-9z" fill="#fff4dd" />
      <path d="M96 62a38 38 0 0 0 0 76z" fill={CORAL} />
      <path d="M104 62a38 38 0 0 1 0 76z" fill={SUN} />
      <circle cx="156" cy="46" r="3.500" fill={INK} />
    </>
  ),
  "tabla-buds": (
    <>
      <path d="M36 118h128v28q0 34-34 34H70q-34 0-34-34z" fill={PAPER} />
      <path d="M36 118h128v10H36z" fill={STEEL} />
      <circle cx="100" cy="152" r="4" fill={CORAL} />
      {[68, 132].map((x) => (
        <g key={x}>
          <rect x={x - 8} y="62" width="16" height="56" rx="8" fill={INK} />
          <circle cx={x} cy="50" r="26" fill={INK} />
          <circle cx={x} cy="50" r="18" fill={PAPER} />
          <circle cx={x} cy="50" r="8" fill={INK} />
        </g>
      ))}
    </>
  ),
  "dhol-headphones": (
    <>
      <path
        d="M42 118V98a58 58 0 0 1 116 0v20"
        fill="none"
        stroke={INK}
        strokeWidth="13"
      />
      <path
        d="M62 66a52 52 0 0 1 76 0"
        fill="none"
        stroke={SUN}
        strokeWidth="5"
        strokeLinecap="round"
      />
      {[26, 130].map((x) => (
        <g key={x}>
          <rect x={x} y="100" width="44" height="72" rx="20" fill={PAPER} />
          <path
            d={`M${x + 8} 118l14 36 14-36`}
            fill="none"
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
      ))}
      <rect x="66" y="108" width="11" height="56" rx="5.500" fill={INK} />
      <rect x="123" y="108" width="11" height="56" rx="5.500" fill={INK} />
    </>
  ),
  "sitar-wired": (
    <>
      <path
        d="M62 62c0 50 38 40 38 78s-46 34-46 8 92-10 92-44V62"
        fill="none"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M100 138v10"
        stroke={INK}
        strokeWidth="12"
        strokeLinecap="round"
      />
      {[62, 146].map((x) => (
        <g key={x}>
          <rect x={x - 7} y="46" width="14" height="32" rx="7" fill={CORAL} />
          <circle cx={x} cy="40" r="19" fill={PAPER} />
          <circle cx={x} cy="40" r="10" fill={INK} />
        </g>
      ))}
      <rect x="139" y="96" width="14" height="24" rx="5" fill={CORAL} />
    </>
  ),
  "ghungroo-band": (
    <>
      <path
        d="M48 150V92a52 52 0 0 1 104 0v58"
        fill="none"
        stroke={INK}
        strokeWidth="11"
        strokeLinecap="round"
      />
      {[48, 152].map((x) => (
        <g key={x}>
          <rect x={x - 11} y="96" width="22" height="54" rx="11" fill={PAPER} />
          <circle cx={x} cy="112" r="4" fill={CORAL} />
        </g>
      ))}
      <path
        d="M48 150c0 24 36 24 38 4M152 150c0 24-36 24-38 4"
        fill="none"
        stroke={INK}
        strokeWidth="4"
      />
      <circle cx="86" cy="146" r="14" fill={SUN} />
      <circle cx="114" cy="146" r="14" fill={SUN} />
      <path
        d="M78 150h16M106 150h16"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </>
  ),
  "subah-watch": (
    <Watch strap="#a4552f">
      <circle cx="100" cy="100" r="51" fill={INK} />
      <circle cx="100" cy="100" r="44" fill={PAPER} />
      <path
        d="M100 62v6M100 132v6M62 100h6M132 100h6"
        stroke={STEEL}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <Hands />
    </Watch>
  ),
  "shaam-watch": (
    <Watch strap={INK}>
      <circle cx="100" cy="100" r="53" fill={STEEL} />
      <circle cx="100" cy="100" r="46" fill="#4b2a63" />
      <path d="M72 100a28 28 0 0 1 56 0z" fill={SUN} />
      <path d="M54 100a46 46 0 0 0 92 0z" fill={CORAL} />
      <path
        d="M66 114h68M76 126h48"
        stroke={SUN}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="152" y="92" width="8" height="16" rx="3" fill={INK} />
    </Watch>
  ),
  "raat-watch": (
    <Watch strap={PAPER}>
      <rect x="50" y="50" width="100" height="100" rx="27" fill={STEEL} />
      <rect x="56" y="56" width="88" height="88" rx="22" fill={INK} />
      <path d="M108 72a28 28 0 1 0 20 42 24 24 0 0 1-20-42z" fill={SUN} />
      <circle cx="128" cy="80" r="3" fill={PAPER} />
      <circle cx="74" cy="78" r="2.500" fill={PAPER} />
      <circle cx="132" cy="98" r="2" fill={PAPER} />
    </Watch>
  ),
  "dopahar-watch": (
    <Watch strap={CORAL}>
      <rect x="53" y="50" width="94" height="100" rx="25" fill={INK} />
      <circle
        cx="100"
        cy="100"
        r="32"
        fill="none"
        stroke="#3b444d"
        strokeWidth="9"
      />
      <path
        d="M100 68a32 32 0 1 1-30.400 42"
        fill="none"
        stroke="#7fe0cf"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <circle cx="100" cy="100" r="13" fill={SUN} />
    </Watch>
  ),
};

export default function ProductArt({ id }) {
  return (
    <svg className="art" viewBox="0 0 200 200" aria-hidden="true">
      {art[id]}
    </svg>
  );
}
