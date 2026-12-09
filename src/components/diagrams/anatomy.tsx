import { C, Svg, Txt } from './kit';

const S = { stroke: 'var(--muted)' };
const surf2 = { fill: 'var(--surface-2)' };

/* Gross classification of oesophageal atresia / TEF */
export function TefGross() {
  const types = [
    { k: 'A', pct: '8%', upper: true, lowerFrom: 108, fisUp: false, fisLow: false, gas: false },
    { k: 'B', pct: '1%', upper: true, lowerFrom: 108, fisUp: true, fisLow: false, gas: false },
    { k: 'C', pct: '85%', upper: true, lowerFrom: 92, fisUp: false, fisLow: true, gas: true },
    { k: 'D', pct: '1%', upper: true, lowerFrom: 92, fisUp: true, fisLow: true, gas: true },
    { k: 'E', pct: '4%', upper: false, lowerFrom: 24, fisUp: false, fisLow: false, gas: true, h: true },
  ];
  return (
    <Svg h={212} label="Gross classification of oesophageal atresia and tracheo-oesophageal fistula">
      {types.map((t, i) => {
        const x = i * 68;
        const tx = x + 22,
          ex = x + 46;
        const hi = t.k === 'C';
        return (
          <g key={t.k}>
            {hi && <rect x={x + 2} y={6} width={64} height={202} rx={10} fill={C.em} fillOpacity={0.1} stroke={C.em} strokeWidth={1.5} />}
            {/* trachea + bronchi */}
            <rect x={tx - 6} y={18} width={12} height={100} rx={4} fill={C.sky} fillOpacity={0.25} stroke={C.sky} />
            <path d={`M${tx - 4},116 L${tx - 14},140 M${tx + 4},116 L${tx + 14},140`} stroke={C.sky} strokeWidth={4} strokeLinecap="round" />
            {/* upper oesophagus */}
            {t.upper && <rect x={ex - 6} y={18} width={12} height={50} rx={6} fill={C.am} fillOpacity={0.3} stroke={C.am} />}
            {/* lower oesophagus */}
            <rect x={ex - 6} y={t.lowerFrom} width={12} height={150 - t.lowerFrom} rx={6} fill={C.am} fillOpacity={0.3} stroke={C.am} />
            {/* stomach */}
            <ellipse
              cx={ex}
              cy={160}
              rx={13}
              ry={9}
              fill={t.gas ? C.sky : 'none'}
              fillOpacity={t.gas ? 0.45 : 0}
              strokeDasharray={t.gas ? undefined : '3 2'}
              style={S}
            />
            {t.fisUp && <line x1={tx + 6} x2={ex - 6} y1={58} y2={58} stroke={C.ro} strokeWidth={3} />}
            {t.fisLow && <line x1={tx + 6} x2={ex - 6} y1={96} y2={96} stroke={C.ro} strokeWidth={3} />}
            {t.h && <line x1={tx + 6} x2={ex - 6} y1={64} y2={58} stroke={C.ro} strokeWidth={3} />}
            <Txt x={x + 34} y={186} text={[`Type ${t.k}`]} size={10.5} weight={700} />
            <Txt x={x + 34} y={200} text={[t.pct]} size={10} weight={700} fill={hi ? C.em : undefined} muted={!hi} />
          </g>
        );
      })}
    </Svg>
  );
}

/* Hirschsprung disease zones */
export function HirschsprungZones() {
  return (
    <Svg h={188} label="Hirschsprung disease: dilated ganglionic colon, transition zone, aganglionic segment">
      <rect x={14} y={34} width={180} height={76} rx={30} fill={C.sky} fillOpacity={0.15} stroke={C.sky} />
      <path d="M190,40 L232,62 L232,82 L190,104 Z" fill={C.am} fillOpacity={0.25} stroke={C.am} />
      <rect x={230} y={60} width={96} height={24} rx={8} fill={C.ro} fillOpacity={0.22} stroke={C.ro} />
      {[40, 70, 100, 130, 160].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={58 + (i % 2) * 16} r={3.5} fill={C.em} />
          <circle cx={x + 14} cy={86 - (i % 2) * 14} r={3.5} fill={C.em} />
        </g>
      ))}
      <Txt x={104} y={22} text={['Ganglionic, dilated (megacolon)']} size={10} weight={600} />
      <Txt x={210} y={128} text={['Transition', 'zone (cone)']} size={9.5} weight={600} />
      <Txt x={286} y={50} text={['Aganglionic']} size={10} weight={700} fill={C.ro} />
      <Txt x={322} y={100} text={['Anus']} size={9} anchor="end" muted />
      <path d="M290,150 L290,92" stroke={C.em} strokeWidth={1.5} markerEnd="url(#arw)" />
      <Txt
        x={170}
        y={164}
        text={['Suction rectal biopsy 1–2 cm above dentate line:', 'no ganglion cells, thick nerve trunks, AChE ↑, calretinin −']}
        size={9.5}
        weight={600}
        fill={C.em}
      />
    </Svg>
  );
}

/* Extradural vs subdural haematoma */
export function EdhSdh() {
  return (
    <Svg h={218} label="Extradural (biconvex) versus subdural (crescentic) haematoma">
      <rect x={4} y={4} width={162} height={210} rx={12} fill={C.em} fillOpacity={0.08} stroke={C.em} />
      {[85, 255].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={95} r={70} fill="none" strokeWidth={7} style={S} />
          <circle cx={cx} cy={95} r={64} style={surf2} />
          <line x1={cx} x2={cx} y1={34} y2={156} strokeDasharray="3 3" style={S} />
        </g>
      ))}
      <path d="M139.3,61.1 A64,64 0 0 1 139.3,128.9 Q110,95 139.3,61.1 Z" fill={C.ro} fillOpacity={0.75} />
      <path d="M287,39.6 A64,64 0 0 1 287,150.4 A75,75 0 0 0 287,39.6 Z" fill={C.ro} fillOpacity={0.75} />
      <Txt x={85} y={182} text={['EDH — biconvex', "Doesn't cross sutures", 'MMA · lucid interval']} size={9.5} weight={600} lh={12} />
      <Txt x={255} y={182} text={['SDH — crescentic', 'Crosses sutures, not falx', 'Bridging veins']} size={9.5} weight={600} lh={12} />
    </Svg>
  );
}

/* Incomplete cord syndromes */
export function CordSyndromes() {
  const items = [
    { name: 'Central', note: 'Arms > legs; sacral sparing', hi: true },
    { name: 'Anterior', note: 'Motor + pain lost; worst', hi: false },
    { name: 'Brown-Séquard', note: 'Hemisection; best', hi: false },
    { name: 'Posterior', note: 'Proprioception lost', hi: false },
  ];
  return (
    <Svg h={172} label="Incomplete spinal cord syndromes">
      <defs>
        {items.map((_, i) => (
          <clipPath id={`cord${i}`} key={i}>
            <circle cx={45 + i * 83} cy={70} r={30} />
          </clipPath>
        ))}
      </defs>
      {items.map((it, i) => {
        const cx = 45 + i * 83,
          cy = 70;
        return (
          <g key={it.name}>
            {it.hi && <rect x={cx - 41} y={18} width={82} height={150} rx={10} fill={C.em} fillOpacity={0.1} stroke={C.em} />}
            <circle cx={cx} cy={cy} r={30} style={surf2} />
            <g clipPath={`url(#cord${i})`}>
              {i === 0 && <circle cx={cx} cy={cy} r={14} fill={C.ro} fillOpacity={0.6} />}
              {i === 1 && <rect x={cx - 30} y={cy - 4} width={60} height={40} fill={C.ro} fillOpacity={0.6} />}
              {i === 2 && <rect x={cx - 30} y={cy - 30} width={30} height={60} fill={C.ro} fillOpacity={0.6} />}
              {i === 3 && <rect x={cx - 30} y={cy - 30} width={60} height={17} fill={C.ro} fillOpacity={0.6} />}
            </g>
            <ellipse cx={cx - 9} cy={cy} rx={6} ry={17} fill="none" style={S} />
            <ellipse cx={cx + 9} cy={cy} rx={6} ry={17} fill="none" style={S} />
            <line x1={cx - 4} x2={cx + 4} y1={cy} y2={cy} style={S} />
            <circle cx={cx} cy={cy} r={30} fill="none" strokeWidth={1.5} style={S} />
            <Txt x={cx} y={122} text={[it.name]} size={10} weight={700} fill={it.hi ? C.em : undefined} />
            <Txt x={cx} y={136} text={it.note} max={17} size={8.6} lh={10.5} muted />
          </g>
        );
      })}
      <Txt x={45} y={32} text={['posterior ↑']} size={8} muted />
    </Svg>
  );
}

/* Uncal herniation & Kernohan's notch */
export function Herniation() {
  return (
    <Svg h={236} label="Uncal herniation with Kernohan's notch phenomenon">
      <ellipse cx={170} cy={100} rx={150} ry={88} fill="none" strokeWidth={5} style={S} />
      <ellipse cx={170} cy={100} rx={144} ry={82} style={surf2} />
      <line x1={170} x2={170} y1={18} y2={68} strokeWidth={3} style={S} />
      <path d="M40,132 L150,112 M190,112 L300,132" strokeWidth={4} style={S} />
      <rect x={154} y={108} width={36} height={82} rx={10} fill={C.sl} fillOpacity={0.45} transform="translate(8,0)" />
      <ellipse cx={82} cy={72} rx={44} ry={30} fill={C.ro} fillOpacity={0.6} />
      <Txt x={82} y={76} text={['MASS']} size={10} weight={800} />
      <path d="M118,92 L146,108" stroke={C.ro} strokeWidth={2} markerEnd="url(#arw)" />
      <circle cx={150} cy={118} r={6} fill={C.am} />
      <circle cx={196} cy={116} r={8} fill="none" stroke={C.em} strokeWidth={2.5} />
      <Txt x={24} y={20} text={["Patient's R"]} size={9} weight={700} anchor="start" muted />
      <Txt x={316} y={20} text={["Patient's L"]} size={9} weight={700} anchor="end" muted />
      <Txt x={8} y={205} text={['R CN III compressed', '→ R fixed, dilated pupil ✓']} size={9.5} weight={600} anchor="start" fill={C.am} lh={12} />
      <Txt x={334} y={205} text={["L peduncle vs tentorium", "(Kernohan) → R hemiparesis"]} size={9.5} weight={600} anchor="end" fill={C.em} lh={12} />
      <line x1={150} y1={124} x2={90} y2={192} strokeDasharray="2 2" stroke={C.am} />
      <line x1={196} y1={124} x2={260} y2={192} strokeDasharray="2 2" stroke={C.em} />
      <Txt x={240} y={146} text={['tentorium']} size={8.5} muted />
    </Svg>
  );
}

/* Aortic dissection classifications */
export function AorticDissection() {
  const sets = [
    { k: 'DeBakey I', asc: true, arch: true, desc: true },
    { k: 'DeBakey II', asc: true, arch: false, desc: false },
    { k: 'DeBakey III', asc: false, arch: false, desc: true },
  ];
  return (
    <Svg h={240} label="Stanford and DeBakey classification of aortic dissection">
      <rect x={4} y={4} width={108} height={196} rx={10} fill={C.em} fillOpacity={0.1} stroke={C.em} />
      {sets.map((s, i) => {
        const ox = 12 + i * 112;
        const asc = `M${ox + 30},150 L${ox + 30},70`;
        const arch = `M${ox + 30},70 Q${ox + 30},34 ${ox + 50},34 Q${ox + 70},34 ${ox + 70},70`;
        const desc = `M${ox + 70},70 L${ox + 70},178`;
        return (
          <g key={s.k}>
            <circle cx={ox + 30} cy={164} r={14} fill={C.ro} fillOpacity={0.18} style={S} />
            {[asc, arch, desc].map((d, j) => (
              <path key={j} d={d} fill="none" strokeWidth={13} strokeLinecap="round" style={{ stroke: 'var(--line)' }} />
            ))}
            <path d={`M${ox + 40},38 l0,-14 M${ox + 50},34 l0,-14 M${ox + 60},38 l0,-14`} strokeWidth={4} style={{ stroke: 'var(--line)' }} />
            {s.asc && <path d={asc} fill="none" stroke={C.ro} strokeWidth={4} strokeDasharray="6 3" />}
            {s.arch && <path d={arch} fill="none" stroke={C.ro} strokeWidth={4} strokeDasharray="6 3" />}
            {s.desc && <path d={`M${ox + 70},${s.arch ? 70 : 76} L${ox + 70},178`} fill="none" stroke={C.ro} strokeWidth={4} strokeDasharray="6 3" />}
            <Txt x={ox + 50} y={196} text={[s.k]} size={10} weight={700} />
          </g>
        );
      })}
      <path d="M12,212 L212,212" stroke={C.ro} strokeWidth={2} />
      <Txt x={112} y={228} text={['Stanford A → emergency surgery']} size={9.5} weight={700} fill={C.ro} />
      <path d="M236,212 L328,212" stroke={C.sky} strokeWidth={2} />
      <Txt x={282} y={224} text={['Stanford B →', 'medical / TEVAR']} size={9} weight={700} fill={C.sky} lh={11} />
    </Svg>
  );
}

/* Leg coverage by thirds */
export function LegFlapThirds() {
  const thirds = [
    { y1: 16, y2: 74, col: C.sky, label: 'Upper ⅓ → Gastrocnemius flap' },
    { y1: 74, y2: 130, col: C.am, label: 'Middle ⅓ → Soleus flap' },
    { y1: 130, y2: 186, col: C.em, label: 'Lower ⅓ & foot → FREE flap', hi: true },
  ];
  const lx = (y: number) => 50 + ((y - 16) / 170) * 20;
  const rx = (y: number) => 130 - ((y - 16) / 170) * 20;
  return (
    <Svg h={220} label="Soft tissue coverage of the leg by thirds">
      {thirds.map((t) => (
        <g key={t.label}>
          <path
            d={`M${lx(t.y1)},${t.y1} L${rx(t.y1)},${t.y1} L${rx(t.y2)},${t.y2} L${lx(t.y2)},${t.y2} Z`}
            fill={t.col}
            fillOpacity={t.hi ? 0.35 : 0.15}
            stroke={t.col}
          />
          <line x1={rx((t.y1 + t.y2) / 2) + 4} x2={156} y1={(t.y1 + t.y2) / 2} y2={(t.y1 + t.y2) / 2} stroke={t.col} strokeDasharray="3 2" />
          <Txt x={160} y={(t.y1 + t.y2) / 2 + 4} text={t.label} max={26} size={10.5} weight={t.hi ? 800 : 600} anchor="start" fill={t.col} />
        </g>
      ))}
      <path d="M70,186 L70,206 L150,206 Q150,192 110,186 Z" style={surf2} stroke="var(--muted)" />
      <rect x={76} y={148} width={26} height={22} rx={4} fill={C.ro} fillOpacity={0.7} />
      <Txt x={89} y={182} text={['defect']} size={8} weight={700} fill={C.ro} />
      <Txt x={90} y={12} text={['knee']} size={8.5} muted />
      <Txt x={170} y={214} text={['Godina: free flap within 72 h → fewest failures/infections']} size={9} weight={600} muted />
    </Svg>
  );
}

/* Flexor tendon zones */
export function FlexorZones() {
  const zones = [
    { k: 'Zone I', y1: 10, y2: 48, note: 'FDP only (distal to FDS insertion)' },
    { k: 'Zone II', y1: 48, y2: 116, note: "FDS + FDP in sheath — 'no man's land'", hi: true },
    { k: 'Zone III', y1: 116, y2: 160, note: 'Palm (lumbrical origins)' },
    { k: 'Zone IV', y1: 160, y2: 190, note: 'Carpal tunnel' },
    { k: 'Zone V', y1: 190, y2: 222, note: 'Forearm' },
  ];
  return (
    <Svg h={228} label="Flexor tendon zones of the hand">
      <rect x={118} y={8} width={44} height={112} rx={20} style={surf2} />
      <rect x={92} y={110} width={96} height={52} rx={14} style={surf2} />
      <rect x={110} y={158} width={60} height={34} rx={6} style={surf2} />
      <rect x={114} y={188} width={52} height={36} rx={6} style={surf2} />
      {zones.map((z) => (
        <g key={z.k}>
          {z.hi && <rect x={86} y={z.y1} width={108} height={z.y2 - z.y1} fill={C.em} fillOpacity={0.25} />}
          <line x1={84} x2={196} y1={z.y2} y2={z.y2} strokeDasharray="3 2" style={S} />
          <Txt x={80} y={(z.y1 + z.y2) / 2 + 4} text={[z.k]} size={10} weight={700} anchor="end" fill={z.hi ? C.em : undefined} />
          <Txt x={202} y={(z.y1 + z.y2) / 2 + 2} text={z.note} max={24} size={8.8} anchor="start" lh={10.5} weight={z.hi ? 700 : 400} fill={z.hi ? C.em : undefined} muted={!z.hi} />
        </g>
      ))}
      <line x1={140} x2={140} y1={18} y2={222} stroke={C.am} strokeWidth={3} />
      <path d="M128,80 L152,92 M152,80 L128,92" stroke={C.ro} strokeWidth={3} />
      <path d="M118,30 h44 M118,66 h44" style={S} strokeWidth={0.8} />
    </Svg>
  );
}

/* Axillary node levels relative to pectoralis minor */
export function BreastAxilla() {
  return (
    <Svg h={214} label="Axillary lymph node levels and sentinel node">
      <path d="M150,24 L186,24 L222,172 L186,172 Z" fill={C.vi} fillOpacity={0.25} stroke={C.vi} />
      <Txt x={204} y={190} text={['pectoralis minor']} size={9} weight={600} fill={C.vi} />
      {[
        [96, 112],
        [118, 136],
        [84, 146],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={8} fill={i === 0 ? C.em : C.am} fillOpacity={i === 0 ? 0.9 : 0.5} stroke={i === 0 ? C.em : C.am} />
      ))}
      {[
        [176, 92],
        [186, 122],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={8} fill={C.am} fillOpacity={0.5} stroke={C.am} />
      ))}
      {[
        [238, 46],
        [262, 66],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={8} fill={C.am} fillOpacity={0.5} stroke={C.am} />
      ))}
      <Txt x={100} y={86} text={['Level I', '(lateral)']} size={10} weight={700} lh={12} />
      <Txt x={210} y={108} text={['II']} size={10} weight={700} anchor="start" />
      <Txt x={262} y={36} text={['Level III (medial)']} size={10} weight={700} />
      <path d="M89,116 L40,150" stroke={C.em} strokeWidth={1.4} />
      <Txt x={8} y={164} text={['Sentinel node']} size={9.5} weight={700} fill={C.em} anchor="start" />
      <path d="M10,214 Q40,150 120,176 Q170,190 180,214 Z" fill={C.ro} fillOpacity={0.15} stroke={C.ro} />
      <Txt x={70} y={200} text={['breast']} size={9} muted />
      <Txt x={278} y={146} text={['Z0011:', '1–2 +ve SLN', '+ BCS + WBRT', '→ no ALND']} size={9.5} weight={700} fill={C.em} lh={12} />
    </Svg>
  );
}

/* Bismuth–Corlette classification */
export function Bismuth() {
  const types = ['I', 'II', 'IIIa', 'IIIb', 'IV'];
  return (
    <Svg h={196} label="Bismuth–Corlette classification of hilar cholangiocarcinoma">
      {types.map((k, i) => {
        const cx = 34 + i * 68;
        const seg = {
          chd: `M${cx},130 L${cx},95`,
          cbd: `M${cx},130 L${cx},158`,
          rhd: `M${cx},95 L${cx - 16},72`,
          rs: `M${cx - 16},72 L${cx - 28},50 M${cx - 16},72 L${cx - 8},48`,
          lhd: `M${cx},95 L${cx + 16},72`,
          ls: `M${cx + 16},72 L${cx + 28},50 M${cx + 16},72 L${cx + 8},48`,
        };
        const inv: string[] = [];
        if (k === 'I') inv.push(`M${cx},126 L${cx},106`);
        if (k !== 'I') inv.push(`M${cx},112 L${cx},95 L${cx - 6},87 M${cx},95 L${cx + 6},87`);
        if (k === 'IIIa' || k === 'IV') inv.push(seg.rhd, seg.rs);
        if (k === 'IIIb' || k === 'IV') inv.push(seg.lhd, seg.ls);
        const hi = k === 'IIIa';
        return (
          <g key={k}>
            {hi && <rect x={cx - 33} y={22} width={66} height={170} rx={10} fill={C.em} fillOpacity={0.1} stroke={C.em} />}
            {Object.values(seg).map((d, j) => (
              <path key={j} d={d} fill="none" strokeWidth={4} strokeLinecap="round" style={{ stroke: 'var(--line)' }} />
            ))}
            {inv.map((d, j) => (
              <path key={j} d={d} fill="none" stroke={C.ro} strokeWidth={6} strokeLinecap="round" strokeOpacity={0.85} />
            ))}
            <Txt x={cx} y={178} text={[k]} size={11} weight={800} fill={hi ? C.em : undefined} />
          </g>
        );
      })}
      <Txt x={8} y={14} text={["R (viewer's left)"]} size={8.5} anchor="start" muted />
      <Txt x={332} y={14} text={['a = right · b = left']} size={8.5} anchor="end" weight={700} muted />
    </Svg>
  );
}

/* Critical view of safety */
export function CriticalView() {
  return (
    <Svg h={222} label="Calot's (hepatocystic) triangle and the critical view of safety">
      <path d="M0,0 H340 V44 Q260,62 180,48 Q100,34 0,56 Z" fill="#B45309" fillOpacity={0.25} />
      <Txt x={40} y={24} text={['Liver']} size={10} weight={700} />
      <path d="M110,40 L110,148" stroke={C.am} strokeWidth={8} strokeLinecap="round" />
      <path d="M110,148 L110,206" stroke={C.am} strokeWidth={8} strokeLinecap="round" />
      <polygon points="114,140 160,128 160,56 114,50" fill={C.sky} fillOpacity={0.25} stroke={C.sky} strokeDasharray="3 2" />
      <g transform="rotate(-18 236 104)">
        <ellipse cx={236} cy={104} rx={74} ry={32} fill={C.em} fillOpacity={0.22} stroke={C.em} strokeWidth={1.5} />
      </g>
      <path d="M110,146 Q140,140 166,128" fill="none" stroke={C.am} strokeWidth={6} strokeLinecap="round" />
      <path d="M120,58 Q150,80 168,112" fill="none" stroke={C.ro} strokeWidth={3} />
      <Txt x={98} y={96} text={['CHD']} size={9.5} weight={700} anchor="end" />
      <Txt x={98} y={186} text={['CBD']} size={9.5} weight={700} anchor="end" />
      <Txt x={142} y={156} text={['cystic duct']} size={9} weight={600} fill={C.am} />
      <Txt x={178} y={70} text={['cystic artery']} size={9} weight={600} fill={C.ro} anchor="start" />
      <Txt x={138} y={98} text={['Δ']} size={12} weight={800} fill={C.sky} />
      <Txt x={262} y={104} text={['Gallbladder']} size={10} weight={700} />
      <Txt
        x={150}
        y={180}
        anchor="start"
        text={['✓ Hepatocystic Δ cleared', '✓ Lower ⅓ GB off cystic plate', '✓ Only 2 structures enter GB']}
        size={9.5}
        weight={700}
        lh={13}
        fill={C.em}
      />
    </Svg>
  );
}

/* Laparoscopic inguinal anatomy (right side, posterior view) */
export function InguinalLap() {
  return (
    <Svg h={222} label="Laparoscopic view of the right groin: triangles of doom and pain">
      <polygon points="80,98 186,93 96,22" fill={C.sky} fillOpacity={0.15} stroke={C.sky} strokeDasharray="3 2" />
      <polygon points="190,94 120,206 262,206" fill={C.ro} fillOpacity={0.22} />
      <polygon points="202,96 334,92 334,206 268,206" fill={C.am} fillOpacity={0.35} stroke={C.am} />
      <line x1={20} y1={100} x2={334} y2={93} strokeWidth={5} strokeDasharray="8 4" style={{ stroke: 'var(--line)' }} />
      <line x1={188} y1={90} x2={96} y2={14} stroke={C.vi} strokeWidth={3} />
      <line x1={190} y1={94} x2={120} y2={206} stroke={C.sky} strokeWidth={3} />
      <line x1={190} y1={94} x2={262} y2={206} stroke={C.ro} strokeWidth={3} />
      <circle cx={190} cy={92} r={8} fill="none" strokeWidth={2} style={S} />
      <Txt x={112} y={72} text={["Hesselbach's Δ", '(direct)']} size={9} weight={700} lh={11} />
      <Txt x={196} y={78} text={['deep ring (indirect)']} size={8.5} anchor="start" muted />
      <Txt x={126} y={30} text={['inf. epigastric']} size={8.5} anchor="start" fill={C.vi} />
      <Txt x={190} y={168} text={['DOOM', 'ext. iliac vessels']} size={9.5} weight={800} lh={12} fill={C.ro} />
      <Txt x={298} y={140} text={['PAIN', 'LFCN, GFN,', 'femoral n.']} size={9.5} weight={800} lh={12} />
      <Txt x={104} y={218} text={['vas']} size={9} weight={700} fill={C.sky} />
      <Txt x={268} y={218} text={['gonadal vessels']} size={9} weight={700} fill={C.ro} />
      <Txt x={24} y={116} text={['iliopubic tract']} size={8.5} anchor="start" muted />
      <Txt x={6} y={12} text={['← medial']} size={8.5} anchor="start" muted />
      <Txt x={334} y={12} text={['lateral →']} size={8.5} anchor="end" muted />
    </Svg>
  );
}

/* Thyroglossal tract and Sistrunk operation */
export function ThyroglossalTract() {
  return (
    <Svg h={224} label="Thyroglossal duct tract and the Sistrunk operation">
      <path d="M30,60 Q60,10 150,22 Q205,30 200,70 Q170,92 30,80 Z" fill={C.ro} fillOpacity={0.18} stroke={C.ro} />
      <Txt x={90} y={56} text={['Tongue']} size={10} weight={700} />
      <circle cx={190} cy={44} r={4.5} fill={C.am} />
      <path d="M190,48 Q196,80 182,108 Q176,124 176,140 Q176,170 176,196" fill="none" stroke={C.am} strokeWidth={2.5} strokeDasharray="5 3" />
      <rect x={146} y={104} width={68} height={12} rx={6} fill={C.sl} fillOpacity={0.5} />
      <rect x={164} y={98} width={30} height={24} rx={4} fill="none" stroke={C.em} strokeWidth={2} strokeDasharray="3 2" />
      <circle cx={178} cy={146} r={15} fill={C.sky} fillOpacity={0.35} stroke={C.sky} strokeWidth={1.5} />
      <path d="M134,200 Q150,184 176,196 Q202,184 218,200 Q200,216 176,206 Q152,216 134,200 Z" fill="#B45309" fillOpacity={0.35} stroke="#B45309" />
      <Txt x={224} y={42} text={['Foramen caecum']} size={9.5} anchor="start" weight={600} />
      <Txt x={224} y={110} text={['Hyoid — central body', 'excised']} size={9.5} anchor="start" weight={700} fill={C.em} lh={11.5} />
      <Txt x={224} y={150} text={['Thyroglossal cyst']} size={9.5} anchor="start" weight={600} fill={C.sky} />
      <Txt x={224} y={202} text={['Thyroid — confirm', 'normal on USG first']} size={9.5} anchor="start" lh={11.5} weight={600} />
      <Txt x={12} y={130} text={['Sistrunk =', 'cyst + tract +', 'central hyoid +', 'core to foramen', 'caecum']} size={9.5} anchor="start" weight={700} lh={12} />
    </Svg>
  );
}

/* Wallace rule of nines + Parkland worked example */
export function RuleOfNines() {
  return (
    <Svg h={238} label="Rule of nines and Parkland calculation">
      <circle cx={84} cy={28} r={17} fill={C.sky} fillOpacity={0.3} stroke={C.sky} />
      <rect x={60} y={48} width={48} height={82} rx={8} fill={C.ro} fillOpacity={0.25} stroke={C.ro} />
      <rect x={36} y={50} width={20} height={76} rx={8} fill={C.am} fillOpacity={0.3} stroke={C.am} />
      <rect x={112} y={50} width={20} height={76} rx={8} fill={C.am} fillOpacity={0.3} stroke={C.am} />
      <rect x={61} y={134} width={22} height={92} rx={8} fill={C.vi} fillOpacity={0.3} stroke={C.vi} />
      <rect x={85} y={134} width={22} height={92} rx={8} fill={C.vi} fillOpacity={0.3} stroke={C.vi} />
      <Txt x={84} y={32} text={['9']} size={11} weight={800} />
      <Txt x={84} y={86} text={['18', 'front']} size={10} weight={800} lh={12} />
      <Txt x={46} y={92} text={['9']} size={10} weight={800} />
      <Txt x={122} y={92} text={['9']} size={10} weight={800} />
      <Txt x={72} y={184} text={['18']} size={10} weight={800} />
      <Txt x={96} y={184} text={['18']} size={10} weight={800} />
      <Txt x={84} y={236} text={['Back 18 · Perineum 1']} size={8.5} muted />
      <rect x={160} y={10} width={176} height={168} rx={10} style={surf2} />
      <Txt
        x={170}
        y={30}
        anchor="start"
        text={['Parkland (24 h)', '4 mL × 70 kg × 40%', '= 11,200 mL RL', '', 'First 8 h from BURN: 5,600 mL', 'Next 16 h: 5,600 mL']}
        size={10}
        weight={600}
        lh={14}
      />
      <rect x={166} y={128} width={164} height={42} rx={8} fill={C.em} fillOpacity={0.18} stroke={C.em} />
      <Txt x={248} y={145} text={['Arrives at 2 h →', '5,600 mL over next 6 h']} size={10} weight={800} fill={C.em} lh={13} />
      <line x1={168} x2={330} y1={204} y2={204} strokeWidth={3} style={{ stroke: 'var(--line)' }} />
      <rect x={168} y={198} width={54} height={12} rx={3} fill={C.em} fillOpacity={0.5} />
      <line x1={182} x2={182} y1={192} y2={216} stroke={C.ro} strokeWidth={2} />
      <Txt x={168} y={228} text={['0 h']} size={8.5} anchor="start" muted />
      <Txt x={182} y={190} text={['arrival']} size={8} fill={C.ro} />
      <Txt x={222} y={228} text={['8 h']} size={8.5} muted />
      <Txt x={330} y={228} text={['24 h']} size={8.5} anchor="end" muted />
    </Svg>
  );
}

/* FAST windows */
export function FastViews() {
  const pts = [
    { x: 170, y: 64, label: 'Subxiphoid (pericardial)', pos: false, lx: 170, ly: 14, a: 'middle' as const },
    { x: 116, y: 104, label: "RUQ — Morison's pouch", pos: true, lx: 8, ly: 96, a: 'start' as const },
    { x: 224, y: 104, label: 'LUQ — splenorenal', pos: true, lx: 332, ly: 96, a: 'end' as const },
    { x: 170, y: 178, label: 'Pelvic — pouch of Douglas', pos: false, lx: 170, ly: 222, a: 'middle' as const },
  ];
  return (
    <Svg h={230} label="FAST examination windows">
      <rect x={96} y={26} width={148} height={176} rx={44} style={surf2} />
      <ellipse cx={128} cy={110} rx={28} ry={18} fill="#B45309" fillOpacity={0.25} />
      <ellipse cx={214} cy={108} rx={18} ry={13} fill={C.vi} fillOpacity={0.25} />
      <ellipse cx={170} cy={56} rx={16} ry={12} fill={C.ro} fillOpacity={0.2} />
      {pts.map((p) => (
        <g key={p.label}>
          <circle cx={p.x} cy={p.y} r={10} fill={p.pos ? C.ro : 'none'} fillOpacity={p.pos ? 0.85 : 0} stroke={p.pos ? C.ro : C.em} strokeWidth={2.5} />
          <Txt x={p.lx} y={p.ly} text={p.label} max={p.y > 150 ? 32 : 16} size={9.5} weight={700} anchor={p.a} fill={p.pos ? C.ro : undefined} lh={11.5} />
        </g>
      ))}
      <Txt x={8} y={150} text={['● = fluid', 'Unstable +', 'FAST + →', 'LAPAROTOMY']} size={9.5} weight={700} anchor="start" fill={C.ro} lh={12} />
      <Txt x={332} y={150} text={['E-FAST adds', 'both anterior', 'chests (PTX)']} size={9} anchor="end" muted lh={11.5} />
      <Txt x={104} y={40} text={["pt's R"]} size={8} anchor="start" muted />
    </Svg>
  );
}

/* Chest landmarks: needle decompression & safe triangle */
export function ChestLandmarks() {
  const ribs = [48, 68, 88, 108, 128, 148];
  return (
    <Svg h={220} label="Needle decompression sites and the safe triangle">
      <path d="M30,30 L210,30 L190,206 L50,206 Z" style={surf2} />
      <rect x={113} y={34} width={14} height={118} rx={4} fill={C.sl} fillOpacity={0.4} />
      {ribs.map((y) => (
        <g key={y}>
          <path d={`M113,${y} Q80,${y + 4} 38,${y + 14}`} fill="none" strokeWidth={1.4} style={S} />
          <path d={`M127,${y} Q160,${y + 4} 202,${y + 14}`} fill="none" strokeWidth={1.4} style={S} />
        </g>
      ))}
      <polygon points="38,58 40,152 74,152" fill={C.am} fillOpacity={0.35} stroke={C.am} />
      <circle cx={80} cy={86} r={7} fill="none" stroke={C.sky} strokeWidth={2.5} />
      <circle cx={48} cy={140} r={8} fill={C.em} fillOpacity={0.85} />
      <circle cx={86} cy={152} r={3} style={{ fill: 'var(--muted)' }} />
      <Txt x={36} y={22} text={["patient's R"]} size={8.5} anchor="start" muted />
      <g>
        <circle cx={222} cy={60} r={7} fill={C.em} />
        <Txt x={234} y={57} anchor="start" text={['Adults (ATLS 10):', '4th/5th ICS, just', 'anterior to MAL']} size={9.5} weight={700} fill={C.em} lh={11.5} />
        <circle cx={222} cy={118} r={6} fill="none" stroke={C.sky} strokeWidth={2.5} />
        <Txt x={234} y={115} anchor="start" text={['Children:', '2nd ICS, MCL']} size={9.5} weight={700} fill={C.sky} lh={11.5} />
        <rect x={215} y={152} width={14} height={12} fill={C.am} fillOpacity={0.5} />
        <Txt x={234} y={161} anchor="start" text={['Safe triangle', '(chest drain)']} size={9.5} weight={700} fill={C.am} lh={11.5} />
      </g>
    </Svg>
  );
}

/* Neck zones */
export function NeckZones() {
  const z = [
    { k: 'Zone III', y1: 30, y2: 80, col: C.sky, note: 'Angle of mandible → skull base' },
    { k: 'Zone II', y1: 80, y2: 140, col: C.em, note: 'Cricoid → angle of mandible', hi: true },
    { k: 'Zone I', y1: 140, y2: 196, col: C.am, note: 'Clavicle/sternal notch → cricoid' },
  ];
  return (
    <Svg h={222} label="Zones of the neck for penetrating trauma">
      <path d="M190,10 Q200,30 196,60 L204,196 L100,196 L94,100 L88,82 L150,82 L160,46 Q150,14 190,10 Z" style={surf2} stroke="var(--muted)" />
      {z.map((t) => (
        <g key={t.k}>
          <rect x={86} y={t.y1} width={122} height={t.y2 - t.y1} fill={t.col} fillOpacity={t.hi ? 0.3 : 0.14} />
          <line x1={60} x2={210} y1={t.y1} y2={t.y1} strokeDasharray="3 2" style={S} />
          <Txt x={148} y={(t.y1 + t.y2) / 2 + 4} text={[t.k]} size={11} weight={800} fill={t.col} />
          <Txt x={216} y={(t.y1 + t.y2) / 2} text={t.note} max={20} size={9} anchor="start" weight={t.hi ? 700 : 400} lh={11} />
        </g>
      ))}
      <line x1={60} x2={210} y1={196} y2={196} strokeDasharray="3 2" style={S} />
      <path d="M100,102 L112,114 M112,102 L100,114" stroke={C.ro} strokeWidth={3} />
      <Txt x={10} y={34} text={['skull base']} size={8.5} anchor="start" muted />
      <Txt x={10} y={84} text={['mandible angle']} size={8.5} anchor="start" muted />
      <Txt x={10} y={144} text={['cricoid']} size={8.5} anchor="start" muted />
      <Txt x={10} y={200} text={['clavicle']} size={8.5} anchor="start" muted />
      <Txt x={170} y={216} text={['Hard signs → OR, whatever the zone']} size={9.5} weight={700} fill={C.ro} />
    </Svg>
  );
}

/* Breslow thickness & excision margins */
export function Breslow() {
  const mm = (v: number) => 40 + v * 30;
  const rows = [
    ['In situ', '0.5–1 cm'],
    ['≤ 1 mm', '1 cm'],
    ['1–2 mm', '1–2 cm'],
    ['> 2 mm', '2 cm'],
  ];
  return (
    <Svg h={206} label="Breslow thickness and excision margins">
      <rect x={10} y={30} width={150} height={10} fill={C.am} fillOpacity={0.4} />
      <rect x={10} y={40} width={150} height={40} fill={C.ro} fillOpacity={0.1} />
      <rect x={10} y={80} width={150} height={66} fill={C.ro} fillOpacity={0.18} />
      <rect x={10} y={146} width={150} height={44} fill={C.am} fillOpacity={0.14} />
      <path d={`M56,30 L116,30 L104,${mm(1.5)} L74,${mm(1.5) - 6} Z`} fill="#451A03" stroke={C.am} />
      <Txt x={14} y={60} text={['papillary dermis']} size={8} anchor="start" muted />
      <Txt x={14} y={118} text={['reticular dermis']} size={8} anchor="start" muted />
      <Txt x={14} y={172} text={['subcutis']} size={8} anchor="start" muted />
      <Txt x={14} y={24} text={['epidermis']} size={8} anchor="start" muted />
      <line x1={168} x2={168} y1={40} y2={mm(4.5)} strokeWidth={1.2} style={S} />
      {[0, 1, 2, 3, 4].map((v) => (
        <g key={v}>
          <line x1={164} x2={172} y1={mm(v)} y2={mm(v)} strokeWidth={1.2} style={S} />
          <Txt x={176} y={mm(v) + 3} text={[`${v}`]} size={8} anchor="start" muted />
        </g>
      ))}
      <path d={`M130,40 L130,${mm(1.5)}`} stroke={C.em} strokeWidth={2} markerEnd="url(#arw)" markerStart="url(#arw)" />
      <Txt x={136} y={mm(0.9)} text={['1.5', 'mm']} size={8.5} anchor="start" weight={700} fill={C.em} lh={10} />
      {rows.map(([a, b], i) => {
        const y = 22 + i * 30;
        const hi = i === 2;
        return (
          <g key={a}>
            <rect x={196} y={y} width={140} height={26} rx={6} fill={hi ? C.em : 'none'} fillOpacity={hi ? 0.18 : 0} stroke={hi ? C.em : 'var(--line)'} />
            <Txt x={204} y={y + 17} text={[a]} size={10} weight={700} anchor="start" />
            <Txt x={330} y={y + 17} text={[b]} size={10} weight={700} anchor="end" fill={hi ? C.em : undefined} />
          </g>
        );
      })}
      <Txt x={266} y={12} text={['Breslow → margin']} size={9.5} weight={700} muted />
      <Txt x={266} y={160} text={['SLNB if ≥ 0.8 mm', 'or ulcerated']} size={10} weight={800} fill={C.em} lh={13} />
    </Svg>
  );
}
