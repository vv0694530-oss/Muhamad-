import { VocabularyWord, SentencePhrase } from '../types';

// Essential Words for "خوێندنەوەی وشەکان"
export const essentialReadingWords = [
  { russian: 'Привет', translation: 'سڵاو', phonetic: 'پریڤیێت', category: 'سڵاوکردن' },
  { russian: 'Спасибо', translation: 'سوپاس', phonetic: 'سپاسیبۆ', category: 'سوپاسکردن' },
  { russian: 'Пожалуйста', translation: 'شایەنی نییە / تکایە', phonetic: 'پالۆژەستا', category: 'ڕێزگرتن' },
  { russian: 'Да', translation: 'بەڵێ', phonetic: 'دا', category: 'وەڵامدانەوە' },
  { russian: 'Нет', translation: 'نەخێر', phonetic: 'نێت', category: 'وەڵامدانەوە' },
  { russian: 'Здравствуйте', translation: 'ڕۆژباش (فەرمی)', phonetic: 'زدراڤستڤوێتێ', category: 'سڵاوکردن' },
  { russian: 'До свидания', translation: 'خواحافیز', phonetic: 'دا سڤیدانیا', category: 'ماڵئاوا' },
  { russian: 'Доброе утро', translation: 'بەیانیت باش', phonetic: 'دۆبرۆیێ ووترۆ', category: 'سڵاوکردن' },
  { russian: 'Добрый день', translation: 'ڕۆژباش', phonetic: 'دۆبری دێین', category: 'سڵاوکردن' },
  { russian: 'Добрый вечер', translation: 'ئێوارەت باش', phonetic: 'دۆبری ڤێچێر', category: 'سڵاوکردن' },
  { russian: 'Друг', translation: 'هاوڕێ', phonetic: 'درووگ', category: 'کۆمەڵایەتی' },
  { russian: 'Семья', translation: 'خێزان', phonetic: 'سێمیا', category: 'کۆمەڵایەتی' },
  { russian: 'Хорошо', translation: 'باشە', phonetic: 'خاراشۆ', category: 'دەربڕین' },
  { russian: 'Плохо', translation: 'خراپە', phonetic: 'پڵۆخا', category: 'دەربڕین' },
  { russian: 'Где', translation: 'لەکوێ', phonetic: 'گدێ', category: 'پرسیار' },
  { russian: 'Кто', translation: 'کێ', phonetic: 'کتۆ', category: 'پرسیار' },
  { russian: 'Что', translation: 'چی', phonetic: 'شتۆ', category: 'پرسیار' },
  { russian: 'Когда', translation: 'کەی', phonetic: 'کاگدا', category: 'پرسیار' },
  { russian: 'Почему', translation: 'بۆچی', phonetic: 'پاچێموو', category: 'پرسیار' },
  { russian: 'Любовь', translation: 'خۆشەویستی', phonetic: 'لیوبۆڤ', category: 'هەستەکان' }
];

// Essential Sentences for "خوێندنەوەی ڕستەکان"
export const essentialSentences: SentencePhrase[] = [
  {
    id: 's1',
    russian: 'Как дела?',
    translation: 'حاڵت چۆنە؟',
    phonetic: 'کاک دیلا؟',
    category: 'گفتوگۆی ڕۆژانە'
  },
  {
    id: 's2',
    russian: 'Меня зовут Мухамад.',
    translation: 'ناوی من محەمەدە.',
    phonetic: 'مێنیا زەڤووت موحەمەد.',
    category: 'ناساندن'
  },
  {
    id: 's3',
    russian: 'Как вас зовут?',
    translation: 'ناوت چییە؟ (فەرمی)',
    phonetic: 'کاک ڤاس زەڤووت؟',
    category: 'ناساندن'
  },
  {
    id: 's4',
    russian: 'Я не понимаю по-русски.',
    translation: 'من لە زمانی ڕووسی تێناگەم.',
    phonetic: 'یا نێ پانیمایو پۆ ڕووسکی.',
    category: 'زمان و فێربوون'
  },
  {
    id: 's5',
    russian: 'Вы говорите по-английски?',
    translation: 'ئایا بە ئینگلیزی قسە دەکەیت؟',
    phonetic: 'ڤی گاڤاریتێ پۆ ئانگلیسکی؟',
    category: 'زمان و فێربوون'
  },
  {
    id: 's6',
    russian: 'Сколько это стоит?',
    translation: 'نرخی ئەمە چەندە؟',
    phonetic: 'سکۆڵکا ئێتا ستۆیت؟',
    category: 'بازاڕکردن'
  },
  {
    id: 's7',
    russian: 'Где находится туалет?',
    translation: 'ئاودەستەکە لەکوێیە؟',
    phonetic: 'گدێ ناخۆدیتسا توالێت؟',
    category: 'ڕێ نیشاندان'
  },
  {
    id: 's8',
    russian: 'Рад встрече с вами.',
    translation: 'خۆشحاڵم بە بینینت.',
    phonetic: 'ڕاد ڤسترێچی س ڤامی.',
    category: 'گفتوگۆی ڕۆژانە'
  },
  {
    id: 's9',
    russian: 'Помогите мне, пожалуйста.',
    translation: 'تکایە یارمەتیم بدە.',
    phonetic: 'پامۆگیتێ منێ، پالۆژەستا.',
    category: 'فریاکەوتن'
  },
  {
    id: 's10',
    russian: 'Я тебя люблю.',
    translation: 'خۆشم دەوێیت.',
    phonetic: 'یا تێبیا لیوبلیو.',
    category: 'هەستەکان'
  },
  {
    id: 's11',
    russian: 'Какое сегодня число?',
    translation: 'ئەمڕۆ چەندەمین ڕۆژی مانگە؟',
    phonetic: 'کاکۆیێ سێڤۆدنیا چیسلۆ؟',
    category: 'کات و بەروار'
  },
  {
    id: 's12',
    russian: 'Который час?',
    translation: 'کاتژمێر چەندە؟',
    phonetic: 'کاتۆری چاس؟',
    category: 'کات و بەروار'
  },
  {
    id: 's13',
    russian: 'Я из Курдистана.',
    translation: 'من خەڵکی کوردستانم.',
    phonetic: 'یا ایز کوردیستانا.',
    category: 'ناساندن'
  },
  {
    id: 's14',
    russian: 'Приятного аппетита!',
    translation: 'نۆشی گیان بێت! (عافیەت بێت)',
    phonetic: 'پریاتناڤا ئاپێتیتا!',
    category: 'خواردن'
  },
  {
    id: 's15',
    russian: 'Счастливого пути!',
    translation: 'سەفەرێکی خۆش! (ڕێگای سەلامەت)',
    phonetic: 'سچاستلیڤاڤا پوتی!',
    category: 'گەشتکردن'
  }
];

// Vocabulary words divided into A1, A2, B1, B2
export const vocabularyData: VocabularyWord[] = [
  // === LEVEL A1 ===
  {
    id: 'a1_1',
    russian: 'Человек',
    translation: 'مرۆڤ / کەس',
    phonetic: 'چێلۆڤێک',
    level: 'A1',
    category: 'خەڵک',
    exampleRu: 'Он хороший человек.',
    exampleKu: 'ئەو مرۆڤێکی باشە.'
  },
  {
    id: 'a1_2',
    russian: 'Время',
    translation: 'کات',
    phonetic: 'ڤرێمیا',
    level: 'A1',
    category: 'گشتی',
    exampleRu: 'У меня нет времени.',
    exampleKu: 'من کاتم نییە.'
  },
  {
    id: 'a1_3',
    russian: 'Дело',
    translation: 'کار / مەسەلە',
    phonetic: 'دێڵۆ',
    level: 'A1',
    category: 'گشتی',
    exampleRu: 'Как твои дела?',
    exampleKu: 'کاروبارت چۆنە؟'
  },
  {
    id: 'a1_4',
    russian: 'Жизнь',
    translation: 'ژیان',
    phonetic: 'ژیزن',
    level: 'A1',
    category: 'ژیان',
    exampleRu: 'Жизнь прекрасна.',
    exampleKu: 'ژیان جوانە.'
  },
  {
    id: 'a1_5',
    russian: 'День',
    translation: 'ڕۆژ',
    phonetic: 'دێین',
    level: 'A1',
    category: 'کات',
    exampleRu: 'Сегодня хороший день.',
    exampleKu: 'ئەمڕۆ ڕۆژێکی باشە.'
  },
  {
    id: 'a1_6',
    russian: 'Работа',
    translation: 'کار / وەزیفە',
    phonetic: 'ڕابۆتا',
    level: 'A1',
    category: 'کار',
    exampleRu: 'Я люблю свою работу.',
    exampleKu: 'من کارەکەی خۆمم خۆشدەوێت.'
  },
  {
    id: 'a1_7',
    russian: 'Слово',
    translation: 'وشە',
    phonetic: 'سڵۆڤۆ',
    level: 'A1',
    category: 'زمان',
    exampleRu: 'Я знаю это слово.',
    exampleKu: 'من ئەم وشەیە دەزانم.'
  },
  {
    id: 'a1_8',
    russian: 'Место',
    translation: 'شوێن',
    phonetic: 'مێستۆ',
    level: 'A1',
    category: 'گشتی',
    exampleRu: 'Это красивое место.',
    exampleKu: 'ئەمە شوێنێکی جوانە.'
  },
  {
    id: 'a1_9',
    russian: 'Город',
    translation: 'شار',
    phonetic: 'گۆرۆد',
    level: 'A1',
    category: 'جوگرافیا',
    exampleRu: 'Москва — большой город.',
    exampleKu: 'مۆسکۆ شارێکی گەورەیە.'
  },
  {
    id: 'a1_10',
    russian: 'Вода',
    translation: 'ئاو',
    phonetic: 'ڤۆدا',
    level: 'A1',
    category: 'خواردنەوە',
    exampleRu: 'Я хочу пить воду.',
    exampleKu: 'من دەمەوێت ئاو بخۆمەوە.'
  },
  {
    id: 'a1_11',
    russian: 'Книга',
    translation: 'کتێب',
    phonetic: 'کنیگا',
    level: 'A1',
    category: 'خوێندن',
    exampleRu: 'Это интересная книга.',
    exampleKu: 'ئەمە کتێبێکی سەرنجڕاکێشە.'
  },
  {
    id: 'a1_12',
    russian: 'Друг',
    translation: 'هاوڕێ',
    phonetic: 'درووگ',
    level: 'A1',
    category: 'خەڵک',
    exampleRu: 'Он мой лучший друг.',
    exampleKu: 'ئەو باشترین هاوڕێی منە.'
  },
  {
    id: 'a1_13',
    russian: 'Дом',
    translation: 'ماڵ',
    phonetic: 'دۆم',
    level: 'A1',
    category: 'خێزان',
    exampleRu: 'Я иду домой.',
    exampleKu: 'من دەچمەوە بۆ ماڵەوە.'
  },
  {
    id: 'a1_14',
    russian: 'Мама',
    translation: 'دایک',
    phonetic: 'ماما',
    level: 'A1',
    category: 'خێزان',
    exampleRu: 'Моя мама очень добрая.',
    exampleKu: 'دایکم زۆر میهرەبانە.'
  },
  {
    id: 'a1_15',
    russian: 'Папа',
    translation: 'باوک',
    phonetic: 'پاپا',
    level: 'A1',
    category: 'خێزان',
    exampleRu: 'Папа работает в офисе.',
    exampleKu: 'باوکم لە ئۆفیسدا کار دەکات.'
  },

  // === LEVEL A2 ===
  {
    id: 'a2_1',
    russian: 'Погода',
    translation: 'کەشوهەوا',
    phonetic: 'پاگۆدا',
    level: 'A2',
    category: 'سروشت',
    exampleRu: 'Сегодня отличная погода.',
    exampleKu: 'ئەمڕۆ کەشوهەوایەکی نایابە.'
  },
  {
    id: 'a2_2',
    russian: 'Помощь',
    translation: 'یارمەتی',
    phonetic: 'پۆمۆشچ',
    level: 'A2',
    category: 'کۆمەڵایەتی',
    exampleRu: 'Мне нужна ваша помощь.',
    exampleKu: 'من پێویستم بە یارمەتی ئێوەیە.'
  },
  {
    id: 'a2_3',
    russian: 'Здоровье',
    translation: 'تەندروستی',
    phonetic: 'زدارۆڤییێ',
    level: 'A2',
    category: 'تەندروستی',
    exampleRu: 'Здоровье — это самое главное.',
    exampleKu: 'تەندروستی گرنگترین شتە.'
  },
  {
    id: 'a2_4',
    russian: 'Машина',
    translation: 'ئۆتۆمبێل / سەیارە',
    phonetic: 'ماشینا',
    level: 'A2',
    category: 'گەشت',
    exampleRu: 'У него новая машина.',
    exampleKu: 'ئەو خاوەنی سەیارەیەکی نوێیە.'
  },
  {
    id: 'a2_5',
    russian: 'Ученик',
    translation: 'قوتابی',
    phonetic: 'ووچێنیک',
    level: 'A2',
    category: 'خوێندن',
    exampleRu: 'Он прилежный ученик.',
    exampleKu: 'ئەو قوتابیەکی تێکۆشەرە.'
  },
  {
    id: 'a2_6',
    russian: 'Деньги',
    translation: 'پارە',
    phonetic: 'دێنیگی',
    level: 'A2',
    category: 'ئابووری',
    exampleRu: 'Сколько денег у тебя есть?',
    exampleKu: 'چەند پارەت پێیە؟'
  },
  {
    id: 'a2_7',
    russian: 'Путешествие',
    translation: 'سەفەر / گەشتکردن',
    phonetic: 'پووتیشێستڤییێ',
    level: 'A2',
    category: 'گەشت',
    exampleRu: 'Я люблю путешествия.',
    exampleKu: 'من گەشتکردنم خۆشدەوێت.'
  },
  {
    id: 'a2_8',
    russian: 'Магазин',
    translation: 'دوکان / مارکێت',
    phonetic: 'ماگازین',
    level: 'A2',
    category: 'بازاڕکردن',
    exampleRu: 'Мы идём в магазин за продуктами.',
    exampleKu: 'ئێمە دەچین بۆ مارکێت بۆ خۆراک.'
  },
  {
    id: 'a2_9',
    russian: 'Письмо',
    translation: 'نامە',
    phonetic: 'پیسمۆ',
    level: 'A2',
    category: 'پەیوەندی',
    exampleRu: 'Я получил длинное письмо.',
    exampleKu: 'نامەیەکی درێژم بەدەست گەیشت.'
  },
  {
    id: 'a2_10',
    russian: 'Завтрак',
    translation: 'تێشت / بەیانیانە',
    phonetic: 'زافتراک',
    level: 'A2',
    category: 'خواردن',
    exampleRu: 'Что у нас на завтрак?',
    exampleKu: 'چیمان هەیە بۆ تێشت؟'
  },
  {
    id: 'a2_11',
    russian: 'Врач',
    translation: 'پزیشک / دکتۆر',
    phonetic: 'ڤراچ',
    level: 'A2',
    category: 'کار',
    exampleRu: 'Врач спас ему жизнь.',
    exampleKu: 'پزیشکەکە ژیانی ڕزگار کرد.'
  },
  {
    id: 'a2_12',
    russian: 'Язык',
    translation: 'زمان',
    phonetic: 'یازیک',
    level: 'A2',
    category: 'زمان',
    exampleRu: 'Русский язык сложный.',
    exampleKu: 'زمانی ڕووسی قورسە.'
  },

  // === LEVEL B1 ===
  {
    id: 'b1_1',
    russian: 'Возможность',
    translation: 'دەرفەت / توانایی',
    phonetic: 'ڤۆزمۆژنۆست',
    level: 'B1',
    category: 'هزری',
    exampleRu: 'Не упусти эту возможность.',
    exampleKu: 'ئەم دەرفەتە لەدەست مەدە.'
  },
  {
    id: 'b1_2',
    russian: 'Решение',
    translation: 'بڕیار / چارەسەر',
    phonetic: 'ڕێشێنییێ',
    level: 'B1',
    category: 'هزری',
    exampleRu: 'Это было трудное решение.',
    exampleKu: 'ئەمە بڕیارێکی قورس بوو.'
  },
  {
    id: 'b1_3',
    russian: 'Успех',
    translation: 'سەرکەوتن',
    phonetic: 'ئووسپێخ',
    level: 'B1',
    category: 'ژیان',
    exampleRu: 'Желаю вам больших успехов.',
    exampleKu: 'هیوای سەرکەوتنی گەورەتان بۆ دەخوازم.'
  },
  {
    id: 'b1_4',
    russian: 'Общество',
    translation: 'کۆمەڵگا',
    phonetic: 'ئۆبشچێستڤۆ',
    level: 'B1',
    category: 'کۆمەڵایەتی',
    exampleRu: 'Мы живём в современном обществе.',
    exampleKu: 'ئێمە لە کۆمەڵگایەکی هاوچەرخدا دەژین.'
  },
  {
    id: 'b1_5',
    russian: 'Опыт',
    translation: 'ئەزموون / ئەزموونکردن',
    phonetic: 'ئۆپیت',
    level: 'B1',
    category: 'کار',
    exampleRu: 'У неё большой опыт работы.',
    exampleKu: 'ئەو خاوەن ئەزموونێکی زۆری کارە.'
  },
  {
    id: 'b1_6',
    russian: 'Развитие',
    translation: 'گەشەپێدان / پەرەسەندن',
    phonetic: 'ڕازڤیتییێ',
    level: 'B1',
    category: 'زانست',
    exampleRu: 'Развитие технологий меняет мир.',
    exampleKu: 'گەشەپێدانی تەکنەلۆژیا جیهان دەگۆڕێت.'
  },
  {
    id: 'b1_7',
    russian: 'Цель',
    translation: 'ئامانج',
    phonetic: 'تسێڵ',
    level: 'B1',
    category: 'هزری',
    exampleRu: 'Моя цель — выучить русский.',
    exampleKu: 'ئامانجی من فێربوونی زمانی ڕووسییە.'
  },
  {
    id: 'b1_8',
    russian: 'Свобода',
    translation: 'ئازادی',
    phonetic: 'سڤابۆدا',
    level: 'B1',
    category: 'مافەکان',
    exampleRu: 'Свобода очень важна для каждого.',
    exampleKu: 'ئازادی زۆر گرنگە بۆ هەر کەسێک.'
  },
  {
    id: 'b1_9',
    russian: 'Знание',
    translation: 'زانیاری / زانین',
    phonetic: 'زنانییێ',
    level: 'B1',
    category: 'خوێندن',
    exampleRu: 'Знание — это сила.',
    exampleKu: 'زانین هێزە.'
  },
  {
    id: 'b1_10',
    russian: 'Будущее',
    translation: 'داهاتوو',
    phonetic: 'بوودووشچێیێ',
    level: 'B1',
    category: 'کات',
    exampleRu: 'Никто не знает будущего.',
    exampleKu: 'هیچ کەس داهاتوو نازانێت.'
  },

  // === LEVEL B2 ===
  {
    id: 'b2_1',
    russian: 'Ответственность',
    translation: 'بەرپرسیارێتی',
    phonetic: 'ئۆتڤێتستڤێنۆست',
    level: 'B2',
    category: 'کۆمەڵایەتی',
    exampleRu: 'Каждый несёт ответственность за свои поступки.',
    exampleKu: 'هەرکەس بەرپرسیارێتی کردارەکانی لەئەستۆ دەگرێت.'
  },
  {
    id: 'b2_2',
    russian: 'Влияние',
    translation: 'کاریگەری',
    phonetic: 'ڤلیانییێ',
    level: 'B2',
    category: 'زانست',
    exampleRu: 'СМИ имеют большое влияние на общество.',
    exampleKu: 'میدیا کاریگەرییەکی زۆری هەیە لەسەر کۆمەڵگا.'
  },
  {
    id: 'b2_3',
    russian: 'Справедливость',
    translation: 'دادپەروەری',
    phonetic: 'سپراڤێدلیڤۆست',
    level: 'B2',
    category: 'یاسا',
    exampleRu: 'Мы боремся за социальную справедливость.',
    exampleKu: 'ئێمە خەبات دەکەین لە پێناو دادپەروەری کۆمەڵایەتیدا.'
  },
  {
    id: 'b2_4',
    russian: 'Сотрудничество',
    translation: 'هاوکاری / هەماهەنگی',
    phonetic: 'ساتروودنیچێستڤۆ',
    level: 'B2',
    category: 'کار',
    exampleRu: 'Международное сотрудничество важно.',
    exampleKu: 'هاوکاری نێودەوڵەتی گرنگە.'
  },
  {
    id: 'b2_5',
    russian: 'Безопасность',
    translation: 'ئاسایش / سەلامەتی',
    phonetic: 'بێزۆپاسنۆست',
    level: 'B2',
    category: 'یاسا',
    exampleRu: 'Меры безопасности были усилены.',
    exampleKu: 'ڕێوشوێنەکانی ئەمنی توندتر کرانەوە.'
  },
  {
    id: 'b2_6',
    russian: 'Разнообразие',
    translation: 'هەمەجۆری / جیاوازی',
    phonetic: 'ڕازنۆئۆبڕازییێ',
    level: 'B2',
    category: 'گشتی',
    exampleRu: 'Культурное разнообразие обогащает страну.',
    exampleKu: 'هەمەجۆری کلتووری وڵات دەوڵەمەند دەکات.'
  },
  {
    id: 'b2_7',
    russian: 'Исследование',
    translation: 'توێژینەوە / لێکۆڵینەوە',
    phonetic: 'ایسلێدۆڤانییێ',
    level: 'B2',
    category: 'زانست',
    exampleRu: 'Учёные провели новое исследование.',
    exampleKu: 'زاناکان لێکۆڵینەوەیەکی نوێیان ئەنجامدا.'
  },
  {
    id: 'b2_8',
    russian: 'Независимость',
    translation: 'سەربەخۆیی',
    phonetic: 'نێزاڤیسیمۆست',
    level: 'B2',
    category: 'سیاسەت',
    exampleRu: 'День независимости — национальный праздник.',
    exampleKu: 'ڕۆژی سەربەخۆیی جەژنێکی نەتەوەییە.'
  }
];

// Helper to estimate total levels required target
export const TOTAL_REQUIRED_TARGET = 2500;
