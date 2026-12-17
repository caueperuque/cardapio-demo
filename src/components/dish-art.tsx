import type { ReactNode } from "react";
import type { DishKind } from "@/data/restaurant";

/**
 * Ilustrações de exemplo dos pratos, desenhadas em SVG para a demonstração não depender de
 * fotos de terceiros. No cardápio de um cliente, cada item usa a própria foto (`image`).
 */

const GOLD = "#e0a23c";
const GOLD_DARK = "#b9791f";
const CRUST = "#c9862b";
const BROWN = "#7a4a2b";
const BROWN_DARK = "#55301a";
const CREAM = "#fbf3df";
const GREEN = "#5f9e4a";
const LIME = "#b9d65c";
const IRON = "#2c2c2e";

const Plate = ({ children }: { children: ReactNode }) => (
  <>
    <circle cx="60" cy="60" r="47" fill="#ffffff" stroke="#dcdce1" strokeWidth="1.5" />
    <circle cx="60" cy="60" r="36" fill="none" stroke="#ececf0" strokeWidth="1.5" />
    {children}
  </>
);

const Skillet = ({ children }: { children: ReactNode }) => (
  <>
    <rect x="92" y="54" width="28" height="12" rx="6" fill={IRON} />
    <circle cx="56" cy="60" r="44" fill={IRON} />
    <circle cx="56" cy="60" r="37" fill="#3d3d40" />
    {children}
  </>
);

const Ramekin = ({ x, y, fill }: { x: number; y: number; fill: string }) => (
  <>
    <circle cx={x} cy={y} r="11" fill="#ffffff" stroke="#d2d2d7" strokeWidth="1.5" />
    <circle cx={x} cy={y} r="7.5" fill={fill} />
  </>
);

const Strip = ({ x, y, r, w = 30, fill = GOLD }: { x: number; y: number; r: number; w?: number; fill?: string }) => (
  <rect x={x} y={y} width={w} height="10" rx="5" fill={fill} stroke={GOLD_DARK} strokeWidth="1" transform={`rotate(${r} ${x + w / 2} ${y + 5})`} />
);

const Glass = ({ children }: { children: ReactNode }) => <g strokeLinejoin="round">{children}</g>;

const art: Record<DishKind, ReactNode> = {
  iscas: (
    <Plate>
      <Strip x={34} y={44} r={-18} />
      <Strip x={40} y={58} r={12} />
      <Strip x={30} y={70} r={-6} />
      <Strip x={48} y={36} r={24} w={26} />
      <Ramekin x={84} y={74} fill="#f4efdc" />
      <path d="M78 38a12 12 0 0 1 18 10l-18-10z" fill={LIME} stroke="#8fae3c" strokeWidth="1" />
    </Plate>
  ),
  frango: (
    <Plate>
      {[
        [44, 48, 13, 10],
        [66, 44, 12, 9],
        [54, 64, 14, 10],
        [76, 62, 11, 9],
        [40, 72, 10, 8],
        [64, 80, 12, 8],
      ].map(([cx, cy, rx, ry]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} fill={CRUST} stroke="#9c5f1b" strokeWidth="1" />
      ))}
      {[
        [50, 42],
        [72, 54],
        [58, 74],
        [44, 60],
        [80, 72],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" fill={GREEN} />
      ))}
    </Plate>
  ),
  file: (
    <Skillet>
      {[
        [32, 46, -12],
        [50, 40, 14],
        [40, 62, 8],
        [58, 58, -20],
        [46, 76, -4],
      ].map(([x, y, r]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="24" height="10" rx="4" fill="#a8623a" stroke={BROWN_DARK} strokeWidth="1" transform={`rotate(${r} ${x + 12} ${y + 5})`} />
      ))}
      {[
        [44, 52, 9],
        [66, 48, 7],
        [58, 72, 8],
        [36, 70, 6],
      ].map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="none" stroke="#f3e6c8" strokeWidth="2.5" />
      ))}
    </Skillet>
  ),
  mandioca: (
    <Plate>
      {[
        [32, 40, 0],
        [36, 54, 0],
        [32, 68, 0],
        [46, 47, 90],
        [60, 47, 90],
      ].map(([x, y, r]) => (
        <rect key={`${x}-${y}-${r}`} x={x} y={y} width="40" height="11" rx="4" fill="#f3dc8a" stroke="#cfae4a" strokeWidth="1" transform={`rotate(${r} ${x + 20} ${y + 5.5})`} />
      ))}
      <Ramekin x={86} y={78} fill="#f1c84b" />
    </Plate>
  ),
  torresmo: (
    <Plate>
      {[
        [44, 46],
        [70, 44],
        [50, 70],
        [76, 68],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="12" fill={GOLD} stroke={GOLD_DARK} strokeWidth="1.5" />
          <path d={`M${cx - 6} ${cy}a6 6 0 1 1 6 6a3.5 3.5 0 1 1 3.5 -3.5`} fill="none" stroke="#a5482f" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      <Ramekin x={60} y={90} fill="#c4372b" />
    </Plate>
  ),
  mista: (
    <Plate>
      <Strip x={30} y={40} r={-14} w={26} />
      <Strip x={34} y={52} r={10} w={26} />
      <ellipse cx="74" cy="42" rx="11" ry="8" fill={CRUST} stroke="#9c5f1b" strokeWidth="1" />
      <ellipse cx="84" cy="56" rx="9" ry="7" fill={CRUST} stroke="#9c5f1b" strokeWidth="1" />
      {[
        [40, 74],
        [52, 80],
        [46, 66],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6.5" fill="#b5452f" stroke="#8a2f1f" strokeWidth="1" />
      ))}
      <circle cx="74" cy="76" r="9" fill="none" stroke={GOLD} strokeWidth="4" />
      <circle cx="64" cy="64" r="7" fill="none" stroke={GOLD} strokeWidth="4" />
      <rect x="56" y="84" width="26" height="8" rx="3" fill="#f3dc8a" stroke="#cfae4a" strokeWidth="1" />
    </Plate>
  ),
  bolinho: (
    <Plate>
      {[
        [42, 46],
        [62, 40],
        [80, 50],
        [46, 68],
        [66, 62],
        [58, 82],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="10" fill="#a9662a" stroke="#7c4718" strokeWidth="1.5" />
          <circle cx={cx - 3} cy={cy - 3} r="2" fill="#c98a45" />
        </g>
      ))}
      <Ramekin x={84} y={76} fill="#f4efdc" />
    </Plate>
  ),
  pastel: (
    <Plate>
      {[
        [26, 60, -8],
        [50, 52, 6],
        [34, 84, 4],
        [58, 78, -10],
      ].map(([x, y, r]) => (
        <g key={`${x}-${y}`} transform={`rotate(${r} ${x + 18} ${y - 8})`}>
          <path d={`M${x} ${y}a18 18 0 0 1 36 0z`} fill={GOLD} stroke={GOLD_DARK} strokeWidth="1.5" />
          <path d={`M${x + 4} ${y - 2}a14 14 0 0 1 28 0`} fill="none" stroke={GOLD_DARK} strokeWidth="1" strokeDasharray="2 3" />
        </g>
      ))}
    </Plate>
  ),
  provolone: (
    <Skillet>
      <circle cx="56" cy="60" r="29" fill="#f2c94c" stroke="#c99a1e" strokeWidth="1.5" />
      <circle cx="48" cy="52" r="6" fill="#e0a23c" opacity="0.7" />
      <circle cx="66" cy="68" r="8" fill="#e0a23c" opacity="0.6" />
      {[
        [44, 70],
        [62, 48],
        [70, 58],
        [50, 62],
        [58, 76],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.6" fill={GREEN} />
      ))}
    </Skillet>
  ),
  caldinho: (
    <>
      <circle cx="60" cy="60" r="44" fill="#ffffff" stroke="#dcdce1" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="35" fill="#6b3f24" />
      <circle cx="60" cy="60" r="35" fill="none" stroke="#8a5a36" strokeWidth="3" />
      {[
        [50, 52, 20],
        [68, 56, -30],
        [58, 70, 60],
        [72, 70, 10],
        [46, 66, -50],
      ].map(([x, y, r]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="8" height="4" rx="1.5" fill="#c4533a" transform={`rotate(${r} ${x + 4} ${y + 2})`} />
      ))}
      {[
        [56, 50],
        [66, 64],
        [52, 60],
        [62, 76],
        [74, 60],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" fill={GREEN} />
      ))}
    </>
  ),
  burger: (
    <>
      <ellipse cx="60" cy="98" rx="40" ry="5" fill="#000000" opacity="0.08" />
      <path d="M24 88h72v4a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8z" fill="#d99a4a" stroke="#b07628" strokeWidth="1.5" />
      <rect x="22" y="74" width="76" height="14" rx="6" fill={BROWN} stroke={BROWN_DARK} strokeWidth="1.5" />
      <path d="M20 74h80l-8 9-9-6-9 7-9-7-9 7-9-7-9 6z" fill="#f2c94c" stroke="#c99a1e" strokeWidth="1" />
      <path d="M20 68q10-8 20 0t20 0 20 0 20 0v5H20z" fill="#7dbb5a" />
      <path d="M24 66a36 34 0 0 1 72 0z" fill="#e0a858" stroke="#b07628" strokeWidth="1.5" />
      {[
        [46, 46],
        [60, 40],
        [74, 46],
        [52, 56],
        [68, 56],
      ].map(([cx, cy]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx="2.4" ry="1.4" fill={CREAM} />
      ))}
    </>
  ),
  burgerCostela: (
    <>
      <ellipse cx="60" cy="98" rx="40" ry="5" fill="#000000" opacity="0.08" />
      <path d="M24 88h72v4a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8z" fill="#d99a4a" stroke="#b07628" strokeWidth="1.5" />
      <path d="M22 78q6-8 14-2t14-2 14 2 14-2 14 2 6 2v8a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4z" fill="#8a4a2a" stroke={BROWN_DARK} strokeWidth="1.5" />
      <path d="M20 74h80l-6 10-8-7-10 8-9-8-9 8-10-8-10 7z" fill="#f08a24" stroke="#c96a12" strokeWidth="1" />
      {[34, 52, 70].map((x) => (
        <circle key={x} cx={x + 6} cy="70" r="6" fill="#9cc25a" stroke="#6f9438" strokeWidth="1" />
      ))}
      <path d="M24 66a36 34 0 0 1 72 0z" fill="#e0a858" stroke="#b07628" strokeWidth="1.5" />
      {[
        [46, 46],
        [60, 40],
        [74, 46],
        [52, 56],
        [68, 56],
      ].map(([cx, cy]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx="2.4" ry="1.4" fill={CREAM} />
      ))}
    </>
  ),
  sanduiche: (
    <>
      <ellipse cx="60" cy="94" rx="46" ry="5" fill="#000000" opacity="0.08" />
      <path d="M12 82h96v2a10 10 0 0 1-10 10H22a10 10 0 0 1-10-10z" fill="#e0a858" stroke="#b07628" strokeWidth="1.5" />
      <rect x="14" y="70" width="92" height="12" rx="6" fill={GOLD} stroke={GOLD_DARK} strokeWidth="1.5" />
      {[24, 48, 72].map((x) => (
        <rect key={x} x={x} y="64" width="20" height="7" rx="3.5" fill="#d9483b" />
      ))}
      <path d="M10 64q8-7 16 0t16 0 16 0 16 0 16 0 16 0 4 2v4H10z" fill="#7dbb5a" />
      <path d="M12 62a48 26 0 0 1 96 0z" fill="#e8b76a" stroke="#b07628" strokeWidth="1.5" />
      {[38, 60, 82].map((x) => (
        <path key={x} d={`M${x - 6} 46l12 6`} stroke="#b07628" strokeWidth="1.5" strokeLinecap="round" />
      ))}
    </>
  ),
  chope: (
    <Glass>
      <path d="M84 52h10a10 10 0 0 1 10 10v14a10 10 0 0 1-10 10H84" fill="none" stroke="#c9c9cf" strokeWidth="7" />
      <path d="M32 40h52v54a8 8 0 0 1-8 8H40a8 8 0 0 1-8-8z" fill="#f0b429" stroke="#c98a12" strokeWidth="1.5" />
      {[44, 58, 72].map((x) => (
        <rect key={x} x={x} y="54" width="5" height="38" rx="2.5" fill="#ffffff" opacity="0.28" />
      ))}
      <path d="M28 44a8 8 0 0 1 6-14 10 10 0 0 1 18-4 10 10 0 0 1 18 2 9 9 0 0 1 16 6 7 7 0 0 1 2 10 6 6 0 0 1-6 6H36a8 8 0 0 1-8-6z" fill="#ffffff" stroke="#dcdce1" strokeWidth="1.5" />
    </Glass>
  ),
  caipirinha: (
    <Glass>
      <path d="M30 40h60l-6 56a6 6 0 0 1-6 5H42a6 6 0 0 1-6-5z" fill="#eef6d8" stroke="#b7c98a" strokeWidth="1.5" />
      <path d="M33 62h54l-4 34a6 6 0 0 1-6 5H43a6 6 0 0 1-6-5z" fill="#cfe58f" />
      <rect x="42" y="50" width="16" height="16" rx="3" fill="#ffffff" opacity="0.8" transform="rotate(-12 50 58)" />
      <rect x="62" y="56" width="15" height="15" rx="3" fill="#ffffff" opacity="0.8" transform="rotate(14 70 64)" />
      <circle cx="52" cy="82" r="10" fill={LIME} stroke="#7fa02f" strokeWidth="1.5" />
      <path d="M52 72v20M42 82h20M45 75l14 14M59 75l-14 14" stroke="#eef6d8" strokeWidth="1.2" />
      <path d="M76 40a14 14 0 0 1 22-8l-14 16z" fill={LIME} stroke="#7fa02f" strokeWidth="1.5" />
      <path d="M68 26l-8 56" stroke="#1d1d1f" strokeWidth="3" strokeLinecap="round" />
    </Glass>
  ),
  gin: (
    <Glass>
      <path d="M60 78v20" stroke="#c9c9cf" strokeWidth="4" strokeLinecap="round" />
      <path d="M44 102h32" stroke="#c9c9cf" strokeWidth="5" strokeLinecap="round" />
      <path d="M30 36a30 34 0 0 0 60 0z" fill="#e6f1f5" stroke="#b6c9d1" strokeWidth="1.5" />
      <path d="M33 48a27 30 0 0 0 54 0z" fill="#cfe3ea" />
      <rect x="42" y="44" width="14" height="14" rx="3" fill="#ffffff" opacity="0.85" transform="rotate(-10 49 51)" />
      <rect x="62" y="50" width="13" height="13" rx="3" fill="#ffffff" opacity="0.85" transform="rotate(16 68 56)" />
      <circle cx="80" cy="34" r="13" fill="#f6a23a" stroke="#cf7a14" strokeWidth="1.5" />
      <circle cx="80" cy="34" r="8.5" fill="#fbc270" />
      <path d="M80 26v16M72 34h16" stroke="#f6a23a" strokeWidth="1.2" />
      <circle cx="50" cy="66" r="2" fill="#3b4a6b" />
      <circle cx="64" cy="70" r="2" fill="#3b4a6b" />
    </Glass>
  ),
  lata: (
    <Glass>
      <ellipse cx="60" cy="102" rx="26" ry="4" fill="#000000" opacity="0.08" />
      <rect x="36" y="22" width="48" height="80" rx="9" fill="#d9372b" stroke="#a82219" strokeWidth="1.5" />
      <rect x="36" y="22" width="48" height="12" rx="6" fill="#d7d7dc" stroke="#b5b5bb" strokeWidth="1.5" />
      <rect x="36" y="92" width="48" height="10" rx="5" fill="#d7d7dc" stroke="#b5b5bb" strokeWidth="1.5" />
      <path d="M36 58q12-10 24 0t24 0v14q-12 10-24 0t-24 0z" fill="#ffffff" opacity="0.9" />
      <rect x="43" y="38" width="5" height="50" rx="2.5" fill="#ffffff" opacity="0.25" />
    </Glass>
  ),
  suco: (
    <Glass>
      <path d="M36 28h48l-5 70a6 6 0 0 1-6 5H47a6 6 0 0 1-6-5z" fill="#fdf0d5" stroke="#e0c48a" strokeWidth="1.5" />
      <path d="M38 44h44l-4 54a6 6 0 0 1-6 5H48a6 6 0 0 1-6-5z" fill="#f79a1e" />
      <rect x="46" y="50" width="13" height="13" rx="3" fill="#ffffff" opacity="0.55" transform="rotate(-10 52 56)" />
      <rect x="62" y="60" width="12" height="12" rx="3" fill="#ffffff" opacity="0.55" transform="rotate(12 68 66)" />
      <path d="M70 14l-10 80" stroke="#2f9e63" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M52 30q4-8 12-4-2 8-12 4z" fill={GREEN} />
    </Glass>
  ),
  agua: (
    <Glass>
      <ellipse cx="60" cy="104" rx="20" ry="3.5" fill="#000000" opacity="0.08" />
      <rect x="52" y="12" width="16" height="10" rx="3" fill="#3f8fd6" stroke="#2b6fb0" strokeWidth="1.5" />
      <path d="M54 22h12v8q14 8 14 22v44a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8V52q0-14 14-22z" fill="#dff0fb" stroke="#9cc8e6" strokeWidth="1.5" />
      <rect x="40" y="58" width="40" height="22" fill="#3f8fd6" />
      <rect x="46" y="66" width="28" height="5" rx="2.5" fill="#ffffff" opacity="0.85" />
      <rect x="46" y="36" width="4" height="16" rx="2" fill="#ffffff" opacity="0.8" />
    </Glass>
  ),
  pudim: (
    <>
      <ellipse cx="60" cy="88" rx="46" ry="12" fill="#ffffff" stroke="#dcdce1" strokeWidth="1.5" />
      <ellipse cx="60" cy="86" rx="36" ry="8" fill="#c9792a" opacity="0.55" />
      <path d="M36 84l8-40h32l8 40a24 6 0 0 1-48 0z" fill="#f1cf7a" stroke="#cfa243" strokeWidth="1.5" />
      <path d="M44 44h32l2 10q-9 8-18 2t-18 0z" fill="#a85a17" />
      <ellipse cx="60" cy="44" rx="16" ry="4" fill="#8f4a10" />
      <circle cx="60" cy="72" r="1.6" fill="#cfa243" />
      <circle cx="50" cy="66" r="1.4" fill="#cfa243" />
      <circle cx="70" cy="68" r="1.4" fill="#cfa243" />
    </>
  ),
  brownie: (
    <>
      <ellipse cx="60" cy="92" rx="46" ry="11" fill="#ffffff" stroke="#dcdce1" strokeWidth="1.5" />
      <path d="M30 62l34-8 28 10v20l-28 8-34-10z" fill="#5a3320" stroke="#3d2114" strokeWidth="1.5" />
      <path d="M30 62l34-8 28 10-28 8z" fill="#74442b" />
      <circle cx="60" cy="46" r="17" fill={CREAM} stroke="#e3d5ad" strokeWidth="1.5" />
      <circle cx="54" cy="40" r="4" fill="#ffffff" opacity="0.7" />
      <path d="M44 48q6 10 16 6t16-2q-2 12-16 12T44 48z" fill="#4a2a18" />
      <path d="M72 56q2 8-2 12" stroke="#4a2a18" strokeWidth="3" strokeLinecap="round" fill="none" />
    </>
  ),
};

export const DishArt = ({ kind }: { kind: DishKind }) => (
  <svg viewBox="7 7 106 106" className="size-full" aria-hidden="true" focusable="false">
    {art[kind]}
  </svg>
);
