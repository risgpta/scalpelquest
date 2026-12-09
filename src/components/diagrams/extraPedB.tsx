import { b, flow, r, rl, t, tbl, tiles, tl } from './specs';
import type { Entry } from './specs';

export const DIAGRAMS_PED_B: Record<string, Entry> = {
  'pb-rms': tbl('Rhabdomyosarcoma — biology & sites', ['', 'Embryonal', 'Alveolar'], [0.26, 0.37, 0.37], [
    ['Age', 'Young children', 'Adolescents'],
    ['Typical sites', 'H&N, GU (botryoid)', 'Extremity, trunk'],
    ['Genetics', 'Fusion-negative', 'PAX3/7-FOXO1 fusion'],
    ['Prognosis', 'Favourable', 'Poor'],
    ['Vaginal tumour', 'Chemo first, delayed LC', '—'],
  ], { hiCol: 1, note: 'Group: I complete · II micro/nodes · III gross · IV mets' }),

  'pb-ovary': flow('Paediatric ovarian torsion', [
    r(b('Pain + enlarged ovary on US', 'warn', 'whirlpool sign; flow may persist')),
    r(b('Urgent laparoscopy', 'info')),
    r(b('Detorse — conserve ovary', 'good', 'even if blue-black'), b('Oophorectomy', 'bad', 'only if necrotic or malignant')),
    r(b('US at 6–12 weeks', 'info', '> 90% show follicles'), b('Oophoropexy debated', 'vi', 'solitary / recurrent / normal')),
  ]),

  'pb-testis': tbl('Prepubertal testis mass', ['', 'Teratoma', 'Yolk sac tumour'], [0.26, 0.37, 0.37], [
    ['Behaviour', 'Benign before puberty', 'Malignant'],
    ['US', 'Cystic, calcified, rim', 'Solid, homogeneous'],
    ['AFP', 'Normal for age', 'Raised for age'],
    ['Surgery', 'Inguinal enucleation', 'Radical inguinal orch.'],
    ['Infant AFP', '~74 at 4 mo · ~12 at 6 mo', 'adult < 10 by ~1 yr'],
  ], { hiCol: 1, note: 'Always inguinal approach with early cord control' }),

  'pb-nifundo': flow('Post-fundoplication dumping', [
    r(b('Nissen + gastrostomy, bolus', 'info')),
    r(b('Early 15–30 min', 'warn', 'sweating, ↑HR, ↑glucose'), b('Late 1.5–3 h', 'bad', 'reactive hypoglycaemia')),
    r(b('1st: slow / continuous feeds', 'good', 'complex carbs, fibre, cornstarch')),
    r(b('2nd: acarbose', 'info'), b('Refractory: octreotide', 'vi')),
  ]),

  'pb-exstrophy': tiles('Exstrophy — osteotomy indications', [
    t('> 72 h old', 'pelvis no longer malleable', 'warn'),
    t('Diastasis', 'wider than about 4 cm', 'warn'),
    t('Redo closure', 'after failed closure', 'bad'),
    t('Rigid pelvis', 'poor manual approximation', 'warn'),
    t('BNR ~4–5 yr', 'when capacity ≥ ~85 mL', 'info'),
    t('Failed closure', 'worst continence predictor', 'bad'),
  ]),

  'pb-cloaca': flow('Cloaca — common channel decides', [
    r(b('Newborn: divided colostomy', 'info', '+ drain hydrocolpos')),
    rl(['CC < 3 cm', 'CC > 3 cm'], b('Posterior sagittal only', 'good', 'total urogenital mobilisation'), b('Laparotomy + PSARVUP', 'warn')),
    r(b('CIC need ~20%', 'good'), b('Urethra > 1.5 cm: TUM', 'warn', '< 1.5 cm: separate vagina')),
  ]),

  'pb-haec': flow('Recurrent HAEC after pull-through', [
    r(b('Acute: washouts + IV abx', 'info', 'include metronidazole')),
    r(b('Contrast enema / EUA', 'warn', 'stricture, spur, twist?'), b('Repeat rectal biopsy', 'warn', 'aganglionosis / TZ?')),
    r(b('Mechanical / TZ', 'bad', 'redo pull-through'), b('Normal → IAS achalasia', 'good', 'botulinum toxin')),
    r(b('Refractory: diversion', 'vi')),
  ]),

  'pb-sbs': tiles('SBS & IFALD essentials', [
    t('Lipid', 'fish oil / soy ≤ 1 g/kg/d', 'good'),
    t('Cycle PN', 'and avoid line sepsis', 'good'),
    t('Feed enterally', 'drives adaptation', 'good'),
    t('STEP/Bianchi', 'needs bowel dilated > 3–4 cm', 'info'),
    t('ICV + colon', 'favour enteral autonomy', 'info'),
    t('Transplant', 'failed rehab / liver failure', 'bad'),
  ]),

  'pb-bwt': tl('Bilateral Wilms (AREN0534)', [
    { when: 'Dx', what: 'Imaging only — no upfront biopsy', tone: 'info' },
    { when: 'Wk 0–6', what: 'Vincristine + dactinomycin + doxorubicin', tone: 'good' },
    { when: 'Wk 6', what: 'Reassess; biopsy if poor response', tone: 'warn' },
    { when: '≤ Wk 12', what: 'Bilateral nephron-sparing surgery', tone: 'good', hi: true },
    { when: 'Result', what: '4-yr EFS ~82%, OS ~95%', tone: 'vi' },
  ]),

  'pb-ret': tbl('ATA 2015 RET risk tiers', ['Tier', 'Codons', 'Thyroidectomy'], [0.2, 0.32, 0.48], [
    ['HST', 'M918T (MEN2B)', 'Within 1st year'],
    ['H', 'C634, A883F', 'At or before age 5'],
    ['MOD', 'Others', 'When calcitonin rises'],
    ['CND', 'Calcitonin > 40', 'or nodes on US'],
    ['Phaeo screen', 'HST/H: 11 y', 'MOD: from 16 y'],
  ], { hi: 1 }),

  'pb-empyema': flow('Paediatric empyema', [
    r(b('Pneumonia + effusion', 'info', 'ultrasound: septations?')),
    r(b('Small-bore drain + urokinase', 'good', '40,000 U 12-hrly × 6 doses')),
    rl(['improves', 'sepsis ~7 days'], b('Remove drain', 'good'), b('VATS / minithoracotomy', 'warn')),
    r(b('Sonnappa 2006: same LOS', 'vi', 'urokinase cheaper than VATS')),
  ]),

  'pb-branchial': tbl('Branchial tracts — course', ['Arch', 'Course', 'Internal opening'], [0.14, 0.52, 0.34], [
    ['1st', 'Near facial nerve, parotid', 'EAC'],
    ['2nd', 'ICA/ECA fork, over XII & IX', 'Tonsillar fossa'],
    ['3rd', 'Behind ICA, deep IX, over XII', 'Pyriform (above SLN)'],
    ['4th', 'Below SLN, loops artery', 'Pyriform apex'],
  ], { hi: 1, note: 'Step-ladder incisions for complete excision' }),

  'pb-npt': flow('Non-palpable testis — laparoscopy', [
    r(b('Laparoscopy', 'info')),
    r(b('Vessels + vas enter ring', 'warn', 'explore groin / scrotum'), b('Intra-abdominal testis', 'good', 'orchidopexy ± F–S'), b('Blind-ending VESSELS', 'bad', 'stop: vanished')),
    r(b('Blind vas only, no vessels', 'warn', 'search up to lower renal pole')),
    r(b('Staged Fowler–Stephens', 'vi', 'clip, then mobilise ~6 mo')),
  ]),

  'pb-hs': tiles('Splenectomy in spherocytosis', [
    t('Age > 6 yr', 'avoid before 3 years', 'good'),
    t('Severe HS', 'transfusions, poor growth', 'warn'),
    t('Vaccines', '≥ 2 weeks preoperatively', 'good'),
    t('Gallstones', 'cholecystectomy if symptoms', 'info'),
    t('Accessory', 'no HJ bodies = residual spleen', 'warn'),
    t('HDRBC scan', 'localises splenic remnant', 'vi'),
  ]),

  'pb-burns': tiles('15 kg, 25% TBSA, arrives at 2 h', [
    t('1500 mL', 'Parkland 4 × 15 × 25 /24 h', 'info'),
    t('750 mL', 'due by 8 h from BURN', 'warn'),
    t('125 mL/h', 'over remaining 6 h', 'warn'),
    t('+ 50 mL/h', 'dextrose maintenance 4-2-1', 'good'),
    t('≈ 175 mL/h', 'total infusion rate', 'good'),
    t('UO 15 mL/h', 'target 1 mL/kg/h', 'vi'),
  ]),
};
