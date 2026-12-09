import { creators } from "./creator-opinions.js";

// Editorial introductions use recurring formats and original channel material, not patch opinions.
const verifiedProfiles = new Map([
  ["inq", {
  "description": "У Инка «имба» сначала проходит через таблицу. Заходи за метой от Суверена, если одного ощущения после катки мало.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=6-aZLhw9WGI",
    "https://www.youtube.com/watch?v=_sOZJbUnUiM",
    "https://www.youtube.com/watch?v=kIO2JD5gXpw"
  ],
  "checkedOn": "2026-12-09"
}],
  ["kp4", {
  "description": "Крч собирает новости Ущелья в один выпуск. Для тех, кто хочет знать, что выйдет, но не хочет жить в ленте анонсов.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=YTApX1oVpGo",
    "https://www.youtube.com/watch?v=Q4Hkog1fcIE",
    "https://www.youtube.com/watch?v=Qo3VulQKbiA"
  ],
  "checkedOn": "2026-12-09"
}],
  ["kazur", {
  "description": "У Kazur патчи чередуются с досье на новичков. Удобно, если впервые видеть нового чемпиона в своей катке уже надоело.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=kcDbdtg3nkM",
    "https://www.youtube.com/watch?v=SwuRPkB6oxI",
    "https://www.youtube.com/watch?v=Z_LznStq5Ms"
  ],
  "checkedOn": "2026-12-09"
}],
  ["rebengga", {
  "description": "У Rebengga даже у Джейса и Сайласа есть смена в лесу. Заходи за пиками, которые не сразу приходят в голову.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=bm_9RMMRLCg",
    "https://www.youtube.com/@Rebenggalol/videos"
  ],
  "checkedOn": "2026-12-09"
}],
  ["personazh", {
  "description": "personazh зовёт топов объяснять их мейнов и проверяет, кем ещё можно саппортить. Спойлер: у Джарвана тоже есть работа.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=acMCkml2wU8",
    "https://www.youtube.com/watch?v=-tJUQD30vm4",
    "https://www.youtube.com/watch?v=LxLnYGpbgP0"
  ],
  "checkedOn": "2026-12-09"
}],
  ["infirst", {
  "description": "Infirst открывает реплеи топов Китая и разбирает, как они выигрывают линию. Почти шпионаж, только с объяснениями.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=_crnmdvh5rs",
    "https://www.youtube.com/watch?v=scFzrrJV4zw"
  ],
  "checkedOn": "2026-12-09"
}],
  ["valhalla", {
  "description": "Бывший капитан Virtus.pro разбирает лес с прицелом на карту, а не на счёт убийств. Заходи за макро от человека с турнирным опытом.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=G-sYOYkrmBA",
    "https://www.youtube.com/watch?v=S2heNR_IUgo"
  ],
  "checkedOn": "2026-12-09"
}],
  ["griif", {
  "description": "На витрине у GriiF сейчас чаще Mobile Legends. За Wild Rift загляни в архив: там есть разборы меты и героев.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=y_ixIIJRBxM",
    "https://www.youtube.com/watch?v=zbFUqj82NQo"
  ],
  "checkedOn": "2026-12-09"
}],
  ["lego", {
  "description": "У Lego WR предметы и руны разбирают целыми выпусками. Сюда, когда «беру по привычке» уже не объясняет выбор слота.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=X3A5TRedZhM",
    "https://www.youtube.com/watch?v=LFHUVzz_YdQ",
    "https://www.youtube.com/watch?v=QtldOPZD5Zg"
  ],
  "checkedOn": "2026-12-09"
}],
  ["wood", {
  "description": "У Вудского есть и «рако-гайды», и «дичь на стриме». Загляни в архив, если по Ущелью хочется не только учиться, но и поржать.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=WS6TXUKuMXE",
    "https://www.youtube.com/watch?v=pasNzqBbGwk"
  ],
  "checkedOn": "2026-12-09"
}],
  ["pooh", {
  "description": "У Пуха после турнирной карты начинается второй матч: кто что задумал в драфте и где всё пошло не так.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=COWPzm1vHLk",
    "https://www.youtube.com/watch?v=f5UyUnTz8pA"
  ],
  "checkedOn": "2026-12-09"
}],
  ["carrot", {
  "description": "Первый ганк не обязан начинаться с молитвы: у Морковки остался курс по лесу с нуля. В свежей ленте чаще Mobile Legends.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=btd_MTAsASw",
    "https://www.youtube.com/watch?v=D603YKiszJM"
  ],
  "checkedOn": "2026-12-09"
}],
  ["gorynych", {
  "description": "К Горынычу за механиками и контрпиками. Полезно, когда пора перестать объяснять каждую проигранную линию словом «имба».",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=Bw06YAtNCBk",
    "https://www.youtube.com/watch?v=9YAx2ajL0uI"
  ],
  "checkedOn": "2026-12-09"
}],
  ["dowiero", {
  "description": "Довиеро смотрит, что ты сделал с преимуществом, а не сколько набил киллов. Ещё заглядывает на тестовый сервер за новичками.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=01KJg1EA6bE",
    "https://www.youtube.com/watch?v=2pwUFHh3_0k",
    "https://www.youtube.com/watch?v=0rh3TJ4bmzU"
  ],
  "checkedOn": "2026-12-09"
}],
  ["unfr", {
  "description": "Unfrknown смотрит на Мальфита и видит лесника. Сюда за странными пиками, которые не заканчиваются одним заголовком.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=csdHC57tLcM",
    "https://www.youtube.com/watch?v=1sDiiaUchUI",
    "https://www.youtube.com/watch?v=sIIN7LbQ4f4"
  ],
  "checkedOn": "2026-12-09"
}],
  ["usaty", {
  "description": "Захолди к усатой торпеде: тут не лекции по гайдам. Катают, спорят и даже мотивация выходит усатая.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=PFk2chkGJ4w",
    "https://www.youtube.com/watch?v=MFxj5ZsjIjY"
  ],
  "checkedOn": "2026-12-09"
}],
  ["hydro", {
  "description": "Бывший про Wild Rift показывает катки и разбирает решения по карте. В свежей ленте у Hydro много Honor of Kings.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=wD2F6cDjL2g",
    "https://www.youtube.com/watch?v=Ake0_e5onVM",
    "https://www.youtube.com/watch?v=spJC_sFI_uQ"
  ],
  "checkedOn": "2026-12-09"
}],
  ["sosa", {
  "description": "SOSASUMBA зашёл в Wild Rift с нуля и не вырезал из истории тот факт, что он новичок. Можно учиться вместе с ним.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=LlX3VfEp03k",
    "https://www.youtube.com/watch?v=is0a6IajmhE",
    "https://www.youtube.com/watch?v=LBLQTGIbBuc"
  ],
  "checkedOn": "2026-12-09"
}],
  ["trak", {
  "description": "Трактор разбирает катки подписчиков. Смотреть полезнее, чем в десятый раз говорить себе, что проиграла команда.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=_R1Ca5160RA",
    "https://www.youtube.com/watch?v=QjomB3gphJY",
    "https://www.youtube.com/watch?v=2aOUuCupIjI"
  ],
  "checkedOn": "2026-12-09"
}],
  ["anlok", {
  "description": "АНЛОК скорее игровой журнал, чем тренер по Wild Rift. Сюда за историями игр и новинками, а не за пиком на следующий ранкед.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=QvvFbizVQJA",
    "https://www.youtube.com/watch?v=3Ki6IJPfoQ4"
  ],
  "checkedOn": "2026-12-09"
}],
  ["sharp", {
  "description": "У SharpWR АДК учится не только наносить урон, но и выбирать момент для драки. Иногда лучший мув стрелка вообще не стрелять.",
  "sourceUrls": [
    "https://www.youtube.com/watch?v=sMs3Clysq1M",
    "https://www.youtube.com/watch?v=xRzlOX9sB3E",
    "https://www.youtube.com/watch?v=rF3QYQHIjJk"
  ],
  "checkedOn": "2026-12-09"
}],
]);

export const creatorProfiles = creators.map(({ id }) => {
  const verified = verifiedProfiles.get(id);
  return verified
    ? { id, ...verified, verified: true }
    : { id, description: "", sourceUrls: [], checkedOn: null, verified: false };
});

export function creatorProfilesByAuthor() {
  return new Map(creatorProfiles.map((profile) => [profile.id, profile]));
}
