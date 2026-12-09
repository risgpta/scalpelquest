import { b, flow, r, rl, t, tbl, tiles } from './specs';
import type { Entry } from './specs';

export const DIAGRAMS_C2: Record<string, Entry> = {
  // ── Trauma & Burns
  'shock-class': tbl('ATLS haemorrhagic shock classes', ['', 'I', 'II', 'III', 'IV'], [0.24, 0.19, 0.19, 0.19, 0.19], [
    ['Blood loss', '< 15%', '15–30%', '31–40%', '> 40%'],
    ['Heart rate', 'Normal', 'N / ↑', '120–140', '> 140'],
    ['Systolic BP', 'Normal', 'Normal', '↓', '↓↓'],
    ['Mental', 'Normal', 'Anxious', 'Confused', 'Lethargic'],
    ['UO (mL/h)', '> 30', '20–30', '5–15', 'Negligible'],
    ['Base deficit', '0 to −2', '−2 to −6', '−6 to −10', '< −10'],
  ], { hiCol: 3, note: 'Hypotension appears at Class III → blood products' }),
  'damage-control': flow('Haemorrhage: TXA + massive transfusion', [
    r(b('Bleeding trauma — MTP activated', 'bad', 'ABC score ≥ 2 predicts need')),
    r(b('TXA 1 g IV over 10 min', 'good', 'within 3 h — best < 1 h'), b('Then 1 g over 8 h', 'good', 'IV infusion (CRASH-2)')),
    r(b('Do NOT start TXA after 3 h', 'bad', '↑ bleeding deaths')),
    r(b('Plasma : platelets : RBC 1:1:1', 'info', 'PROPPR — fewer early deaths')),
    r(b('Damage-control surgery', 'warn', 'stop bleeding, pack, temp close')),
  ]),
  'chest-trauma': tbl('Flail chest vs massive haemothorax', ['', 'Flail chest', 'Massive haemothorax'], [0.22, 0.39, 0.39], [
    ['Definition', '≥ 3 ribs, each broken ≥ 2 sites', '≥ 1500 mL on drain insertion'],
    ['Key problem', 'Hypoxia from lung contusion', 'Ongoing bleeding, shock'],
    ['Watch for', 'Contusion evolves 24–72 h', '> 200 mL/h for 2–4 h'],
    ['Treatment', 'O₂, analgesia/blocks, physio', 'Urgent thoracotomy'],
    ['Avoid', 'Fluid overload', 'Clamping drain; CT if unstable'],
  ], { note: 'Rib fixation in selected flail; ~85% haemothorax: drain only' }),
  'spleen-aast': flow('Blunt splenic injury (WSES / EAST)', [
    r(b('Blunt splenic injury on CT', 'info')),
    rl(['unstable / peritonitis', 'stable'], b('Splenectomy', 'bad'), b('Non-operative management', 'good', 'any grade; ICU + OR available')),
    r(b('Vaccinate: pneumo, mening, Hib', 'vi', '≥ 14 days post-op / at discharge'), b('Angioembolisation', 'info', 'blush, pseudoaneurysm, grade IV–V')),
    r(b('—'), b('Fails / unstable → splenectomy', 'bad')),
  ]),
  pringle: flow('Pringle manoeuvre — inflow vs outflow', [
    r(b('Pringle clamp applied', 'info', 'hepatic artery + portal vein')),
    rl(['bleeding stops', 'bleeding continues'], b('Inflow source', 'good', 'hepatic artery / portal vein'), b('Outflow injury', 'bad', 'hepatic veins / retrohepatic IVC')),
    r(b('Direct repair / ligation', 'good'), b('Perihepatic packing', 'warn', '± TVE or atriocaval shunt')),
    r(b('Limit clamp ~15–20 min', 'vi', 'intermittent if prolonged')),
  ]),
  'electrical-burn': tiles('High-voltage electrical injury', [
    t('Iceberg', 'small wounds, deep necrosis', 'bad'),
    t('Myoglobinuria', 'dark urine, dip +, no RBCs', 'warn'),
    t('UO ~100 mL/h', '≈ 1–1.5 mL/kg/h till clear', 'good'),
    t('TBSA misleads', 'formulas underestimate fluid', 'warn'),
    t('Fasciotomy', 'for compartment syndrome', 'info'),
    t('ECG 24 h', 'if LOC, abnormal ECG or HV', 'vi'),
  ]),
  inhalation: tiles('Carbon monoxide poisoning', [
    t('SpO₂ lies', 'oximeter reads COHb as O₂Hb', 'bad'),
    t('Co-oximetry', 'ABG COHb is diagnostic', 'info'),
    t('100% O₂', 'tight NRB mask or intubate', 'good'),
    t('t½ ~1 h', 'on 100% O₂ (4–5 h on air)', 'good'),
    t('Hyperbaric', 'severe, pregnancy, neuro deficit', 'vi'),
    t('Lactate > 8', 'think cyanide: hydroxocobalamin', 'warn'),
  ]),
  'burn-depth': tbl('Burn depth', ['Depth', 'Appearance', 'Healing / Rx'], [0.25, 0.4, 0.35], [
    ['Superficial', 'Red, painful, blanches', '~7 days, no scar'],
    ['Superficial PT', 'Blisters, moist pink, blanches', '2–3 wk, minimal scar'],
    ['Deep PT', 'Mottled, fixed staining, ↓ sens.', '> 3 wk → excise + SSG'],
    ['Full thickness', 'White/leathery, insensate', 'Excise + graft'],
  ], { hi: 2, note: 'Reassess at 48–72 h — burn wound conversion' }),
  'skull-base': tiles('Basal skull fracture', [
    t('Raccoon eyes', 'periorbital ecchymosis', 'warn'),
    t("Battle's sign", 'mastoid bruising (late)', 'warn'),
    t('CSF leak', 'rhino/otorrhoea, β2-transferrin', 'warn'),
    t('No NG tube', 'nor nasotracheal / nasal suction', 'bad'),
    t('Orogastric', 'safe gastric decompression', 'good'),
    t('No routine abx', 'most leaks stop within 7 days', 'info'),
  ]),
  compartment: flow('Acute compartment syndrome', [
    r(b('Pain out of proportion', 'warn', '+ pain on passive stretch')),
    r(b('ΔP = diastolic − compartment', 'info', 'pulses persist until late')),
    rl(['ΔP < 30 mmHg', 'ΔP ≥ 30, doubtful'], b('Urgent fasciotomy', 'bad', 'leg: 4 compartments, 2 incisions'), b('Serial exam + pressures', 'info')),
    r(b('Limb at heart level', 'good', 'split cast/dressing to skin'), b('Never wait for pulselessness', 'bad')),
  ]),
};
