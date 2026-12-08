// Courses de Christophe (étape 8 : saisie manuelle, choix du 7 décembre 2026).
// Première liste reprise des activités marquées « Course » sur Strava, validée ligne par ligne par Christophe.
// Chronos : temps écoulé enregistré par la montre ; distance : mesure GPS. Ajouter une course en tête de liste.
export interface Race { date: string; name: string; place: string; km: number; time: string; dplus?: number; trail?: boolean }

export const races: Race[] = [
  { date: '2026-11-21', name: 'WAI2K 25 km', place: 'Upper Hutt, Nouvelle-Zélande', km: 26.46, time: '3:56:42', dplus: 1245, trail: true },
  { date: '2026-10-11', name: '20 km de Paris', place: 'Paris', km: 20.07, time: '1:43:50' },
  { date: '2026-09-27', name: '10 km de Tours', place: 'Tours', km: 10.13, time: '48:20' },
  { date: '2026-04-12', name: 'Marathon de Chinon', place: 'Chinon', km: 42.51, time: '4:30:11' },
  { date: '2026-03-08', name: "Foulées de l'IAE", place: 'Tours', km: 9.98, time: '46:55' },
  { date: '2026-02-08', name: 'Urban Trail Tours', place: 'Tours', km: 19.36, time: '1:46:39', dplus: 276, trail: true },
  { date: '2025-12-30', name: 'Corrida de Chambray', place: 'Chambray-lès-Tours', km: 7.46, time: '36:48' },
  { date: '2025-12-05', name: 'Corrida de La Riche', place: 'La Riche', km: 7.39, time: '38:58' },
  { date: '2025-09-28', name: '10 km de Tours', place: 'Tours', km: 10.06, time: '53:03' },
];

export const racesUi = {
  fr: { caption: 'Mes dernières courses', note: 'Chronos relevés par ma montre, distances mesurées au GPS ; allure calculée à partir des deux.', time: 'Temps', pace: 'Allure', dplus: 'D+', trail: 'Trail', totalRaces: 'courses', totalKm: 'km courus', totalDplus: 'm de D+', nz: 'Nouvelle-Zélande' },
  en: { caption: 'My recent races', note: 'Times as recorded by my watch, distances measured by GPS; pace worked out from both.', time: 'Time', pace: 'Pace', dplus: 'Climb', trail: 'Trail', totalRaces: 'races', totalKm: 'km raced', totalDplus: 'm of climbing', nz: 'New Zealand' },
};
