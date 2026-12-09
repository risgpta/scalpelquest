import { Bars, C, Flow, Svg, Table, Tiles, Timeline, Txt } from './kit';
import {
  AorticDissection,
  BreastAxilla,
  Bismuth,
  Breslow,
  ChestLandmarks,
  CordSyndromes,
  CriticalView,
  EdhSdh,
  FastViews,
  FlexorZones,
  Herniation,
  HirschsprungZones,
  InguinalLap,
  LegFlapThirds,
  NeckZones,
  RuleOfNines,
  TefGross,
  ThyroglossalTract,
} from './anatomy';

import type { Entry } from './specs';
import { DIAGRAMS_A } from './extraA';
import { DIAGRAMS_B } from './extraB';
import { DIAGRAMS_C } from './extraC';
import { DIAGRAMS_C2 } from './extraC2';
import { DIAGRAMS_PED_A } from './extraPedA';
import { DIAGRAMS_PED_B } from './extraPedB';
import { DIAGRAMS_PL_A } from './extraPlA';
import { DIAGRAMS_PL_B } from './extraPlB';
import { DIAGRAMS_URO_A } from './extraUroA';
import { DIAGRAMS_URO_B } from './extraUroB';
import { DIAGRAMS_GI_A } from './extraGiA';
import { DIAGRAMS_GI_B } from './extraGiB';

const reg: Record<string, Entry> = {
  ...DIAGRAMS_A,
  ...DIAGRAMS_B,
  ...DIAGRAMS_C,
  ...DIAGRAMS_C2,
  ...DIAGRAMS_PED_A,
  ...DIAGRAMS_PED_B,
  ...DIAGRAMS_PL_A,
  ...DIAGRAMS_PL_B,
  ...DIAGRAMS_URO_A,
  ...DIAGRAMS_URO_B,
  ...DIAGRAMS_GI_A,
  ...DIAGRAMS_GI_B,
  // ── anatomical schematics
  'tef-gross': { title: 'Gross classification of EA / TEF', render: () => <TefGross /> },
  'hirschsprung-zones': { title: 'Hirschsprung disease — zones of the colon', render: () => <HirschsprungZones /> },
  'edh-sdh': { title: 'EDH vs SDH on CT', render: () => <EdhSdh /> },
  'cord-syndromes': { title: 'Incomplete cord syndromes (cross-section)', render: () => <CordSyndromes /> },
  herniation: { title: "Uncal herniation & Kernohan's notch", render: () => <Herniation /> },
  'aortic-dissection': { title: 'Aortic dissection — Stanford & DeBakey', render: () => <AorticDissection /> },
  'leg-flap-thirds': { title: 'Leg reconstruction by thirds', render: () => <LegFlapThirds /> },
  'flexor-zones': { title: 'Flexor tendon zones (Verdan)', render: () => <FlexorZones /> },
  'breast-axilla': { title: 'Axillary levels & sentinel node', render: () => <BreastAxilla /> },
  bismuth: { title: 'Bismuth–Corlette classification', render: () => <Bismuth /> },
  'critical-view': { title: 'Critical View of Safety', render: () => <CriticalView /> },
  'inguinal-lap': { title: 'Laparoscopic groin anatomy (right)', render: () => <InguinalLap /> },
  'thyroglossal-tract': { title: 'Thyroglossal tract & Sistrunk', render: () => <ThyroglossalTract /> },
  'rule-of-nines': { title: 'Rule of nines + Parkland worked example', render: () => <RuleOfNines /> },
  'fast-views': { title: 'FAST windows', render: () => <FastViews /> },
  'chest-landmarks': { title: 'Needle decompression & safe triangle', render: () => <ChestLandmarks /> },
  'neck-zones': { title: 'Penetrating neck injury — zones', render: () => <NeckZones /> },
  breslow: { title: 'Breslow thickness → excision margin', render: () => <Breslow /> },

  // ── algorithms & pathways
  'hps-pathophys': {
    title: 'IHPS — pathophysiology to pyloromyotomy',
    render: () => (
      <Flow
        label="IHPS pathophysiology"
        rows={[
          { boxes: [{ t: 'Pyloric muscle hypertrophy', s: 'Gastric outlet obstruction', tone: 'info' }] },
          { boxes: [{ t: 'Vomiting of gastric HCl', s: 'Loss of H⁺, Cl⁻ and water', tone: 'warn' }] },
          { boxes: [{ t: 'Hypochloraemic metabolic alkalosis', tone: 'warn' }, { t: 'Dehydration → aldosterone ↑', tone: 'warn' }] },
          { boxes: [{ t: 'Kidney retains Na⁺ for K⁺ (hypokalaemia), later for H⁺ → paradoxical aciduria', tone: 'bad' }] },
          { boxes: [{ t: 'RESUSCITATE FIRST', s: 'Cl⁻ ≥ 100, HCO₃⁻ < 28–30, good urine output', tone: 'good' }] },
          { boxes: [{ t: 'Ramstedt pyloromyotomy', s: 'open or laparoscopic', tone: 'good' }] },
        ]}
      />
    ),
  },
  'meckel-rule-of-2s': {
    title: "Meckel's diverticulum — rule of 2s",
    render: () => (
      <Tiles
        label="Rule of 2s"
        tiles={[
          { big: '2%', small: 'of the population' },
          { big: '2 ft', small: 'from the ileocaecal valve' },
          { big: '2 in', small: 'long' },
          { big: '2 types', small: 'ectopic gastric > pancreatic', tone: 'bad' },
          { big: '< 2 y', small: 'typical age of bleeding', tone: 'warn' },
          { big: '2 : 1', small: 'male : female' },
        ]}
      />
    ),
  },
  'intussusception-algorithm': {
    title: 'Intussusception — management',
    render: () => (
      <Flow
        label="Intussusception algorithm"
        rows={[
          { boxes: [{ t: 'Suspected intussusception', s: 'colic, red-currant-jelly stool, sausage mass' }] },
          { boxes: [{ t: 'Ultrasound: target / pseudokidney sign', tone: 'info' }] },
          { boxes: [{ t: 'Stable, no peritonitis', tone: 'good' }, { t: 'Peritonitis, perforation or shock', tone: 'bad' }] },
          {
            boxes: [
              { t: 'Air (≤ 120 mmHg) or hydrostatic enema', tone: 'good' },
              { t: 'Laparotomy', s: 'manual reduction / resection', tone: 'bad' },
            ],
          },
          {
            boxes: [
              { t: 'Success 80–90%', s: 'recurrence ~10%', tone: 'good' },
              { t: 'Resect if gangrenous or lead point', tone: 'bad' },
            ],
          },
        ]}
      />
    ),
  },
  'sah-timeline': {
    title: 'aSAH — complications over time',
    render: () => (
      <Timeline
        label="Aneurysmal SAH complication timeline"
        items={[
          { when: 'Day 0–1', what: 'Rebleed risk highest → secure aneurysm early (coil / clip)', tone: 'bad' },
          { when: 'Day 0–3', what: 'Acute hydrocephalus → external ventricular drain', tone: 'warn' },
          { when: 'Day 3–14', what: 'Vasospasm / delayed cerebral ischaemia — peak day 7–10 (this case)', tone: 'bad', hi: true },
          { when: 'Day 3–14', what: 'Hyponatraemia (cerebral salt wasting) — never fluid-restrict', tone: 'warn' },
          { when: 'Day 0–21', what: 'Oral nimodipine 60 mg every 4 h', tone: 'good' },
        ]}
      />
    ),
  },
  'nph-triad': {
    title: 'Normal pressure hydrocephalus — work-up',
    render: () => (
      <Flow
        label="NPH work-up"
        rows={[
          { boxes: [{ t: 'Gait apraxia', tone: 'info' }, { t: 'Urinary incontinence', tone: 'info' }, { t: 'Dementia', tone: 'info' }] },
          { boxes: [{ t: 'MRI: ventriculomegaly (Evans > 0.3) ± DESH' }] },
          { boxes: [{ t: 'CSF tap test (30–50 mL) or extended lumbar drainage', s: 'best predictor of shunt response', tone: 'good' }] },
          { boxes: [{ t: 'Improves → VP / LP shunt', tone: 'good' }, { t: 'No change → rethink diagnosis', tone: 'warn' }], labels: ['yes', 'no'] },
          { boxes: [{ t: 'Gait > continence > cognition', s: 'order of improvement', tone: 'warn' }], edges: [[0, 0]] },
        ]}
      />
    ),
  },
  'tof-heart': {
    title: 'Tetralogy of Fallot & tet spell',
    render: () => (
      <Tiles
        cols={2}
        label="Tetralogy of Fallot"
        tiles={[
          { big: 'VSD', small: 'large, unrestrictive' },
          { big: 'Overriding aorta', small: 'receives RV + LV blood' },
          { big: 'RVOT obstruction', small: 'infundibular — decides cyanosis', tone: 'warn' },
          { big: 'RVH', small: 'boot-shaped heart on CXR' },
          { big: 'Spell Rx', small: 'knee-chest, O₂, morphine, fluids, phenylephrine, β-blocker', tone: 'good' },
          { big: 'AVOID', small: 'isoprenaline / inotropes — worsen infundibular spasm', tone: 'bad' },
        ]}
      />
    ),
  },
  'cabg-conduits': {
    title: 'CABG conduits — long-term patency',
    render: () => (
      <Bars
        label="CABG conduit patency"
        title="Approximate 10-year graft patency"
        items={[
          { label: 'LIMA → LAD', value: 93, display: '90–95%', tone: 'good' },
          { label: 'Radial artery', value: 82, display: '~80–85%', tone: 'info' },
          { label: 'Gastroepiploic', value: 70, display: 'variable', tone: 'warn' },
          { label: 'Saphenous vein', value: 55, display: '50–60%', tone: 'bad' },
        ]}
      />
    ),
  },
  'rutherford-ali': {
    title: 'Rutherford classification — acute limb ischaemia',
    render: () => (
      <Table
        label="Rutherford ALI classification"
        spec={{
          cols: ['Category', 'Sensory loss', 'Weakness', 'Doppler A / V', 'Action'],
          widths: [0.2, 0.2, 0.17, 0.18, 0.25],
          rows: [
            ['I Viable', 'None', 'None', '+ / +', 'Urgent imaging'],
            ['IIa Marginal', 'Toes only', 'None', '− / +', 'Prompt revasc (lysis OK)'],
            ['IIb Immediate', 'Beyond toes, rest pain', 'Mild–mod', '− / +', 'Immediate revasc / embolectomy'],
            ['III Irreversible', 'Profound', 'Paralysis, rigor', '− / −', 'Amputation'],
          ],
          hi: 2,
        }}
      />
    ),
  },
  'aaa-thresholds': {
    title: 'AAA — when to repair',
    render: () => (
      <Flow
        label="AAA repair thresholds"
        rows={[
          { boxes: [{ t: 'Asymptomatic infrarenal AAA on surveillance' }] },
          { boxes: [{ t: 'Any trigger?', s: '≥ 5.5 cm ♂ / ≥ 5.0 cm ♀ · growth > 1 cm/yr · symptoms', tone: 'warn' }] },
          {
            boxes: [
              { t: 'Elective repair', s: 'EVAR or open, if fit', tone: 'good' },
              { t: 'Surveillance', s: 'stop smoking, statin, BP control', tone: 'info' },
            ],
            labels: ['yes', 'no'],
          },
          { boxes: [{ t: 'This case: 3.6 → 4.8 cm in 1 yr = 1.2 cm/yr → REPAIR', tone: 'good' }], edges: [[0, 0]] },
        ]}
      />
    ),
  },
  'cleft-timeline': {
    title: 'Cleft lip & palate — treatment timeline',
    render: () => (
      <Timeline
        label="Cleft care timeline"
        items={[
          { when: 'Birth', what: 'Feeding support, team assessment, hearing check', tone: 'info' },
          { when: '~3 months', what: 'Cleft lip repair (rule of 10s) — Millard', tone: 'info' },
          { when: '9–18 months', what: 'Palatoplasty — before speech develops', tone: 'good', hi: true },
          { when: '3–5 years', what: 'Speech assessment; VPI surgery if needed', tone: 'warn' },
          { when: '8–11 years', what: 'Alveolar bone grafting (before canine eruption)', tone: 'vi' },
          { when: 'Maturity', what: 'Orthognathic surgery, rhinoplasty', tone: 'n' },
        ]}
      />
    ),
  },
  'graft-take': {
    title: 'Skin graft take — phases & threats',
    render: () => (
      <Timeline
        label="Skin graft take"
        items={[
          { when: '0–48 h', what: 'Plasmatic imbibition — graft absorbs plasma from the bed', tone: 'info' },
          { when: '48–72 h', what: 'Inosculation — graft and bed capillaries link up', tone: 'info' },
          { when: 'Day 4–7', what: 'Revascularisation / neovascularisation', tone: 'good' },
          { when: 'Threats', what: 'Haematoma / seroma (commonest) > shear > infection', tone: 'bad', hi: true },
        ]}
      />
    ),
  },
  'flap-monitoring': {
    title: 'Free flap monitoring',
    render: () => (
      <Table
        label="Arterial vs venous flap compromise"
        spec={{
          cols: ['Sign', 'Arterial insufficiency', 'Venous congestion'],
          widths: [0.26, 0.37, 0.37],
          rows: [
            ['Colour', 'Pale / white', 'Purple-blue'],
            ['Turgor', 'Flat, wrinkled', 'Swollen, tense'],
            ['Cap refill', 'Slow (> 3 s) / absent', 'Brisk (< 1 s)'],
            ['Pinprick', 'Scant / no bleeding', 'Brisk dark blood'],
            ['Action', 'Re-explore now', 'Re-explore now; leeches = adjunct only'],
          ],
          hiCol: 2,
        }}
      />
    ),
  },
  'renal-trauma-grades': {
    title: 'AAST renal injury grades (2018)',
    render: () => (
      <Table
        label="AAST renal injury scale"
        spec={{
          cols: ['Grade', 'Findings', 'Usual management'],
          widths: [0.13, 0.55, 0.32],
          rows: [
            ['I', 'Contusion or subcapsular haematoma, no laceration', 'Conservative'],
            ['II', 'Laceration ≤ 1 cm, no extravasation; haematoma within Gerota', 'Conservative'],
            ['III', 'Laceration > 1 cm, no collecting-system injury; contained vascular injury', 'Conservative ± embolisation'],
            ['IV', 'Collecting-system injury with urinary extravasation; segmental vessel injury; bleeding beyond Gerota', 'Conservative if stable ± stent / embolisation'],
            ['V', 'Shattered kidney; hilar avulsion; devascularised with active bleeding', 'Explore / nephrectomy if unstable'],
          ],
          hi: 3,
        }}
      />
    ),
  },
  'torsion-timeline': {
    title: 'Testicular torsion — salvage vs time',
    render: () => (
      <Bars
        label="Testicular salvage over time"
        title="Approximate testicular salvage by duration"
        items={[
          { label: '< 6 h', value: 95, display: '90–100%', tone: 'good' },
          { label: '~12 h', value: 50, display: '~50%', tone: 'warn' },
          { label: '> 24 h', value: 8, display: '< 10%', tone: 'bad' },
        ]}
      />
    ),
  },
  'rcc-staging': {
    title: 'RCC T staging (AJCC 8th)',
    render: () => (
      <Table
        label="Renal cell carcinoma T stage"
        spec={{
          cols: ['T', 'Definition'],
          widths: [0.15, 0.85],
          rows: [
            ['T1', '≤ 7 cm, limited to kidney (T1a ≤ 4 cm, T1b 4–7 cm)'],
            ['T2', '> 7 cm, limited to kidney (T2a 7–10 cm, T2b > 10 cm)'],
            ['T3a', 'Renal vein / segmental branches, perirenal or sinus fat, pelvicalyceal system'],
            ['T3b', 'IVC thrombus BELOW the diaphragm'],
            ['T3c', 'IVC above the diaphragm, or invading the IVC wall'],
            ['T4', "Beyond Gerota's fascia, incl. contiguous ipsilateral adrenal"],
          ],
          hi: 3,
        }}
      />
    ),
  },
  'urethra-injury': {
    title: 'Urethral injury — posterior vs anterior',
    render: () => (
      <Table
        label="Posterior versus anterior urethral injury"
        spec={{
          cols: ['', 'Posterior', 'Anterior'],
          widths: [0.24, 0.38, 0.38],
          rows: [
            ['Segment', 'Membranous / prostatic', 'Bulbar / penile'],
            ['Cause', 'Pelvic fracture', 'Straddle injury, instrumentation'],
            ['Signs', 'Blood at meatus, retention, high-riding prostate', 'Blood at meatus, butterfly perineal haematoma'],
            ['First test', 'Retrograde urethrogram', 'Retrograde urethrogram'],
            ['Acute', 'Suprapubic cystostomy', 'SPC (or catheter if partial)'],
            ['Definitive', 'Anastomotic urethroplasty ≥ 3 months', 'Urethroplasty as needed'],
          ],
          hi: 3,
          hiCol: 1,
        }}
      />
    ),
  },
  'stone-algorithm': {
    title: 'Obstructing ureteric stone',
    render: () => (
      <Flow
        label="Obstructing stone algorithm"
        rows={[
          { boxes: [{ t: 'Ureteric stone with obstruction' }] },
          { boxes: [{ t: 'Signs of infection?', s: 'fever, rigors, ↑WBC, hypotension', tone: 'warn' }] },
          {
            boxes: [
              { t: 'Antibiotics + URGENT decompression', s: 'DJ stent or nephrostomy', tone: 'bad' },
              { t: 'Analgesia (NSAID) ± MET', s: 'distal stone ≤ 10 mm', tone: 'good' },
            ],
            labels: ['yes', 'no'],
          },
          {
            boxes: [
              { t: 'Definitive URS / SWL after sepsis settles', tone: 'good' },
              { t: 'Intervene if pain uncontrolled, no passage, or AKI', tone: 'info' },
            ],
          },
        ]}
      />
    ),
  },
  'men-syndromes': {
    title: 'MEN syndromes at a glance',
    render: () => (
      <Table
        label="MEN syndromes"
        spec={{
          cols: ['', 'MEN1', 'MEN2A', 'MEN2B'],
          widths: [0.22, 0.26, 0.26, 0.26],
          rows: [
            ['Gene', 'MEN1 (menin)', 'RET (e.g., 634)', 'RET M918T'],
            ['Parathyroid', '~95%', '20–30%', 'Rare'],
            ['Pancreas / pituitary', 'Gastrinoma, insulinoma, prolactinoma', '—', '—'],
            ['MTC', '—', '> 90%', '~100%, early'],
            ['Phaeo', '—', '~50%', '~50%'],
            ['Other', 'Adrenal, carcinoid', 'Lichen amyloidosis, Hirschsprung', 'Mucosal neuromas, marfanoid'],
          ],
          hi: 4,
          note: 'Always exclude phaeochromocytoma before thyroidectomy for MTC',
        }}
      />
    ),
  },
  'rectal-mgmt': {
    title: 'Rectal cancer — MRI-guided pathway',
    render: () => (
      <Flow
        label="Rectal cancer management"
        rows={[
          { boxes: [{ t: 'Rectal adenocarcinoma', s: 'MRI pelvis + CT thorax/abdomen', tone: 'info' }] },
          {
            boxes: [
              { t: 'Early', s: 'T1–2 N0, CRM clear', tone: 'good' },
              { t: 'Locally advanced', s: 'T3–4 / N+ / CRM ≤ 1 mm', tone: 'bad' },
            ],
          },
          {
            boxes: [
              { t: 'TME (LAR / APR)', s: 'selected T1 → local excision', tone: 'good' },
              { t: 'Long-course CRT or TNT', tone: 'warn' },
            ],
          },
          {
            boxes: [
              { t: 'Adjuvant chemo if high-risk pathology' },
              { t: 'Restage → TME, or watch & wait if cCR', tone: 'good' },
            ],
          },
        ]}
      />
    ),
  },
  'gist-risk': {
    title: 'Gastric GIST — risk of progression',
    render: () => (
      <Table
        label="Gastric GIST risk (Miettinen / AFIP)"
        spec={{
          cols: ['Size', 'Mitoses ≤ 5 / 50 HPF', 'Mitoses > 5 / 50 HPF'],
          widths: [0.26, 0.37, 0.37],
          rows: [
            ['≤ 2 cm', 'None (0%)', 'Insufficient data'],
            ['> 2–5 cm', 'Very low (1.9%)', 'Moderate (16%)'],
            ['> 5–10 cm', 'Low (3.6%)', 'HIGH (55%)'],
            ['> 10 cm', 'Moderate (10%)', 'HIGH (86%)'],
          ],
          hi: 2,
          note: 'High risk → adjuvant imatinib for 3 years (SSG XVIII)',
        }}
      />
    ),
  },
  'stepup-approach': {
    title: 'Infected necrosis — step-up approach',
    render: () => (
      <Flow
        label="Step-up approach for infected pancreatic necrosis"
        rows={[
          { boxes: [{ t: 'Necrotising pancreatitis' }] },
          { boxes: [{ t: 'Suspected infected necrosis', s: 'gas in collection, sepsis', tone: 'warn' }] },
          { boxes: [{ t: 'Antibiotics; DELAY ~4 weeks until walled off (WON)', tone: 'info' }] },
          { boxes: [{ t: 'Step 1: percutaneous or endoscopic drainage', tone: 'good' }] },
          {
            boxes: [
              { t: '~35% need nothing more', tone: 'good' },
              { t: 'Step 2: minimally invasive necrosectomy', s: 'VARD / endoscopic', tone: 'warn' },
            ],
            labels: ['improves', 'no improvement'],
          },
        ]}
      />
    ),
  },
  'achalasia-types': {
    title: 'Achalasia — Chicago classification v4.0',
    render: () => (
      <Table
        label="Achalasia subtypes"
        spec={{
          cols: ['Type', 'Manometry', 'Preferred therapy'],
          widths: [0.16, 0.5, 0.34],
          rows: [
            ['I', '↑IRP, 100% failed peristalsis, no pressurisation', 'Heller + Dor / POEM / PD'],
            ['II', '↑IRP, panoesophageal pressurisation ≥ 20%', 'Any — best prognosis'],
            ['III', '↑IRP, premature (spastic) contractions ≥ 20%', 'POEM (long myotomy)'],
            ['EGJOO', '↑IRP, peristalsis preserved', 'Confirm; treat if symptomatic'],
          ],
          hi: 2,
        }}
      />
    ),
  },
  bclc: {
    title: 'HCC — BCLC-guided treatment',
    render: () => (
      <Flow
        label="BCLC staging"
        rows={[
          { boxes: [{ t: 'HCC — stage by BCLC' }] },
          {
            boxes: [
              { t: 'Very early / Early (0–A)', s: '1 or ≤ 3 nodules ≤ 3 cm, PS 0', tone: 'good' },
              { t: 'Intermediate (B)', s: 'multinodular, PS 0', tone: 'warn' },
              { t: 'Advanced (C)', s: 'vascular invasion / spread, PS 1–2', tone: 'bad' },
            ],
          },
          {
            boxes: [
              { t: 'Resection · Transplant · Ablation', tone: 'good' },
              { t: 'TACE', s: 'or downstage → transplant', tone: 'warn' },
              { t: 'Atezolizumab + bevacizumab', tone: 'bad' },
            ],
          },
          {
            boxes: [{ t: 'Milan: 1 ≤ 5 cm or ≤ 3 each ≤ 3 cm → TRANSPLANT', s: 'treats tumour + cirrhosis', tone: 'good' }],
            edges: [[0, 0]],
          },
        ]}
      />
    ),
  },
  'thyroid-hematoma': {
    title: 'Post-thyroidectomy haematoma — SCOOP',
    render: () => (
      <Flow
        label="SCOOP algorithm"
        rows={[
          { boxes: [{ t: 'Neck swelling + stridor / falling SpO₂', tone: 'bad' }] },
          { boxes: [{ t: 'Call for help · 100% O₂ · sit up', tone: 'warn' }] },
          { boxes: [{ t: 'S — Skin exposure', tone: 'good' }, { t: 'C — Cut sutures', tone: 'good' }], edges: [[0, 0]] },
          { boxes: [{ t: 'O — Open skin', tone: 'good' }, { t: 'O — Open muscles', tone: 'good' }], edges: [[1, 0]] },
          { boxes: [{ t: 'P — Pack wound → theatre for haemostasis', s: 'intubate once decompressed if needed', tone: 'info' }], edges: [[1, 0]] },
        ]}
      />
    ),
  },
  'gallstone-ileus': {
    title: "Gallstone ileus — Rigler's triad",
    render: () => (
      <Flow
        label="Gallstone ileus"
        rows={[
          { boxes: [{ t: 'Cholecystoduodenal fistula', s: 'stone erodes into duodenum', tone: 'info' }] },
          { boxes: [{ t: 'Impaction at terminal ileum', s: 'narrowest segment', tone: 'warn' }] },
          {
            boxes: [
              { t: 'Pneumobilia', tone: 'bad' },
              { t: 'Small bowel obstruction', tone: 'bad' },
              { t: 'Ectopic gallstone', tone: 'bad' },
            ],
            edges: [[0, 1]],
          },
          {
            boxes: [
              { t: 'Frail / most: enterolithotomy alone', s: 'search for other stones', tone: 'good' },
              { t: 'Fit, low-risk: one-stage', s: '+ cholecystectomy, fistula repair' },
            ],
            edges: [
              [1, 0],
              [1, 1],
            ],
          },
        ]}
      />
    ),
  },
  'nsti-algorithm': {
    title: 'Necrotising soft-tissue infection',
    render: () => (
      <Flow
        label="NSTI algorithm"
        rows={[
          { boxes: [{ t: 'Pain out of proportion, crepitus, rapid spread, toxicity', tone: 'warn' }] },
          { boxes: [{ t: 'Clinical suspicion = NSTI', s: 'LRINEC supports, never excludes; imaging must not delay', tone: 'bad' }] },
          {
            boxes: [
              { t: 'Resuscitate + broad-spectrum antibiotics', s: 'incl. clindamycin', tone: 'info' },
              { t: 'EMERGENCY radical debridement', tone: 'good' },
            ],
          },
          { boxes: [{ t: 'Relook at 24–48 h; repeat as needed', tone: 'warn' }] },
          { boxes: [{ t: 'Reconstruction later: NPWT, grafts, flaps' }] },
        ]}
      />
    ),
  },
  'pelvic-hemorrhage': {
    title: 'Haemodynamically unstable pelvic fracture',
    render: () => (
      <Flow
        label="Pelvic haemorrhage algorithm"
        rows={[
          { boxes: [{ t: 'Unstable patient + pelvic fracture', tone: 'bad' }] },
          { boxes: [{ t: 'Binder at greater trochanters · 1:1:1 · TXA', tone: 'info' }] },
          { boxes: [{ t: 'FAST positive', tone: 'warn' }, { t: 'FAST negative', tone: 'good' }] },
          {
            boxes: [
              { t: 'Laparotomy', s: '± preperitoneal packing', tone: 'warn' },
              { t: 'Angioembolisation and/or preperitoneal packing + ex-fix', s: '± REBOA bridge', tone: 'good' },
            ],
          },
          { boxes: [{ t: 'ICU → definitive fixation when physiology restored' }] },
        ]}
      />
    ),
  },
};

function Fallback({ title }: { title: string }) {
  return (
    <Svg h={120} label="Key concept">
      <rect x={4} y={4} width={332} height={112} rx={14} fill={C.em} fillOpacity={0.08} stroke={C.em} strokeDasharray="4 3" />
      <circle cx={50} cy={60} r={24} fill={C.em} fillOpacity={0.2} stroke={C.em} />
      <path d="M38,72 L58,52 L62,48 L61,55 L44,74 Z" fill={C.em} />
      <Txt x={90} y={52} text={['KEY CONCEPT']} size={9} weight={800} anchor="start" muted />
      <Txt x={90} y={70} text={title} max={36} size={12} weight={700} anchor="start" lh={15} />
    </Svg>
  );
}

export function hasDiagram(type: string) {
  return type in reg;
}

export function DiagramView({ type, fallbackTitle }: { type: string; fallbackTitle?: string }) {
  const entry = reg[type];
  return (
    <figure className="rounded-2xl border border-line bg-surface p-3">
      <figcaption className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
        {entry ? entry.title : 'Visual summary'}
      </figcaption>
      {entry ? entry.render() : <Fallback title={fallbackTitle ?? type} />}
    </figure>
  );
}

export const DIAGRAM_TYPES = Object.keys(reg);
