import { b, flow, r, rl, t, tbl, tiles, tl } from './specs';
import type { Entry } from './specs';

/** Diagrams for Pediatric Surgery pack A (ped-17 … ped-31). */
export const DIAGRAMS_PED_A: Record<string, Entry> = {
  'pa-nec': flow('Perforated NEC in an infant ≤ 1000 g', [
    r(b('Bell IIIB: free air', 'bad', 'perforation = surgical NEC')),
    rl(['pre-op dx NEC', 'pre-op dx SIP'], b('Pneumatosis / PV gas', 'warn', 'NEC suspected'), b('Isolated perforation', 'info', 'day < 10, no pneumatosis')),
    r(b('Laparotomy favoured', 'good', 'NET 2021: Bayesian ~97%'), b('Drain or laparotomy', 'info', 'no clear difference')),
    r(b('Drain = bridge if unstable', 'vi', 'may become definitive')),
  ]),
  'pa-duod': flow('Duodenal obstruction — operative choice', [
    r(b('Double bubble ± distal gas', 'warn', 'exclude malrotation')),
    r(b('Echo (≈30% CHD)', 'info', 'AVSD in trisomy 21'), b('Windsock web', 'vi', 'base proximal to transition')),
    r(b('Web: duodenotomy + excise', 'good', 'spare medial part (ampulla)'), b('Atresia/annulus: bypass', 'good', 'Kimura DD; never divide')),
    r(b('Check distal patency', 'info', 'exclude 2nd web / atresia')),
  ]),
  'pa-jia': tbl('Jejunoileal atresia — Grosfeld types', ['Type', 'Lesion', 'Key point'], [0.14, 0.43, 0.43], [
    ['I', 'Mucosal web', 'Length normal'],
    ['II', 'Fibrous cord', 'Mesentery intact'],
    ['IIIa', 'Gap + V-shaped mesentery', 'Some length lost'],
    ['IIIb', 'Apple-peel, retrograde ICA', 'Short bowel; taper bulb'],
    ['IV', 'Multiple atresias', 'Saline-test distal bowel'],
  ], { hi: 3, note: 'Dilated bulb: resect or taper — keep length' }),
  'pa-mi': flow('Meconium ileus — simple vs complicated', [
    r(b('Neonatal distal obstruction', 'warn', 'soap bubble, microcolon')),
    rl(['simple', 'complicated'], b('No perforation signs', 'info'), b('Calcified mass, peritonitis', 'bad', 'pseudocyst, volvulus, atresia')),
    r(b('Gastrografin enema', 'good', 'IV fluids; success ~50–60%'), b('Laparotomy', 'good', 'resection ± stoma')),
    r(b('Failed enema → surgery', 'warn', 'enterotomy + irrigation'), b('Bishop-Koop / Santulli', 'vi', 'distal vs proximal chimney')),
  ]),
  'pa-omph': tiles('Giant omphalocele', [
    t('> 5 cm', 'defect with liver in sac', 'warn'),
    t('BWS', 'macroglossia, hypoglycaemia', 'vi'),
    t('Cardiac', '20–40% have CHD', 'warn'),
    t('Chromosomal', 'T13/18/21, small defects', 'info'),
    t('Paint & wait', 'escharotic, epithelialise sac', 'good'),
    t('Delayed repair', 'ventral hernia at 1–3 years', 'good'),
  ]),
  'pa-cpam': flow('Fetal CPAM with high CVR', [
    r(b('CVR > 1.6', 'bad', '≈75–80% hydrops risk')),
    rl(['microcystic', 'dominant cyst'], b('Solid / microcystic', 'warn'), b('Macrocystic', 'warn')),
    r(b('Maternal betamethasone', 'good', '12.5 mg IM × 2, 24 h apart'), b('Thoracoamniotic shunt', 'good', 'drains the dominant cyst')),
    r(b('Refractory, < 32 wk', 'bad', 'open fetal resection'), b('Near term, large mass', 'info', 'EXIT-to-resection')),
  ]),
  'pa-bps': tbl('Pulmonary sequestration', ['', 'Intralobar', 'Extralobar'], [0.26, 0.37, 0.37], [
    ['Pleura', 'Within visceral pleura', 'Own pleural covering'],
    ['Venous drainage', 'Pulmonary veins', 'Azygos / hemiazygos / IVC'],
    ['Artery', 'Systemic (aorta, coeliac)', 'Systemic'],
    ['Presentation', 'Recurrent infection', 'Neonatal, with CDH'],
    ['Surgical pitfall', 'Artery retracts below dia.', 'Secure artery first'],
  ], { hiCol: 1, note: 'Control the systemic artery early in the IPL' }),
  'pa-hb': flow('Hepatoblastoma — resect or transplant?', [
    r(b('Biopsy + PRETEXT staging', 'info', 'AFP; < 100 ng/mL = high risk')),
    r(b('Neoadjuvant cisplatin', 'good', 'refer early to transplant unit')),
    rl(['resectable', 'POST-TEXT IV'], b('POST-TEXT I–III', 'info'), b('Unresectable, liver-only', 'warn')),
    r(b('Complete resection', 'good'), b('Primary liver transplant', 'good', 'cleared lung mets allowed')),
  ]),
  'pa-sct': tl('Sacrococcygeal teratoma — follow-up', [
    { when: 'Surgery', what: 'En bloc excision WITH coccygectomy', tone: 'good', hi: true },
    { when: 'Coccyx left', what: 'Recurrence up to 30–40%', tone: 'bad' },
    { when: 'Neonate', what: 'AFP physiologically very high', tone: 'info' },
    { when: '8–12 mo', what: 'AFP near adult levels (< ~20)', tone: 'info' },
    { when: '3-monthly', what: 'AFP + DRE for 3 years', tone: 'vi' },
    { when: 'AFP rising', what: 'Suspect malignant yolk sac recurrence', tone: 'bad' },
  ]),
  'pa-spleen': flow('Paediatric blunt spleen / liver injury', [
    r(b('Blunt solid organ injury', 'info', 'any CT grade')),
    rl(['stable / responds', 'unstable'], b('Haemodynamically stable', 'good'), b('Instability despite blood', 'bad', '> ~40 mL/kg products')),
    r(b('NOM: clinical + serial Hb', 'good', 'blush alone ≠ embolisation'), b('Laparotomy or embolise', 'bad')),
    r(b('No routine re-imaging', 'vi', 'only for new symptoms'), b('Restrict: grade + 2 weeks', 'info')),
  ]),
  'pa-battery': tl('Oesophageal button battery', [
    { when: 'Pre-hospital', what: 'Honey 10 mL q10 min (age > 1 y)', tone: 'info' },
    { when: 'In hospital', what: 'Sucralfate; do not delay removal', tone: 'info' },
    { when: '< 2 h', what: 'Emergency endoscopic removal', tone: 'good', hi: true },
    { when: 'At endoscopy', what: 'Map injury; 0.25% acetic acid rinse', tone: 'vi' },
    { when: 'Deep injury', what: 'NBM; CTA/MRI before feeding', tone: 'warn' },
    { when: 'Days–weeks', what: 'Aorto-oesophageal fistula, sentinel bleed', tone: 'bad' },
  ]),
  'pa-hydrocele': tbl('Paediatric hydrocele types', ['Type', 'Feature', 'Management'], [0.27, 0.37, 0.36], [
    ['Communicating', 'Size varies through day', 'Wait to 12–24 mo'],
    ['Non-commun.', 'Constant, tense', 'Usually resolves'],
    ['Encysted (cord)', 'Moves with testis', 'Inguinal repair'],
    ['Abdominoscrotal', 'Dumbbell, cross-fluctuates', 'Early inguinal repair'],
    ['Hernia', 'Reducible, bowel', 'Prompt herniotomy'],
  ], { hi: 3, note: 'Children: inguinal approach, ligate processus' }),
  'pa-pectus': tiles('Pectus excavatum — when to operate', [
    t('HI > 3.25', 'Haller index criterion', 'warn'),
    t('Cardiac', 'compression on echo / CT', 'warn'),
    t('PFTs', 'restrictive pattern', 'warn'),
    t('10–15 yr', 'usual Nuss timing', 'good'),
    t('Too young', 'Ravitch → thoracic dystrophy', 'bad'),
    t('Bar shift', 'commonest reoperation', 'vi'),
  ]),
  'pa-lm': flow('Lymphatic malformation treatment', [
    r(b('Lymphatic malformation', 'info', 'MRI: cyst size and extent')),
    rl(['macrocystic', 'microcystic / complex'], b('Macrocystic', 'good'), b('Microcystic / complex', 'warn')),
    r(b('Sclerotherapy', 'good', 'OK-432, doxycycline, bleomycin'), b('Sirolimus (mTOR)', 'good', 'trough-guided, PJP prophylaxis')),
    r(b('Staged targeted surgery', 'vi', 'laser / RF for vesicles')),
  ]),
  'pa-ih': tbl('Infantile haemangioma — red flags', ['Pattern', 'Concern', 'Work-up'], [0.3, 0.34, 0.36], [
    ['Segmental face > 5 cm', 'PHACE', 'MRI/MRA, echo, eye'],
    ['Lumbosacral segment', 'LUMBAR', 'Spinal US / MRI'],
    ['Beard distribution', 'Airway lesion', 'Laryngoscopy'],
    ['Periocular', 'Amblyopia', 'Ophthalmology'],
    ['≥ 5 skin lesions', 'Hepatic IH', 'Liver US, TFTs'],
  ], { hi: 0, note: 'Propranolol 2–3 mg/kg/day with feeds' }),
};
