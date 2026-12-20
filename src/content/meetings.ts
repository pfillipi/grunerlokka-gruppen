import type { Locale } from "@/i18n/config";

/**
 * The group's regular meetings, written in code so they appear automatically.
 * Extra one-off meetings can still be added in Sanity; both lists are shown together.
 */

type Localized = Record<Locale, string>;
export type MeetingKind = "discussion" | "study" | "chanting" | "gongyo" | "youth" | "other";

export const HQ_ADDRESS = "Christian Krohgs gate 34, Oslo";

/** "SGI Norway headquarters" in every language. */
export const HQ_NAME: Localized = {
  no: "SGI-Norges hovedkvarter",
  en: "SGI Norway headquarters",
  pt: "Sede da SGI da Noruega",
  es: "Sede de la SGI de Noruega",
  fr: "Siège de la SGI Norvège",
  de: "Zentrale der SGI Norwegen",
  it: "Sede della SGI Norvegia",
  sv: "SGI Norges högkvarter",
  ja: "SGIノルウェー本部",
  zh: "SGI挪威总部",
  ko: "SGI 노르웨이 본부",
  hi: "SGI नॉर्वे मुख्यालय",
};

type Template = {
  key: string;
  kind: MeetingKind;
  title: Localized;
  description: Localized;
  /** Start and end as "HH:MM", Oslo time. */
  start: string;
  end?: string;
};

const newYear: Template = {
  key: "new-year-gongyo",
  kind: "gongyo",
  start: "15:00",
  title: {
    no: "Nyttårsgongyo",
    en: "New Year's Gongyo",
    pt: "Gongyo de Ano-Novo",
    es: "Gongyo de Año Nuevo",
    fr: "Gongyo du Nouvel An",
    de: "Neujahrs-Gongyo",
    it: "Gongyo di Capodanno",
    sv: "Nyårsgongyo",
    ja: "新年勤行会",
    zh: "新年勤行会",
    ko: "신년 근행회",
    hi: "नववर्ष गोंग्यो",
  },
  description: {
    no: "Vi begynner det nye året med gongyo sammen. Alle er hjertelig velkommen.",
    en: "We begin the new year with gongyo together. Everyone is warmly welcome.",
    pt: "Começamos o novo ano fazendo gongyo juntos. Todos são muito bem-vindos.",
    es: "Empezamos el nuevo año haciendo gongyo juntos. Todos son bienvenidos.",
    fr: "Nous commençons la nouvelle année en faisant gongyo ensemble. Tout le monde est le bienvenu.",
    de: "Wir beginnen das neue Jahr gemeinsam mit Gongyo. Alle sind herzlich willkommen.",
    it: "Iniziamo il nuovo anno facendo gongyo insieme. Tutti sono i benvenuti.",
    sv: "Vi börjar det nya året med gongyo tillsammans. Alla är hjärtligt välkomna.",
    ja: "新しい一年を、皆で勤行をして出発します。どなたでも大歓迎です。",
    zh: "我们一起以勤行开启新的一年。欢迎所有人参加。",
    ko: "다 함께 근행하며 새해를 시작합니다. 누구나 환영합니다.",
    hi: "हम नए साल की शुरुआत साथ मिलकर गोंग्यो से करते हैं। सभी का हार्दिक स्वागत है।",
  },
};

const weeklyChanting: Template = {
  key: "wednesday-chanting",
  kind: "chanting",
  start: "17:30",
  end: "18:30",
  title: {
    no: "Sjant",
    en: "Chanting",
    pt: "Recitação de daimoku",
    es: "Entonación de daimoku",
    fr: "Récitation de daimoku",
    de: "Daimoku-Chanting",
    it: "Recitazione di daimoku",
    sv: "Chanting",
    ja: "唱題会",
    zh: "唱题会",
    ko: "창제회",
    hi: "दाइमोकु जप",
  },
  description: {
    no: "En time med sjant av Nam-myoho-renge-kyo sammen. Nybegynnere er like velkomne som erfarne.",
    en: "An hour of chanting Nam-myoho-renge-kyo together. Beginners are just as welcome as experienced members.",
    pt: "Uma hora de recitação de Nam-myoho-renge-kyo juntos. Iniciantes são tão bem-vindos quanto os mais experientes.",
    es: "Una hora entonando juntos Nam-myoho-renge-kyo. Los principiantes son tan bienvenidos como los más experimentados.",
    fr: "Une heure de récitation de Nam-myoho-renge-kyo ensemble. Les débutants sont aussi bienvenus que les pratiquants confirmés.",
    de: "Eine Stunde gemeinsames Chanten von Nam-myoho-renge-kyo. Anfänger sind genauso willkommen wie Erfahrene.",
    it: "Un'ora di recitazione di Nam-myoho-renge-kyo insieme. I principianti sono benvenuti quanto chi pratica da tempo.",
    sv: "En timme av chanting av Nam-myoho-renge-kyo tillsammans. Nybörjare är lika välkomna som erfarna.",
    ja: "1時間、皆で南無妙法蓮華経を唱えます。初めての方も、長く実践している方も大歓迎です。",
    zh: "一起唱题南无妙法莲华经一小时。新朋友和资深成员同样欢迎。",
    ko: "한 시간 동안 함께 남묘호렌게쿄를 부릅니다. 처음 오시는 분도 오래 신앙한 분도 모두 환영합니다.",
    hi: "एक घंटा साथ मिलकर नम-म्यो-हो-रेन्गे-क्यो का जप। नए लोग भी उतने ही स्वागत योग्य हैं जितने अनुभवी सदस्य।",
  },
};

const kosenRufuGongyo: Template = {
  key: "kosen-rufu-gongyo",
  kind: "gongyo",
  start: "11:00",
  title: {
    no: "Kosen-rufu-gongyo",
    en: "Kosen-rufu Gongyo",
    pt: "Gongyo do Kosen-rufu",
    es: "Gongyo de Kosen-rufu",
    fr: "Gongyo de kosen-rufu",
    de: "Kosen-rufu-Gongyo",
    it: "Gongyo di kosen-rufu",
    sv: "Kosen-rufu-gongyo",
    ja: "広宣流布勤行会",
    zh: "广宣流布勤行会",
    ko: "광선유포 근행회",
    hi: "कोसेन-रुफ़ु गोंग्यो",
  },
  description: {
    no: "Månedlig gongyo for kosen-rufu – fred og lykke for alle mennesker.",
    en: "Monthly gongyo for kosen-rufu – peace and happiness for all people.",
    pt: "Gongyo mensal pelo kosen-rufu – paz e felicidade para todas as pessoas.",
    es: "Gongyo mensual por el kosen-rufu: paz y felicidad para todas las personas.",
    fr: "Gongyo mensuel pour le kosen-rufu – la paix et le bonheur de tous.",
    de: "Monatliches Gongyo für Kosen-rufu – Frieden und Glück für alle Menschen.",
    it: "Gongyo mensile per il kosen-rufu: pace e felicità per tutte le persone.",
    sv: "Månatlig gongyo för kosen-rufu – fred och lycka för alla människor.",
    ja: "毎月の勤行会。広宣流布――すべての人の平和と幸福を祈ります。",
    zh: "每月的勤行会，为广宣流布――所有人的和平与幸福而祈愿。",
    ko: "매달 열리는 근행회. 광선유포, 곧 모든 사람의 평화와 행복을 기원합니다.",
    hi: "कोसेन-रुफ़ु के लिए मासिक गोंग्यो – सभी लोगों के लिए शांति और सुख।",
  },
};

/** Weekly chanting starts on the first Wednesday after 10 January 2027. */
const WEEKLY_CHANTING_FROM = "2027-01-11";
const NEW_YEAR_DATE = "2027-01-01";

/** The regular meetings, for the "Regular meetings" overview on the meetings page. */
export const regularSchedule = {
  weekly: { ...weeklyChanting, from: "2027-01-13" },
  monthly: kosenRufuGongyo,
};

export type ScheduledMeeting = {
  _id: string;
  kind: MeetingKind;
  title: Localized;
  description: Localized;
  start: string;
  end?: string;
  venue: Localized;
  address: string;
};

/** Converts a wall-clock time in Oslo to an ISO timestamp, handling summer time. */
function osloTime(date: string, time: string): string {
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Europe/Oslo",
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    })
      .formatToParts(new Date(guess))
      .map((p) => [p.type, p.value]),
  );
  const shown = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
  return new Date(guess - (shown - guess)).toISOString();
}

function iso(d: Date) {
  return d.toISOString().slice(0, 10);
}

function occurrence(template: Template, date: string): ScheduledMeeting {
  return {
    _id: `${template.key}-${date}`,
    kind: template.kind,
    title: template.title,
    description: template.description,
    start: osloTime(date, template.start),
    end: template.end ? osloTime(date, template.end) : undefined,
    venue: HQ_NAME,
    address: HQ_ADDRESS,
  };
}

/** All regular meetings that have not ended yet, within the next `days` days. */
export function upcomingScheduledMeetings(now: Date, days = 42): ScheduledMeeting[] {
  const result: ScheduledMeeting[] = [];
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));

  for (let i = 0; i <= days; i++) {
    const day = new Date(start.getTime() + i * 86_400_000);
    const date = iso(day);
    const weekday = day.getUTCDay(); // 0 = Sunday, 3 = Wednesday

    if (date === NEW_YEAR_DATE) result.push(occurrence(newYear, date));
    if (weekday === 3 && date >= WEEKLY_CHANTING_FROM)
      result.push(occurrence(weeklyChanting, date));
    if (weekday === 0 && day.getUTCDate() <= 7) result.push(occurrence(kosenRufuGongyo, date));
  }

  // A meeting without an end time stays listed until two hours after it starts.
  const endOf = (m: ScheduledMeeting) =>
    m.end ? new Date(m.end).getTime() : new Date(m.start).getTime() + 2 * 3_600_000;
  return result.filter((m) => endOf(m) >= now.getTime());
}
