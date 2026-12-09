import { b, flow, r, rl, t, tbl, tiles, tl } from './specs';
import type { Entry } from './specs';

/** Diagrams for Urology pack A (uro-17 … uro-28). */
export const DIAGRAMS_URO_A: Record<string, Entry> = {
  'ua-srm': flow('Small renal mass (cT1a) pathway', [
    r(b('Enhancing solid mass ≤ 4 cm', 'warn', '~20% benign (oncocytoma, AML)')),
    rl(['fit', 'frail / comorbid'], b('Partial nephrectomy', 'good', 'imperative: solitary, CKD'), b('Ablation or surveillance', 'info', 'best for tumours < 3 cm')),
    r(b('Biopsy before ablation', 'vi', 'separate session preferred'), b('AS: growth > 5 mm/yr', 'warn', 'or reaches 4 cm: treat')),
  ]),
  'ua-crn': tbl('IMDC risk and cytoreductive nephrectomy', ['Risk', 'Score', 'Approach'], [0.27, 0.15, 0.58], [
    ['Favourable', '0', 'CN reasonable if low volume'],
    ['Intermediate', '1–2', 'Systemic first; deferred CN'],
    ['Poor', '3–6', 'Systemic therapy; no CN first'],
    ['Clinical', '2', 'KPS < 80; < 1 yr to therapy'],
    ['Blood tests', '4', 'Low Hb; high Ca, neut, plt'],
  ], { hi: 2, note: 'CARMENA: sunitinib alone non-inferior' }),
  'ua-utuc': flow('High-risk UTUC — management', [
    r(b('High grade, > 2 cm, HN', 'bad', 'any one = high risk')),
    rl(['normal other kidney', 'imperative'], b('RNU + bladder cuff', 'good', 'excise intramural ureter'), b('Kidney-sparing', 'warn', 'solitary kidney / severe CKD')),
    r(b('Single post-op MMC', 'good', 'ODMIT-C: fewer bladder recurrences'), b('pT2+ / N+: adjuvant platinum', 'info', 'POUT trial')),
    r(b('Lynch suspected', 'vi', 'germline MMR testing')),
  ]),
  'ua-bcr': tl('Rising PSA after radical prostatectomy', [
    { when: '6 weeks', what: 'PSA undetectable after surgery', tone: 'good' },
    { when: 'BCR', what: 'PSA > 0.2 ng/mL, confirmed and rising', tone: 'warn' },
    { when: 'Imaging', what: 'PSMA PET if result changes management', tone: 'info' },
    { when: 'PET negative', what: 'Does not exclude prostate bed disease', tone: 'vi' },
    { when: 'PSA < 0.5', what: 'Early salvage RT to prostate bed', tone: 'good', hi: true },
    { when: 'Late', what: 'Salvage less effective at higher PSA', tone: 'bad' },
  ]),
  'ua-penile': tbl('Penile SCC — groin management', ['Groin / tumour', 'Action'], [0.45, 0.55], [
    ['cN0, pTis / pTa / pT1a G1', 'Surveillance'],
    ['cN0, pT1b or higher', 'DSNB or modified ILND'],
    ['cN1–2 mobile nodes', 'FNA, then radical ILND'],
    ['cN3 fixed / bulky', 'Neoadjuvant TIP, then surgery'],
    ['≥ 2 nodes or ENE', 'Ipsilateral pelvic LND'],
  ], { hi: 1, note: '~20–25% of cN0 groins hold micrometastases' }),
  'ua-rplnd': tbl('Residual mass after chemotherapy', ['', 'NSGCT', 'Seminoma'], [0.26, 0.37, 0.37], [
    ['Threshold', '> 1 cm, markers normal', '> 3 cm'],
    ['FDG PET', 'Not useful (teratoma)', 'Yes, ≥ 6 weeks post chemo'],
    ['Action', 'PC-RPLND, full resection', 'Resect / treat if PET avid'],
    ['Histology', 'Necrosis 50%, teratoma 35%', 'Mostly necrosis'],
    ['Small mass', '< 1 cm: surveillance', '< 3 cm: surveillance'],
  ], { hiCol: 1, note: 'Teratoma is chemoresistant and PET-negative' }),
  'ua-pheo': tiles('Phaeochromocytoma pre-op targets', [
    t('Alpha first', '7–14 days, salt + fluids', 'good'),
    t('BP < 130/80', 'seated target', 'info'),
    t('SBP > 90', 'standing target', 'info'),
    t('HR 60–70', 'seated; 70–80 standing', 'warn'),
    t('Then beta', 'only after alpha blockade', 'vi'),
    t('No biopsy', 'until phaeo excluded', 'bad'),
  ]),
  'ua-lymph': tbl('Perigraft collections after transplant', ['', 'Urinoma', 'Lymphocele'], [0.26, 0.37, 0.37], [
    ['Timing', 'Early, first 2 weeks', '2 weeks to 6 months'],
    ['Fluid creatinine', 'Much higher than serum', 'About equal to serum'],
    ['Cells', 'Few', 'Lymphocytes'],
    ['First step', 'Catheter, PCN, stent', 'Aspirate / drain'],
    ['Definitive', 'Re-implant if needed', 'Peritoneal fenestration'],
  ], { hiCol: 2, note: 'Identify the graft ureter at fenestration' }),
  'ua-ureter': flow('Ureteric injury — repair by level', [
    r(b('Recognised intra-op', 'info', 'repair now if stable')),
    r(b('Upper / mid, gap 2–3 cm', 'good', 'ureteroureterostomy'), b('Distal ureter', 'good', 'ureteroneocystostomy')),
    r(b('Distal gap ~6–10 cm', 'vi', 'psoas hitch'), b('Distal gap ~10–15 cm', 'vi', 'Boari flap + psoas hitch')),
    r(b('TUU', 'warn', 'not with stones / RT / UC'), b('Longer / proximal loss', 'bad', 'ileal ureter / autotransplant')),
  ]),
  'ua-ngb': flow('Neurogenic bladder after SCI', [
    r(b('High-pressure NDO + DSD', 'bad', 'Pdet > 40 cmH2O: renal risk')),
    r(b('CIC 4–6 times daily', 'good', 'volumes under ~400–500 mL'), b('Antimuscarinic', 'good', 'first-line for NDO')),
    r(b('Refractory', 'warn', 'botulinum toxin A 200 U')),
    r(b('Still failing', 'vi', 'augmentation cystoplasty'), b('Lesion ≥ T6', 'bad', 'watch for autonomic dysreflexia')),
  ]),
  'ua-bph': tbl('BPO surgery by prostate volume', ['Volume', 'Preferred options'], [0.28, 0.72], [
    ['< 30 mL', 'TUIP or TURP'],
    ['30–80 mL', 'TURP; PVP, Rezum, PUL (< 70)'],
    ['> 80 mL', 'HoLEP / ThuLEP / bipolar EEP'],
    ['> 80 mL alt.', 'Open / robotic simple prost.'],
    ['Antithrombotics', 'HoLEP or PVP: least bleeding'],
  ], { hi: 2, note: 'Refractory retention = absolute indication' }),
  'ua-epn': tbl('Huang–Tseng EPN classes', ['Class', 'Gas location', 'Management'], [0.15, 0.45, 0.4], [
    ['1', 'Collecting system only', 'Antibiotics + PCD/stent'],
    ['2', 'Parenchyma, no extension', 'Antibiotics + PCD'],
    ['3A', 'Perinephric space', 'PCD if < 2 risk factors'],
    ['3B', 'Pararenal space', 'PCD if < 2 risk factors'],
    ['4', 'Bilateral or solitary kidney', 'Antibiotics + PCD'],
  ], { hi: 4, note: 'Risk factors: low platelets, AKI, low GCS, shock' }),
};
