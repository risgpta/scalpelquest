import { b, flow, r, rl, t, tbl, tiles, tl } from './specs';
import type { Entry } from './specs';

/** Diagrams for Urology pack B (uro-29 … uro-40). */
export const DIAGRAMS_URO_B: Record<string, Entry> = {
  'ub-preg': flow('Ureteric stone in pregnancy', [
    r(b('Symptomatic stone', 'warn', 'US first, MRI second line')),
    r(b('Conservative first', 'info', 'most pass spontaneously')),
    rl(['infected / no URS', 'failed, no sepsis'], b('Stent or nephrostomy', 'warn', 'exchange every 4–6 weeks'), b('Ureteroscopy + laser', 'good', 'definitive, one sitting')),
    r(b('SWL contraindicated', 'bad', 'at any gestation')),
  ]),
  'ub-cys': flow('Cystinuria — stepwise prevention', [
    r(b('Fluids: urine > 3 L/day', 'info', 'plus low sodium intake')),
    r(b('Alkalinise: pH ≥ 7.5', 'info', 'potassium citrate')),
    rl(['cystine > 3 mmol/d', 'or recurrence'], b('Add tiopronin', 'good', 'thiol: soluble disulphide'), b('Monitor', 'vi', 'proteinuria, cytopenias')),
    r(b('pH > 8.5 unhelpful', 'bad', 'calcium phosphate risk')),
  ]),
  'ub-puv': flow('Valve bladder after PUV ablation', [
    r(b('Poor compliance', 'bad', 'high storage pressure'), b('Nephrogenic polyuria', 'warn', 'bladder overfills')),
    r(b('Upper tracts fail to drain', 'warn', 'worst overnight')),
    r(b('Anticholinergic + CIC', 'good', 'low pressure, empty bladder'), b('Overnight drainage', 'good', 'stops nocturnal overfill')),
    r(b('Failure: augmentation', 'vi', '± Mitrofanoff, pre-transplant')),
  ]),
  'ub-anh': tl('Unilateral antenatal pelvic dilatation', [
    { when: '< 48 h', what: 'Scan may underestimate (oliguria)', tone: 'warn' },
    { when: '48 h–1 wk', what: 'First postnatal ultrasound', tone: 'good', hi: true },
    { when: '4–6 weeks', what: 'Repeat US; MAG3 if dilatation persists', tone: 'info' },
    { when: 'VCUG if', what: 'Ureter dilated, duplex, abnormal bladder', tone: 'vi' },
    { when: 'Early US if', what: 'Bilateral, solitary kidney, ? PUV', tone: 'bad' },
  ]),
  'ub-dup': tbl('Duplex kidney — Weigert–Meyer rule', ['', 'Upper moiety', 'Lower moiety'], [0.26, 0.37, 0.37], [
    ['Orifice', 'Inferomedial', 'Superolateral'],
    ['Typical problem', 'Obstruction', 'Reflux'],
    ['Associated', 'Ureterocele, ectopia', 'Short tunnel'],
    ['Septic + obstructed', 'Endoscopic puncture', '—'],
    ['After puncture', 'New VUR possible', 'VUR may persist'],
  ], { hiCol: 1, note: 'Ectopic ureteroceles need more secondary surgery' }),
  'ub-str': tbl('Bulbar stricture — choosing urethroplasty', ['Stricture', 'Preferred repair'], [0.45, 0.55], [
    ['Short traumatic (< 2–3 cm)', 'Excision + anastomosis'],
    ['Short idiopathic', 'Non-transecting EPA'],
    ['Longer bulbar (> 2–3 cm)', 'Buccal graft onlay'],
    ['Lichen sclerosus / penile', 'Graft or staged repair'],
    ['Failed urethrotomy', 'Urethroplasty, not redo'],
  ], { hi: 0, note: 'EPA success > 90% for short traumatic scars' }),
  'ub-hc': flow('Haemorrhagic radiation cystitis — ladder', [
    r(b('Clot evacuation + fulgurate', 'info', 'irrigate, transfuse')),
    r(b('1% alum irrigation', 'good', 'no anaesthesia; avoid in CKD')),
    r(b('Formalin 1–4%', 'warn', 'GA; cystogram for VUR first'), b('Hyperbaric oxygen', 'vi', 'chronic bleeds; 30–40 dives')),
    r(b('Internal iliac embolisation', 'warn', 'earlier if unfit for GA')),
    r(b('Diversion / cystectomy', 'bad', 'last resort')),
  ]),
  'ub-ppi': tbl('Post-prostatectomy incontinence', ['Scenario', 'Preferred option'], [0.5, 0.5], [
    ['Wait 6–12 months', 'Pelvic floor training'],
    ['Mild–moderate, no RT', 'Fixed male sling'],
    ['Severe leakage', 'Artificial sphincter'],
    ['Prior pelvic radiotherapy', 'Artificial sphincter'],
    ['Poor dexterity/cognition', 'Sling or containment'],
  ], { hi: 3, note: 'RT raises AUS erosion risk but still favours AUS' }),
  'ub-vvf': tbl('VVF — timing of repair', ['', 'Obstetric', 'Iatrogenic'], [0.26, 0.37, 0.37], [
    ['Mechanism', 'Pressure necrosis', 'Surgical injury'],
    ['Usual site', 'Midvagina, bladder neck', 'Vaginal vault'],
    ['Timing', 'Delay ~2–3 months', 'Early if tissue healthy'],
    ['Route', 'Mostly transvaginal', 'Vaginal or abdominal'],
    ['Flap', 'Martius (labial fat)', 'Omentum if abdominal'],
  ], { hiCol: 1, note: 'Catheter alone may close small early fistulae' }),
  'ub-azo': flow('Azoospermia — first fork', [
    r(b('Azoospermia × 2 samples', 'warn', 'volume, pH, FSH, testes')),
    rl(['normal FSH, low volume', 'high FSH, small testes'], b('Obstructive (CBAVD)', 'info', 'vas impalpable, acidic'), b('Non-obstructive', 'bad', 'testicular failure')),
    r(b('CFTR: both partners', 'good', 'counsel; PESA/TESA + ICSI'), b('Karyotype + Yq AZF', 'vi', 'then micro-TESE')),
  ]),
  'ub-tb': flow('Ureteric stricture during ATT', [
    r(b('Worsening hydronephrosis', 'warn', 'kidney still functioning')),
    r(b('JJ stent or nephrostomy', 'good', 'continue full ATT')),
    r(b('Re-image after 4–6 weeks', 'info', 'stricture may regress')),
    rl(['persists', 'non-functioning'], b('Reimplant / Boari flap', 'vi'), b('Nephrectomy', 'bad')),
  ]),
  'ub-aml': tiles('Angiomyolipoma in TSC', [
    t('> 3 cm', 'growing, asymptomatic: treat', 'warn'),
    t('Everolimus', 'first line (2021 consensus)', 'good'),
    t('EXIST-2', '~42% response, nephron-sparing', 'info'),
    t('Embolise', 'second line; first for bleed', 'vi'),
    t('Wunderlich', 'flank pain, mass, shock', 'bad'),
    t('≥ 5 mm', 'aneurysm: higher bleeding risk', 'warn'),
  ]),
};
