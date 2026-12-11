import type { Lang } from './i18n';
import bikeData from '../data/bike.json';

export type BikeCat = 'caldera' | 'sud';
export type Diff = 'easy' | 'mid' | 'hard';
export interface BikeRoute {
  cat: BikeCat; n: number; name: string; slug: string; diff: Diff; km: number; gain: number;
  start: string; via: string; note: string | null; loop: string | null; oneway?: boolean;
  gpx: string | null;
  src?: Record<Lang, string>; desc?: Record<Lang, string>; family?: boolean;
  links: { rwgps: string | null; wikiloc: string | null; outdooractive: string | null; komoot: string | null };
  poly: [number, number][] | null; prof: [number, number][] | null;
}
export const routes = bikeData as unknown as BikeRoute[];
export const CATS: BikeCat[] = ['caldera', 'sud'];

export const CAT: Record<BikeCat, { label: Record<Lang, string>; claim: Record<Lang, string>; intro: Record<Lang, string>; map: string }> = {
  caldera: { label: {"it": "La caldera", "de": "Die Caldera", "en": "The caldera", "el": "Η καλντέρα"}, claim: {"it": "I villaggi sul bordo del vulcano", "de": "Die Dörfer am Rand des Vulkans", "en": "The villages on the rim of the volcano", "el": "Τα χωριά στο χείλος του ηφαιστείου"}, intro: {"it": "Da Fira a Imerovigli e poi fino a Oia, sulla strada che corre dietro il bordo della caldera.", "de": "Von Fira nach Imerovigli und weiter bis Oia, auf der Straße hinter dem Calderarand.", "en": "From Fira to Imerovigli and on to Oia, on the road that runs behind the rim of the caldera.", "el": "Από τα Φηρά στο Ημεροβίγλι και ως την Οία, στον δρόμο πίσω από το χείλος της καλντέρας."}, map: '' },
  sud: { label: {"it": "Il sud e la costa est", "de": "Der Süden und die Ostküste", "en": "The south and the east coast", "el": "Ο νότος και η ανατολική ακτή"}, claim: {"it": "Vigneti, paesi e spiagge nere", "de": "Weinberge, Dörfer und schwarze Strände", "en": "Vineyards, villages and black beaches", "el": "Αμπέλια, χωριά και μαύρες παραλίες"}, intro: {"it": "La salita a Pyrgos, la strada tra Kamari e Perissa intorno al Mesa Vouno e la via dei vigneti fino ad Akrotiri.", "de": "Der Anstieg nach Pyrgos, die Straße zwischen Kamari und Perissa um den Mesa Vouno und der Weg durch die Weinberge nach Akrotiri.", "en": "The climb to Pyrgos, the road between Kamari and Perissa around Mesa Vouno and the vineyard road to Akrotiri.", "el": "Η ανάβαση στον Πύργο, ο δρόμος από το Καμάρι στην Περίσσα γύρω από το Μέσα Βουνό και ο δρόμος των αμπελιών ως το Ακρωτήρι."}, map: '' },
};

export const DIFF: Record<Diff, Record<Lang, string>> = {
  easy: { it: 'Facile', de: 'Leicht', en: 'Easy', el: 'Εύκολη' },
  mid: { it: 'Intermedio', de: 'Mittel', en: 'Intermediate', el: 'Μέτρια' },
  hard: { it: 'Difficile', de: 'Schwer', en: 'Hard', el: 'Δύσκολη' },
};

export const NOTES: Record<string, Record<Lang, string>> = {
  imerovigli: {"it": "Breve ma in salita, circa 160 metri. Strada trafficata: luci accese. Sola andata.", "de": "Kurz, aber bergauf, etwa 160 Höhenmeter. Verkehrsreiche Straße: Licht an. Einfache Strecke.", "en": "Short but uphill, about 160 metres. A busy road: lights on. One way.", "el": "Σύντομη αλλά ανηφορική, περίπου 160 μέτρα. Δρόμος με κίνηση: φώτα αναμμένα. Μονή διαδρομή."},
  oia: {"it": "Saliscendi su strada aperta al traffico. Con il vento da nord è faticosa. Sola andata; si torna in autobus.", "de": "Auf und ab auf einer Straße mit Verkehr. Bei Nordwind anstrengend. Einfache Strecke; zurück mit dem Bus.", "en": "Ups and downs on a road open to traffic. Hard work in a north wind. One way; come back by bus.", "el": "Ανεβοκατεβάσματα σε δρόμο με κίνηση. Με βοριά είναι κουραστική. Μονή διαδρομή· επιστροφή με λεωφορείο."},
  pyrgos: {"it": "Salita costante nell'ultimo tratto. Adatta all'e-bike. Sola andata.", "de": "Stetiger Anstieg im letzten Abschnitt. Gut mit E-Bike. Einfache Strecke.", "en": "A steady climb at the end. Suited to e-bikes. One way.", "el": "Σταθερή ανηφόρα στο τελευταίο κομμάτι. Κατάλληλη για ηλεκτρικό ποδήλατο. Μονή διαδρομή."},
  perissa: {"it": "Una salita e una discesa, circa 240 metri. Sola andata.", "de": "Ein Anstieg und eine Abfahrt, etwa 240 Höhenmeter. Einfache Strecke.", "en": "One climb and one descent, about 240 metres. One way.", "el": "Μία ανάβαση και μία κατάβαση, περίπου 240 μέτρα. Μονή διαδρομή."},
  akrotiri: {"it": "Saliscendi, circa 270 metri in totale. Sola andata; d'inverno controlla gli orari del sito.", "de": "Auf und ab, insgesamt etwa 270 Höhenmeter. Einfache Strecke; im Winter die Öffnungszeiten prüfen.", "en": "Up and down, about 270 metres in total. One way; in winter check the site’s opening hours.", "el": "Ανεβοκατεβάσματα, περίπου 270 μέτρα συνολικά. Μονή διαδρομή· τον χειμώνα ελέγξτε το ωράριο του χώρου."},
  ammoudi: {"en": "A short, steep descent; the way back climbs about 100 metres. One way.", "el": "Σύντομη και απότομη κατηφόρα· η επιστροφή είναι ανηφόρα περίπου 100 μέτρων. Μόνο μετάβαση.", "it": "Discesa breve e ripida; il ritorno è una salita di circa 100 metri. Sola andata.", "de": "Kurze, steile Abfahrt; zurück geht es etwa 100 Meter bergauf. Einfache Strecke."},
  kamari: {"en": "Almost all downhill on the way there. One way.", "el": "Σχεδόν όλη κατηφόρα στο πήγαινε. Μόνο μετάβαση.", "it": "Quasi tutta in discesa all’andata. Sola andata.", "de": "Hinweg fast nur bergab. Einfache Strecke."},
  vlychada: {"en": "Flat and suitable for everyone. One way.", "el": "Επίπεδη, κατάλληλη για όλους. Μόνο μετάβαση.", "it": "In piano, adatto a tutti. Sola andata.", "de": "Flach, für alle geeignet. Einfache Strecke."},
  faro: {"en": "Ups and downs; busy at sunset, bring lights for the ride back. One way.", "el": "Ανηφόρες και κατηφόρες· στο ηλιοβασίλεμα έχει κόσμο, χρειάζονται φώτα για την επιστροφή. Μόνο μετάβαση.", "it": "Saliscendi; al tramonto c’è molta gente, servono le luci per il ritorno. Sola andata.", "de": "Auf und Ab; bei Sonnenuntergang viel Betrieb, für die Rückfahrt Licht mitnehmen. Einfache Strecke."},
  monolithos: {"en": "Downhill on the way there, uphill on the way back. Monolithos has shallow water, good for children. One way.", "el": "Κατηφόρα στο πήγαινε, ανηφόρα στην επιστροφή. Ο Μονόλιθος έχει ρηχά νερά, κατάλληλα για παιδιά. Μόνο μετάβαση.", "it": "In discesa all’andata, ritorno in salita. Monolithos ha acque basse, adatte ai bambini. Sola andata.", "de": "Hin bergab, zurück bergauf. Monolithos hat flaches Wasser, gut für Kinder. Einfache Strecke."},
};

export const fmtKm = (km: number, lang: Lang) => (lang === 'en' ? String(km) : String(km).replace('.', ','));

export const oneWay = (r: BikeRoute) => !!r.oneway;

/** Percorso SVG dalla traccia, in un riquadro w×h */
export function routePath(poly: [number, number][] | null, w = 400, h = 300, pad = 16) {
  if (!poly || poly.length < 2) return { d: '', start: null as null | [number, number] };
  const lat0 = poly.reduce((s, p) => s + p[1], 0) / poly.length;
  const k = Math.cos((lat0 * Math.PI) / 180);
  const xs = poly.map((p) => p[0] * k), ys = poly.map((p) => -p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const s = Math.min((w - 2 * pad) / (maxx - minx || 1), (h - 2 * pad) / (maxy - miny || 1));
  const ox = (w - (maxx - minx) * s) / 2, oy = (h - (maxy - miny) * s) / 2;
  const pts = xs.map((x, i) => [ox + (x - minx) * s, oy + (ys[i] - miny) * s] as [number, number]);
  return { d: 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), start: pts[0] };
}

/** Profilo altimetrico SVG */
export function profilePath(prof: [number, number][] | null, w = 800, h = 160, pad = 6) {
  if (!prof || prof.length < 2) return { line: '', area: '', min: 0, max: 0 };
  const maxd = prof[prof.length - 1][0] || 1;
  const es = prof.map((p) => p[1]);
  const min = Math.min(...es), max = Math.max(...es);
  const sy = (h - 2 * pad) / (max - min || 1);
  const pts = prof.map((p) => [(p[0] / maxd) * w, h - pad - (p[1] - min) * sy]);
  const line = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  return { line, area: line + `L${w} ${h}L0 ${h}Z`, min: Math.round(min), max: Math.round(max) };
}
