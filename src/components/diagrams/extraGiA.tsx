import { b, flow, r, rl, t, tbl, tiles, tl } from './specs';
import type { Entry } from './specs';

/** Diagrams for Gastrointestinal Surgery pack A (gastro-17 … gastro-28). */
export const DIAGRAMS_GI_A: Record<string, Entry> = {
  'ga-conduit': flow('Sepsis after oesophagectomy', [
    r(b('Fever, AF, effusion, shock', 'bad', 'suspect leak or ischaemia')),
    r(b('CT + urgent endoscopy', 'info', 'is the conduit alive?')),
    rl(['viable conduit', 'extensive necrosis'], b('Anastomotic leak', 'warn', 'ECCG type I–III'), b('Black, full-thickness', 'bad', 'conduit necrosis')),
    r(b('EVT / stent + drainage', 'good', 'leak closes in ~80–90%'), b('Take down conduit', 'good', 'spit fistula + jejunostomy')),
    r(b('Delayed reconstruction', 'vi', 'colon interposition, months')),
  ]),
  'ga-boerhaave': flow('Oesophageal perforation — choose path', [
    r(b('Spontaneous perforation', 'warn', 'CT with oral contrast')),
    rl(['contained', 'free leak'], b('Contained, drains back', 'info', 'no sepsis, no pleural soil'), b('Pleural / free leak', 'bad', 'or septic patient')),
    r(b('Non-operative', 'good', 'NBM, Abx + antifungal, PPI'), b('Repair + buttress', 'good', 'or stent + VATS drainage')),
    r(b('Enteral feed, repeat study', 'vi', 'intervene if sepsis')),
  ]),
  'ga-ecura': tbl('Curability after gastric ESD (eCura)', ['Grade', 'Criteria (en bloc, HM0 VM0)', 'Action'], [0.17, 0.5, 0.33], [
    ['A', 'Diff pT1a UL0, any size', 'Surveillance'],
    ['A', 'Undiff pT1a UL0 ≤ 2 cm', 'Surveillance'],
    ['B', 'Diff pT1b1 (< 500 µm), ≤ 3 cm', 'Endoscopy + CT/US'],
    ['C-1', 'HM+ / piecemeal, diff only', 'Re-ESD or watch'],
    ['C-2', 'SM2, ly/v+, VM+, undiff SM', 'Gastrectomy + LND'],
  ], { hi: 2, note: 'All A/B criteria require ly0 v0' }),
  'ga-reflux': tbl('Post-gastrectomy vomiting', ['Feature', 'Bile reflux gastritis', 'Chronic afferent loop'], [0.26, 0.37, 0.37], [
    ['Pain', 'Constant, burning', 'Postprandial, crampy'],
    ['Vomitus', 'Bile mixed with food', 'Bile only, projectile'],
    ['Relief on vomiting', 'No', 'Yes'],
    ['Key test', 'HIDA, endoscopy', 'CT: dilated limb'],
    ['Operation', 'Roux-en-Y, limb 45–60 cm', 'Relieve obstruction'],
  ], { hiCol: 1, note: 'Watch for Roux stasis after vagotomy' }),
  'ga-brpdac': tbl('NCCN resectability — head', ['Vessel', 'Borderline', 'Unresectable'], [0.24, 0.4, 0.36], [
    ['SMA', 'Contact ≤ 180°', 'Contact > 180°'],
    ['Coeliac axis', 'No contact', 'Contact > 180°'],
    ['CHA', 'Contact, spares CA/bifurc.', 'Not reconstructible'],
    ['SMV / PV', '> 180°, reconstructible', 'Not reconstructible'],
    ['Next step', 'Biopsy, neoadjuvant', 'Systemic therapy'],
  ], { hiCol: 1, note: 'Read CA 19-9 after bilirubin normalises' }),
  'ga-pph': tl('Late post-pancreatectomy haemorrhage', [
    { when: 'Day 3–7', what: 'Grade B POPF, turbid amylase-rich drain', tone: 'warn' },
    { when: 'Day 10–14', what: 'Sentinel bleed: drain or GI, then stops', tone: 'bad' },
    { when: 'Stable', what: 'Urgent CTA, then catheter angiography', tone: 'good', hi: true },
    { when: 'Angio', what: 'Coil GDA stump or covered stent', tone: 'good' },
    { when: 'Unstable', what: 'Relaparotomy if endovascular fails', tone: 'bad' },
    { when: 'ISGPS', what: 'Late severe bleed = PPH grade C', tone: 'vi' },
  ]),
  'ga-ipmn': tiles('IPMN — Fukuoka 2017', [
    t('Nodule ≥ 5mm', 'enhancing mural nodule: HRS', 'bad'),
    t('MPD ≥ 10 mm', 'high-risk stigma', 'bad'),
    t('Jaundice', 'head cyst: high-risk stigma', 'bad'),
    t('Cyst ≥ 3 cm', 'worrisome → EUS', 'warn'),
    t('MPD 5–9 mm', 'worrisome → EUS', 'warn'),
    t('HRS → resect', 'oncological, with LND', 'good'),
  ]),
  'ga-gbca': flow('Incidental gallbladder cancer', [
    r(b('Cancer on histology', 'warn', 'review T stage and margins')),
    rl(['pT1a, margins clear', 'pT1b or more'], b('No further surgery', 'good', 'surveillance'), b('Stage: CT/MRI ± laparoscopy', 'info')),
    r(b('Liver IVb/V + portal LND', 'good', '≥ 6 nodes, at 4–8 weeks')),
    rl(['cystic duct +', 'port sites'], b('Excise CBD if margin +', 'vi'), b('No routine port excision', 'bad', 'no survival benefit')),
  ]),
  'ga-flr': tiles('Future liver remnant thresholds', [
    t('≥ 20%', 'normal liver', 'good'),
    t('≥ 30%', 'steatosis or heavy chemo', 'warn'),
    t('≥ 40%', 'cirrhosis / fibrosis', 'bad'),
    t('PVE', 'first-line if FLR too small', 'info'),
    t('KGR > 2%/wk', 'or DH ≥ 5% after 3–6 wk', 'good'),
    t('ALPPS', 'rescue; higher morbidity', 'vi'),
  ]),
  'ga-ptips': flow('Acute variceal bleed — Baveno VII', [
    r(b('Vasoactive + antibiotic', 'info', 'Hb target 7–8; scope < 12 h')),
    r(b('Band ligation', 'good', 'then assess risk')),
    rl(['high risk', 'low risk'], b('CP C < 14 or B > 7 + active', 'bad', 'or HVPG > 20 mmHg'), b('Child A / B no active', 'good')),
    r(b('Pre-emptive covered TIPS', 'good', 'within 72 h, ideally < 24 h'), b('Drugs 2–5 d → NSBB + EVL', 'info', 'secondary prophylaxis')),
  ]),
  'ga-men1': flow('ZES in MEN1 — order of treatment', [
    r(b('MEN1 + gastrinoma + HPT', 'warn', 'multifocal duodenal tumours')),
    r(b('High-dose PPI', 'info', 'control acid first')),
    r(b('Parathyroidectomy first', 'good', '3.5-gland + thymectomy')),
    rl(['tumour < 2 cm', 'tumour ≥ 2 cm'], b('Surveillance', 'info', 'EUS, DOTATATE PET'), b('Consider resection', 'vi', 'specialist centre')),
  ]),
  'ga-mirizzi': tbl('Mirizzi — Csendes types', ['Type', 'Lesion', 'Operation'], [0.14, 0.43, 0.43], [
    ['I', 'External CHD compression', '(Subtotal) cholecystectomy'],
    ['II', 'Fistula < 1/3 circumference', 'Suture / T-tube'],
    ['III', 'Fistula 1/3–2/3', 'GB-flap choledochoplasty'],
    ['IV', 'Complete duct destruction', 'Roux-en-Y HJ'],
    ['V', 'Any + cholecystoenteric', 'Va / Vb (gallstone ileus)'],
  ], { hi: 3, note: 'Frozen section: GB cancer association' }),
};
