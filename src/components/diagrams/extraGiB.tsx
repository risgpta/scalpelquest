import { b, flow, r, rl, t, tbl, tiles, tl } from './specs';
import type { Entry } from './specs';

/** Diagrams for Gastrosurgery pack B (gastro-29 … gastro-40). */
export const DIAGRAMS_GI_B: Record<string, Entry> = {
  'gb-ww': flow('Restaging after TNT (OPRA)', [
    r(b('Restage ~8 wk after TNT', 'info', 'DRE + endoscopy + MRI (DWI)')),
    rl(['cCR', 'near-cCR', 'residual'], b('Complete response', 'good', 'white scar, no DWI signal'), b('Near-complete', 'warn', 'reassess in 6–12 wk'), b('Residual tumour', 'bad', 'proceed to TME')),
    r(b('Watch-and-wait', 'good', 'DRE/endoscopy q3–4 mo, MRI'), b('Regrowth ~25–35%', 'warn', 'mostly within 2 years')),
    r(b('Salvage TME for regrowth', 'vi', 'mostly luminal, resectable')),
  ]),
  'gb-polyp': tbl('Malignant polyp — Haggitt / Kikuchi', ['Level', 'Depth of invasion', 'Nodal risk'], [0.26, 0.4, 0.34], [
    ['Haggitt 1', 'Head of polyp', 'Low if favourable'],
    ['Haggitt 2', 'Neck', 'Low if favourable'],
    ['Haggitt 3', 'Stalk', 'Low if favourable'],
    ['Haggitt 4', 'Below stalk / any sessile', 'Use Kikuchi depth'],
    ['Kikuchi sm1', 'Upper third submucosa', '≈ 3%'],
    ['Kikuchi sm3', 'Lower third submucosa', '≈ 23%'],
  ], { hi: 1, note: 'Any LVI, G3, margin < 1 mm or budding Bd2–3 → colectomy' }),
  'gb-stent': flow('Malignant left colon obstruction', [
    r(b('Left-sided obstruction', 'warn', 'CT: no perforation/peritonitis')),
    rl(['potentially curable', 'palliative'], b('Potentially curable', 'info'), b('Incurable / metastatic', 'info')),
    r(b('Resection or SEMS bridge', 'good', '~2 wk to elective surgery'), b('SEMS usually preferred', 'good', 'if no anti-VEGF therapy')),
    r(b('On bevacizumab: no SEMS', 'bad', 'high stent perforation risk'), b('Diverting loop colostomy', 'good', 'resume chemo after recovery')),
  ]),
  'gb-crlm': tl('Conversion chemotherapy for CRLM', [
    { when: 'Baseline', what: 'Unresectable bilobar CRLM; RAS/BRAF wt', tone: 'info' },
    { when: 'Regimen', what: 'Doublet + anti-EGFR (left-sided)', tone: 'vi' },
    { when: 'q 2–3 months', what: 'MDT reassesses resectability', tone: 'info' },
    { when: 'Resectable', what: 'Stop chemo; MRI, resect at ~4 wk', tone: 'good', hi: true },
    { when: 'Over-treated', what: 'SOS / CASH; vanishing lesions', tone: 'bad' },
    { when: 'Bevacizumab', what: 'Stop ≥ 6 weeks before surgery', tone: 'warn' },
  ]),
  'gb-crohnfist': flow('Complex perianal Crohn fistula', [
    r(b('MRI pelvis + EUA', 'info', 'map tracts, abscess, proctitis')),
    r(b('Drain sepsis first', 'good', 'loose (non-cutting) seton')),
    r(b('Anti-TNF induction', 'good', 'infliximab ± immunomodulator')),
    rl(['healed, rectum inactive', 'refractory'], b('Remove seton / LIFT / flap', 'vi', 'only if no active proctitis'), b('Diverting stoma', 'bad', 'proctectomy last resort')),
  ]),
  'gb-asuc': tl('Acute severe UC — decision points', [
    { when: 'Day 0', what: 'Truelove–Witts severe: IV steroids', tone: 'info' },
    { when: 'Day 0–1', what: 'C. difficile, CMV biopsy, LMWH', tone: 'info' },
    { when: 'Day 3', what: 'BM > 8, or 3–8 + CRP > 45 mg/L', tone: 'warn', hi: true },
    { when: 'Rescue', what: 'Infliximab or ciclosporin', tone: 'good' },
    { when: 'Rescue +4–7 d', what: 'No response → subtotal colectomy', tone: 'bad' },
    { when: 'Any time', what: 'Megacolon, perforation, bleed → surgery', tone: 'bad' },
  ]),
  'gb-strict': tbl('Crohn stricturoplasty — by length', ['Technique', 'Stricture', 'Note'], [0.32, 0.3, 0.38], [
    ['Heineke–Mikulicz', '< 10 cm', 'Commonest; transverse closure'],
    ['Finney', '10–20 cm', 'Folded; diverticulum risk'],
    ['Michelassi (SSIS)', '> 20 cm or multiple', 'Side-to-side isoperistaltic'],
    ['Resection', 'Abscess, fistula, ?cancer', 'Also phlegmon, perforation'],
    ['Balloon dilation', '≤ 5 cm, accessible', 'Endoscopic; no fistula'],
  ], { hi: 2, note: 'Bowel-sparing matters: short bowel if < 200 cm remains' }),
  'gb-divabs': flow('Diverticular abscess (Hinchey Ib/II)', [
    r(b('CT: diverticular abscess', 'warn', 'pericolic Ib / pelvic II')),
    rl(['small', 'larger'], b('Small abscess', 'info', '< 3 cm ASCRS; < 4–5 cm WSES'), b('Larger abscess', 'warn', 'percutaneous drainage + abx')),
    r(b('Recovered', 'good')),
    r(b('Colonoscopy at 6–8 wk', 'vi', 'exclude carcinoma'), b('Discuss elective colectomy', 'good', 'recurrence high after abscess')),
  ]),
  'gb-gist': tbl('GIST genotype and imatinib', ['Genotype', 'Imatinib', 'Implication'], [0.3, 0.26, 0.44], [
    ['KIT exon 11', 'Sensitive', '400 mg; adjuvant 3 yr if high'],
    ['KIT exon 9', 'Less sensitive', '800 mg in advanced disease'],
    ['PDGFRA D842V', 'Resistant', 'No adjuvant; avapritinib if M1'],
    ['Other PDGFRA', 'Sensitive', 'Treat as imatinib-sensitive'],
    ['SDH-def / NF1', 'Minimal', 'No adjuvant imatinib'],
  ], { hi: 2, note: 'Genotype before any adjuvant or neoadjuvant TKI' }),
  'gb-closedloop': tiles('ASBO: CT signs that override a normal lactate', [
    t('2 transitions', 'adjacent points = closed loop', 'bad'),
    t('U / C loop', 'radial mesenteric vessels', 'bad'),
    t('Whirl sign', 'mesenteric torsion', 'bad'),
    t('↓ Enhancement', 'most specific for ischaemia', 'bad'),
    t('Mesent. fluid', 'oedema, free fluid, ascites', 'warn'),
    t('Lactate', 'insensitive early; normal ≠ safe', 'warn'),
  ]),
  'gb-ih': flow('Recurrent pain after RYGB', [
    r(b('Recurrent colicky pain', 'warn', 'months after RYGB, weight loss')),
    r(b('CT: swirl, mushroom sign', 'info', 'sensitivity only ~60–90%')),
    rl(['CT positive', 'CT normal, pain recurs'], b('Laparoscopy', 'good'), b('Diagnostic laparoscopy', 'good', 'normal CT does not exclude')),
    r(b('Run bowel from IC valve', 'vi', 'retrograde inspection'), b('Close Petersen + JJ', 'good', 'non-absorbable running suture')),
  ]),
  'gb-nomi': tbl('Acute mesenteric ischaemia — first move', ['Type', 'Clue', 'First step'], [0.24, 0.38, 0.38], [
    ['Embolic', 'AF; SMA beyond middle colic', 'Embolectomy, 2nd look'],
    ['Thrombotic', 'Ostial; prior gut angina', 'Endovascular / ROMS'],
    ['NOMI', 'Low flow, pressors, spasm', 'IA papaverine, fix flow'],
    ['Venous (MVT)', 'Thrombophilia; SMV clot', 'Anticoagulate first'],
    ['Any + peritonitis', 'Necrotic bowel', 'Laparotomy, resect'],
  ], { hi: 2, note: 'CTA first-line; revascularise before judging viability' }),
};
