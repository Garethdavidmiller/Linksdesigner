// The rotas worked now, as the app shows them (../today/today.json). Patterns only, never a name.
import { readFileSync } from 'node:fs';
const T = JSON.parse(readFileSync(new URL('../today/today.json', import.meta.url), 'utf8'));
export const TODAY = T;
export const weeklyRoster = T.rotas.main, bilingualRoster = T.rotas.bilingual, cesRoster = T.rotas.ces, dispatcherRoster = T.rotas.dispatcher;
export const CONFIG = Object.freeze({ MAIN_ROSTER_WEEKS: Object.keys(weeklyRoster).length, BILINGUAL_ROSTER_WEEKS: Object.keys(bilingualRoster).length,
  EARLY_START_THRESHOLD: T.earlyFrom, EARLY_SHIFT_THRESHOLD: T.lateFrom, NIGHT_START_THRESHOLD: T.nightFrom });
