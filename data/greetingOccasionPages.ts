import { GreetingOccasionId } from './greetingCards';
import { Language } from '@/lib/i18n/languages';
import {
  EN_OCCASION_UI,
  OCCASION_LOCALIZATION_TEMPLATES,
  OccasionUiStrings,
} from './greetingOccasionLocalization';

export interface LocalizedOccasionCopy {
  badge: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
}

export interface ResolvedLocalizedOccasionCopy extends LocalizedOccasionCopy {
  highlights: string[];
  faqs: Array<{ question: string; answer: string }>;
  keywords: string[];
  ui: OccasionUiStrings;
}

export interface OccasionSeoPage {
  slug: string;
  occasionId: GreetingOccasionId;
  badge: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  keywords: string[];
  highlights: string[];
  faqs: Array<{ question: string; answer: string }>;
  hi: LocalizedOccasionCopy;
}

const LANG_CARD_WORD: Record<Exclude<Language, 'en' | 'hi'>, { maker: string; free: string }> = {
  es: { maker: 'Creador de Tarjetas Gratis', free: 'Personaliza con foto, música y descarga PNG/PDF gratis en tu navegador.' },
  pt: { maker: 'Criador de Cartões Grátis', free: 'Personalize com foto, música e baixe em PNG/PDF grátis no navegador.' },
  id: { maker: 'Pembuat Kartu Ucapan Gratis', free: 'Buat kartu ucapan dengan foto, musik & download PNG/PDF gratis di browser.' },
  ja: { maker: '無料グリーティングカード作成', free: '写真・音楽・メッセージ入りカードをブラウザで無料作成＆PNG/PDF保存。' },
  zh: { maker: '免费贺卡制作工具', free: '在浏览器免费制作带照片和音乐的个性贺卡，支持PNG和PDF下载。' },
  fr: { maker: 'Créateur de Cartes Gratuit', free: 'Créez et téléchargez gratuitement vos cartes avec photo en PNG ou PDF.' },
  de: { maker: 'Kostenloser Grußkarten-Maker', free: 'Grußkarten mit Foto, Musik & Effekten kostenlos im Browser gestalten.' },
  ar: { maker: 'صانع بطاقات التهنئة المجاني', free: 'أنشئ بطاقات مع الصور والموسيقى والتحميل بصيغة PNG/PDF مجاناً في المتصفح.' },
  it: { maker: 'Creatore di Biglietti d’Auguri', free: 'Crea biglietti personalizzati con foto e musica, scarica in PNG/PDF gratis.' },
  ru: { maker: 'Бесплатный Создатель Открыток', free: 'Создавайте открытки с фото и музыкой, скачивайте в PNG/PDF прямо в браузере.' },
};

const LANG_OCCASION_NAMES: Record<Exclude<Language, 'en' | 'hi'>, Record<string, string>> = {
  de: {
    'new-year-2027': 'Neujahr 2027',
    'diwali': 'Diwali',
    'republic-day': 'Tag der Republik (26. Januar)',
    'independence-day': 'Unabhängigkeitstag',
    'holi': 'Holi Fest',
    'eid': 'Eid Mubarak',
    'raksha-bandhan': 'Raksha Bandhan',
    'ganesh-chaturthi': 'Ganesh Chaturthi',
    'navratri': 'Navratri',
    'birthday': 'Geburtstag',
    'love-romantic': 'Liebe & Romantik',
    'anniversary': 'Jahrestag',
    'christmas': 'Weihnachten',
    'friendship': 'Freundschaft',
    'mothers-day': 'Muttertag',
    'fathers-day': 'Vatertag',
    'congratulations': 'Herzlichen Glückwunsch',
    'thank-you': 'Danke schön',
    'sorry': 'Entschuldigung',
    'get-well-soon': 'Gute Besserung',
    'shayari-wishes': 'Shayari & Wünsche',
    'thanksgiving': 'Thanksgiving',
    'halloween': 'Halloween',
    'fourth-of-july': '4. Juli',
    'valentines-day': 'Valentinstag',
    'easter': 'Ostern',
    'hanukkah': 'Chanukka',
    'lunar-new-year': 'Chinesisches Neujahr',
    'graduation': 'Abschluss',
  },
  fr: {
    'new-year-2027': 'Nouvel An 2027',
    'diwali': 'Diwali',
    'republic-day': 'Fête de la République (26 janvier)',
    'independence-day': 'Fête de l’Indépendance',
    'holi': 'Fête de Holi',
    'eid': 'Aïd el-Fitr',
    'raksha-bandhan': 'Raksha Bandhan',
    'ganesh-chaturthi': 'Ganesh Chaturthi',
    'navratri': 'Navratri',
    'birthday': 'Joyeux Anniversaire',
    'love-romantic': 'Amour & Romance',
    'anniversary': 'Anniversaire',
    'christmas': 'Joyeux Noël',
    'friendship': 'Fête des Amis',
    'mothers-day': 'Fête des Mères',
    'fathers-day': 'Fête des Pères',
    'congratulations': 'Félicitations',
    'thank-you': 'Merci',
    'sorry': 'Désolé',
    'get-well-soon': 'Bon Rétablissement',
    'shayari-wishes': 'Poèmes & Souhaits',
    'thanksgiving': 'Action de Grâce',
    'halloween': 'Halloween',
    'fourth-of-july': '4 Juillet',
    'valentines-day': 'Saint-Valentin',
    'easter': 'Pâques',
    'hanukkah': 'Hanoucca',
    'lunar-new-year': 'Nouvel An Lunaire',
    'graduation': 'Remise de Diplôme',
  },
  es: {
    'new-year-2027': 'Año Nuevo 2027',
    'diwali': 'Diwali',
    'republic-day': 'Día de la República (26 de Enero)',
    'independence-day': 'Día de la Independencia',
    'holi': 'Festival de Holi',
    'eid': 'Eid Mubarak',
    'raksha-bandhan': 'Raksha Bandhan',
    'ganesh-chaturthi': 'Ganesh Chaturthi',
    'navratri': 'Navratri',
    'birthday': 'Feliz Cumpleaños',
    'love-romantic': 'Amor y Romance',
    'anniversary': 'Aniversario',
    'christmas': 'Feliz Navidad',
    'friendship': 'Día de la Amistad',
    'mothers-day': 'Día de las Madres',
    'fathers-day': 'Día de los Padres',
    'congratulations': 'Felicitaciones',
    'thank-you': 'Muchas Gracias',
    'sorry': 'Lo Siento',
    'get-well-soon': 'Pronta Recuperación',
    'shayari-wishes': 'Poemas y Deseos',
    'thanksgiving': 'Día de Acción de Gracias',
    'halloween': 'Halloween',
    'fourth-of-july': '4 de Julio',
    'valentines-day': 'Día de San Valentín',
    'easter': 'Pascua',
    'hanukkah': 'Janucá',
    'lunar-new-year': 'Año Nuevo Lunar',
    'graduation': 'Graduación',
  },
  pt: {
    'new-year-2027': 'Ano Novo 2027',
    'diwali': 'Diwali',
    'republic-day': 'Dia da República (26 de Janeiro)',
    'independence-day': 'Dia da Independência',
    'holi': 'Festival Holi',
    'eid': 'Eid Mubarak',
    'raksha-bandhan': 'Raksha Bandhan',
    'ganesh-chaturthi': 'Ganesh Chaturthi',
    'navratri': 'Navratri',
    'birthday': 'Feliz Aniversário',
    'love-romantic': 'Amor & Romance',
    'anniversary': 'Aniversário',
    'christmas': 'Feliz Natal',
    'friendship': 'Dia da Amizade',
    'mothers-day': 'Dia das Mães',
    'fathers-day': 'Dia dos Pais',
    'congratulations': 'Parabéns',
    'thank-you': 'Muito Obrigado',
    'sorry': 'Desculpe',
    'get-well-soon': 'Melhoras',
    'shayari-wishes': 'Poemas & Desejos',
    'thanksgiving': 'Dia de Ação de Graças',
    'halloween': 'Halloween',
    'fourth-of-july': '4 de Julho',
    'valentines-day': 'Dia dos Namorados',
    'easter': 'Páscoa',
    'hanukkah': 'Chanucá',
    'lunar-new-year': 'Ano Novo Lunar',
    'graduation': 'Formatura',
  },
  id: {
    'new-year-2027': 'Tahun Baru 2027',
    'diwali': 'Diwali',
    'republic-day': 'Hari Republik (26 Januari)',
    'independence-day': 'Hari Kemerdekaan',
    'holi': 'Festival Holi',
    'eid': 'Idul Fitri',
    'raksha-bandhan': 'Raksha Bandhan',
    'ganesh-chaturthi': 'Ganesh Chaturthi',
    'navratri': 'Navratri',
    'birthday': 'Selamat Ulang Tahun',
    'love-romantic': 'Cinta & Romantis',
    'anniversary': 'Hari Jadi',
    'christmas': 'Selamat Natal',
    'friendship': 'Hari Persahabatan',
    'mothers-day': 'Hari Ibu',
    'fathers-day': 'Hari Ayah',
    'congratulations': 'Selamat & Sukses',
    'thank-you': 'Terima Kasih',
    'sorry': 'Mohon Maaf',
    'get-well-soon': 'Semoga Lekas Sembuh',
    'shayari-wishes': 'Puisi & Harapan',
    'thanksgiving': 'Thanksgiving',
    'halloween': 'Halloween',
    'fourth-of-july': '4 Juli',
    'valentines-day': 'Hari Valentine',
    'easter': 'Paskah',
    'hanukkah': 'Hanukkah',
    'lunar-new-year': 'Tahun Baru Imlek',
    'graduation': 'Kelulusan',
  },
  ja: {
    'new-year-2027': '新年 2027',
    'diwali': 'ディワリ',
    'republic-day': '共和国記念日 (1月26日)',
    'independence-day': '独立記念日',
    'holi': 'ホーリー祭',
    'eid': 'イード・ムバラク',
    'raksha-bandhan': 'ラクシャ・バンドハン',
    'ganesh-chaturthi': 'ガネーシュ・チャトゥルティー',
    'navratri': 'ナヴラトリ',
    'birthday': 'お誕生日おめでとう',
    'love-romantic': '愛とロマンス',
    'anniversary': '記念日',
    'christmas': 'メリークリスマス',
    'friendship': '友情の日',
    'mothers-day': '母の日',
    'fathers-day': '父の日',
    'congratulations': 'おめでとうございます',
    'thank-you': 'ありがとう',
    'sorry': 'ごめんなさい',
    'get-well-soon': 'お見舞い',
    'shayari-wishes': '詩と願い事',
    'thanksgiving': '感謝祭',
    'halloween': 'ハロウィン',
    'fourth-of-july': '7月4日',
    'valentines-day': 'バレンタインデー',
    'easter': 'イースター',
    'hanukkah': 'ハヌカ',
    'lunar-new-year': '旧正月',
    'graduation': '卒業おめでとう',
  },
  zh: {
    'new-year-2027': '2027新年',
    'diwali': '排灯节',
    'republic-day': '共和国日 (1月26日)',
    'independence-day': '独立日',
    'holi': '洒红节',
    'eid': '开斋节',
    'raksha-bandhan': '兄弟姐妹节',
    'ganesh-chaturthi': '象头神节',
    'navratri': '九夜节',
    'birthday': '生日快乐',
    'love-romantic': '浪漫爱情',
    'anniversary': '纪念日',
    'christmas': '圣诞快乐',
    'friendship': '友谊日',
    'mothers-day': '母亲节',
    'fathers-day': '父亲节',
    'congratulations': '恭喜祝贺',
    'thank-you': '谢谢你',
    'sorry': '真诚致歉',
    'get-well-soon': '早日康复',
    'shayari-wishes': '祝福语与诗篇',
    'thanksgiving': '感恩节',
    'halloween': '万圣节',
    'fourth-of-july': '美国独立日',
    'valentines-day': '情人节',
    'easter': '复活节',
    'hanukkah': '光明节',
    'lunar-new-year': '农历新年',
    'graduation': '毕业季',
  },
  ar: {
    'new-year-2027': 'رأس السنة 2027',
    'diwali': 'ديوالي',
    'republic-day': 'عيد الجمهورية (26 يناير)',
    'independence-day': 'عيد الاستقلال',
    'holi': 'مهرجان هولي',
    'eid': 'عيد مبارك',
    'raksha-bandhan': 'راكشا بندان',
    'ganesh-chaturthi': 'غانيش چاتورثي',
    'navratri': 'نافرياتري',
    'birthday': 'عيد ميلاد سعيد',
    'love-romantic': 'حب ورومانسية',
    'anniversary': 'ذكرى سنوية',
    'christmas': 'عيد ميلاد مجيد',
    'friendship': 'يوم الصداقة',
    'mothers-day': 'عيد الأم',
    'fathers-day': 'عيد الأب',
    'congratulations': 'تهانينا',
    'thank-you': 'شكراً لك',
    'sorry': 'نعتذر لك',
    'get-well-soon': 'الشفاء العاجل',
    'shayari-wishes': 'أمنيات وشعر',
    'thanksgiving': 'عيد الشكر',
    'halloween': 'هالوين',
    'fourth-of-july': 'الرابع من يوليو',
    'valentines-day': 'عيد الحب',
    'easter': 'عيد الفصح',
    'hanukkah': 'عيد الأنوار',
    'lunar-new-year': 'رأس السنة الصينية',
    'graduation': 'التخرج',
  },
  it: {
    'new-year-2027': 'Capodanno 2027',
    'diwali': 'Diwali',
    'republic-day': 'Festa della Repubblica (26 gennaio)',
    'independence-day': 'Giorno dell’Indipendenza',
    'holi': 'Festa di Holi',
    'eid': 'Eid Mubarak',
    'raksha-bandhan': 'Raksha Bandhan',
    'ganesh-chaturthi': 'Ganesh Chaturthi',
    'navratri': 'Navratri',
    'birthday': 'Buon Compleanno',
    'love-romantic': 'Amore & Romanticismo',
    'anniversary': 'Anniversario',
    'christmas': 'Buon Natale',
    'friendship': 'Giornata dell’Amicizia',
    'mothers-day': 'Festa della Mamma',
    'fathers-day': 'Festa del Papà',
    'congratulations': 'Congratulazioni',
    'thank-you': 'Grazie Mille',
    'sorry': 'Scusami',
    'get-well-soon': 'Guarisci Presto',
    'shayari-wishes': 'Poesie & Auguri',
    'thanksgiving': 'Giorno del Ringraziamento',
    'halloween': 'Halloween',
    'fourth-of-july': '4 Luglio',
    'valentines-day': 'San Valentino',
    'easter': 'Buona Pasqua',
    'hanukkah': 'Hanukkah',
    'lunar-new-year': 'Capodanno Lunare',
    'graduation': 'Laurea & Diploma',
  },
  ru: {
    'new-year-2027': 'Новый Год 2027',
    'diwali': 'Дивали',
    'republic-day': 'День Республики (26 января)',
    'independence-day': 'День Независимости',
    'holi': 'Праздник Холи',
    'eid': 'Ид Мубарак',
    'raksha-bandhan': 'Ракша Бандхан',
    'ganesh-chaturthi': 'Ганеш Чатуртхи',
    'navratri': 'Навратри',
    'birthday': 'С Днем Рождения',
    'love-romantic': 'Любовь и Романтика',
    'anniversary': 'Годовщина',
    'christmas': 'С Рождеством',
    'friendship': 'День Дружбы',
    'mothers-day': 'День Матери',
    'fathers-day': 'День Отца',
    'congratulations': 'Поздравляем',
    'thank-you': 'Спасибо',
    'sorry': 'Извините',
    'get-well-soon': 'Скорейшего Выздоровления',
    'shayari-wishes': 'Стихи и Пожелания',
    'thanksgiving': 'День Благодарения',
    'halloween': 'Хэллоуин',
    'fourth-of-july': '4 Июля',
    'valentines-day': 'День Святого Валентина',
    'easter': 'Пасха',
    'hanukkah': 'Ханука',
    'lunar-new-year': 'Лунный Новый Год',
    'graduation': 'Выпускной',
  },
};

export function getLocalizedOccasionSeo(
  page: OccasionSeoPage,
  lang: Language
): ResolvedLocalizedOccasionCopy {
  if (lang === 'en') {
    return {
      badge: page.badge,
      title: page.title,
      description: page.description,
      h1: page.h1,
      subtitle: page.subtitle,
      highlights: page.highlights,
      faqs: page.faqs,
      keywords: page.keywords,
      ui: EN_OCCASION_UI,
    };
  }
  if (lang === 'hi') {
    const hiTpl = OCCASION_LOCALIZATION_TEMPLATES.hi;
    return {
      ...page.hi,
      highlights: hiTpl.highlightsFn(page.hi.badge),
      faqs: hiTpl.faqsFn(page.hi.badge),
      keywords: hiTpl.keywordsFn(page.hi.badge),
      ui: hiTpl.ui,
    };
  }
  const extra = LANG_CARD_WORD[lang];
  const tpl = OCCASION_LOCALIZATION_TEMPLATES[lang];
  const localizedBadge = LANG_OCCASION_NAMES[lang]?.[page.slug] || page.badge;
  return {
    badge: localizedBadge,
    title: `${localizedBadge} · ${extra.maker} – CopyTara`,
    description: tpl.descriptionFn(localizedBadge),
    h1: `${localizedBadge} – ${extra.maker}`,
    subtitle: tpl.subtitleFn(localizedBadge),
    highlights: tpl.highlightsFn(localizedBadge),
    faqs: tpl.faqsFn(localizedBadge),
    keywords: tpl.keywordsFn(localizedBadge),
    ui: tpl.ui,
  };
}

export const GREETING_OCCASION_PAGES: OccasionSeoPage[] = [
  {
    slug: 'new-year-2027',
    occasionId: 'new-year',
    badge: 'New Year 2027',
    title: 'Happy New Year 2027 Greeting Card Maker – CopyTara',
    description:
      'Create free animated Happy New Year 2027 greeting cards with 55+ templates, fireworks, custom photos, Hindi & English wishes, and PNG/JPG/PDF downloads.',
    h1: 'Happy New Year 2027 Greeting Card & Surprise Maker',
    subtitle:
      'Design luxury gold or neon New Year 2027 greeting cards with 55+ ready-made templates, fireworks, personal photos, voice notes, and instant QR or WhatsApp sharing.',
    keywords: [
      'happy new year 2027 greeting card maker',
      'new year 2027 wishes card online free',
      'animated new year 2027 card with photo',
      'naya saal 2027 greeting card',
      'new year 2027 shayari and wishes',
      'happy new year 2027 whatsapp status maker',
      'नव वर्ष 2027 शुभकामना कार्ड',
      'new year 2027 template editor free',
      'printable new year 2027 card pdf',
    ],
    highlights: [
      '55+ New Year 2027 editable designs across Gold, Neon, Minimal, Floral & Hindi themes',
      '1080×1350 Portrait, 1:1 Square & 9:16 WhatsApp Status Story sizes',
      'English, Hindi & Hinglish 2027 wishes and shayari library included offline',
      '100% private browser editing — download PNG, JPG, PDF, or QR share link',
    ],
    faqs: [
      {
        question: 'Can I make a Happy New Year 2027 card with my own photo for free?',
        answer:
          'Yes. Upload any photo directly in your browser, apply Heart, Circle, or Polaroid frames and warm/cool filters, and download a crisp PNG, JPG, or PDF without signing up or uploading images to a server.',
      },
      {
        question: 'How do I share my New Year 2027 surprise card on WhatsApp?',
        answer:
          'You can copy a personalized surprise link or QR code that opens as an interactive envelope, scratch card, or 3D flip card, or download the 1080×1920 Story image to post directly on WhatsApp Status.',
      },
      {
        question: 'Are Hindi and Hinglish New Year 2027 wishes included?',
        answer:
          'Yes. Open the Messages & Shayari tab to switch between English, Hindi, and Hinglish wishes, or click Shuffle Wish to generate a personalized greeting.',
      },
    ],
    hi: {
      badge: 'नव वर्ष 2027',
      title: 'Happy New Year 2027 कार्ड मेकर (हिंदी व फोटो के साथ) – CopyTara',
      description: '55+ रेडी-मेड टेम्पलेट, पटाखे, अपनी फोटो और हिंदी-अंग्रेजी शायरी के साथ फ्री Happy New Year 2027 ग्रीटिंग कार्ड बनाएं और PNG/PDF डाउनलोड करें।',
      h1: 'नव वर्ष 2027 (Happy New Year 2027) ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'आतिशबाजी, अपनी फोटो, हिंदी/हिंग्लिश शायरी और 55+ एडिटेबल टेम्पलेट्स के साथ शानदार न्यू ईयर 2027 कार्ड फ्री में बनाएं और WhatsApp पर शेयर करें।',
    },
  },
  {
    slug: 'diwali',
    occasionId: 'diwali',
    badge: 'Diwali',
    title: 'Shubh Diwali Greeting Card Maker Free (Photo & Hindi) – CopyTara',
    description:
      'Create Shubh Deepavali 2026/2027 greeting cards free with glowing diyas, fireworks, custom photo frames, Hindi & Hinglish Diwali shayari, and WhatsApp downloads.',
    h1: 'Shubh Diwali Greeting Card & Deepavali Wishes Maker',
    subtitle:
      'Share radiant festival-of-lights cards with saffron & marigold themes, fireworks animations, personal photos, and copy-ready Hindi, Hinglish, and English Diwali wishes.',
    keywords: [
      'diwali greeting card maker free',
      'happy diwali 2026 2027 greeting card',
      'shubh deepavali wishes card with name and photo',
      'diwali whatsapp status maker online',
      'diwali shayari greeting card hindi',
      'दीपावली शुभकामना कार्ड मेकर',
      'शुभ दीपावली फोटो कार्ड फ्री',
      'happy diwali ecard online free',
      'diwali card download png pdf',
    ],
    highlights: [
      'Festive Marigold, Royal Gold & Saffron Glow themes with diya & lantern stickers',
      'Hindi, Hinglish & English Deepavali wishes and Laxmi Puja greetings offline',
      'Story 9:16 export sized perfectly for WhatsApp Status & Instagram Reels',
    ],
    faqs: [
      {
        question: 'Can I write my family name and add a photo on the Diwali card?',
        answer:
          'Yes. Enter Recipient and Sender names in the Info tab, upload your family photo inside Photo Studio, and your Diwali card updates live in real time.',
      },
      {
        question: 'Are Hindi Shubh Deepavali wishes and shayari included?',
        answer:
          'Yes. Open Messages & Shayari to choose from Hindi, Hinglish, and English Diwali wishes or type your own greeting.',
      },
    ],
    hi: {
      badge: 'शुभ दीपावली',
      title: 'शुभ दीपावली (Diwali) ग्रीटिंग कार्ड मेकर फ्री – CopyTara',
      description: 'दीयों, आतिशबाजी, अपनी फोटो और हिंदी-हिंग्लिश शायरी के साथ फ्री शुभ दीपावली ग्रीटिंग कार्ड और WhatsApp स्टेटस बनाएं।',
      h1: 'शुभ दीपावली (Diwali) ग्रीटिंग कार्ड व शुभकामना स्टूडियो',
      subtitle: 'अपनी फोटो, परिवार के नाम और हिंदी-अंग्रेजी दीपावली शायरी के साथ सुंदर दिवाली कार्ड बनाएं और फ्री PNG, JPG या PDF में डाउनलोड करें।',
    },
  },
  {
    slug: 'republic-day',
    occasionId: 'republic-day',
    badge: '26 January',
    title: '26 January Republic Day Greeting Card Maker (Tricolor) – CopyTara',
    description:
      'Create free 26 January Happy Republic Day (Ganatantra Diwas) greeting cards with Indian tricolor themes, photo frames, Hindi & English wishes, and WhatsApp Story export.',
    h1: '26 January Republic Day & Ganatantra Diwas Card Maker',
    subtitle:
      'Celebrate 26 January with Indian tricolor pride templates, confetti & fireworks effects, custom photos, and heartfelt Hindi, Hinglish, and English Republic Day wishes.',
    keywords: [
      '26 january republic day greeting card maker',
      'happy republic day 2027 card with photo and name',
      'ganatantra diwas wishes card hindi',
      '26 january whatsapp status maker online',
      '26 जनवरी गणतंत्र दिवस शुभकामना कार्ड',
      'republic day poster and card maker free',
      'indian tricolor greeting card online',
      '26 jan patriotic shayari card',
    ],
    highlights: [
      'Dedicated Indian Tricolor Pride & Saffron Honor templates with 🇮🇳 flag stickers',
      '26 January Hindi, Hinglish & English Ganatantra Diwas wishes included offline',
      'Instant 9:16 WhatsApp Status, Square & printable PDF downloads with zero signup',
    ],
    faqs: [
      {
        question: 'Can I add my name and photo on a 26 January Republic Day card?',
        answer:
          'Yes. Type your name or organization in the Info tab, upload a photo inside Photo Studio, and export a crisp PNG, JPG, or printable PDF immediately.',
      },
      {
        question: 'Are Hindi 26 January Ganatantra Diwas wishes included?',
        answer:
          'Yes. Choose ready-made Hindi, Hinglish, or English Republic Day wishes in the Messages & Shayari tab with one click.',
      },
    ],
    hi: {
      badge: '26 जनवरी गणतंत्र दिवस',
      title: '26 जनवरी गणतंत्र दिवस (Republic Day) कार्ड मेकर – CopyTara',
      description: 'तिरंगा थीम, अपनी फोटो और हिंदी-अंग्रेजी शुभकामनाओं के साथ 26 जनवरी गणतंत्र दिवस ग्रीटिंग कार्ड और WhatsApp स्टेटस फ्री बनाएं।',
      h1: '26 जनवरी गणतंत्र दिवस (Republic Day) ग्रीटिंग कार्ड मेकर',
      subtitle: 'भारतीय तिरंगा थीम, अपनी फोटो, नाम और देशभक्ति शायरी के साथ 26 जनवरी का शानदार कार्ड और स्टेटस इमेज तुरंत डाउनलोड करें।',
    },
  },
  {
    slug: 'independence-day',
    occasionId: 'independence-day',
    badge: '15 August',
    title: '15 August Independence Day Greeting Card Maker Free – CopyTara',
    description:
      'Make free 15 August Happy Independence Day (Swatantrata Diwas) greeting cards with Indian tricolor styles, live fireworks, custom photos & Hindi wishes.',
    h1: '15 August Independence Day & Swatantrata Diwas Card Maker',
    subtitle:
      'Honor India’s Independence Day on 15 August with tricolor fireworks templates, custom photo frames, Hindi & English patriotic wishes, and instant PNG/PDF export.',
    keywords: [
      '15 august independence day greeting card maker',
      'happy independence day card with name and photo',
      'swatantrata diwas wishes card hindi',
      '15 august whatsapp status maker free',
      '15 अगस्त स्वतंत्रता दिवस शुभकामना कार्ड',
      'indian independence day ecard online',
      'tiranga greeting card maker with photo',
      '15 aug patriotic shayari card',
    ],
    highlights: [
      'Tricolor Pride & Saffron palettes with live fireworks & 🇮🇳 stickers',
      '15 August Swatantrata Diwas wishes in Hindi, Hinglish & English',
      'Download high-res 9:16 WhatsApp Story, Portrait PNG, or printable PDF',
    ],
    faqs: [
      {
        question: 'How do I create a 15 August card with my photo for WhatsApp Status?',
        answer:
          'Pick a 15 August template, set Canvas Aspect to Story 9:16 in Design & Effects, add your photo in Photo Studio, and click Download PNG.',
      },
      {
        question: 'Can I customize 15 August cards for schools or offices?',
        answer:
          'Yes. Add your school, team, or sender name and print crisp high-resolution PDF cards or share QR links directly.',
      },
    ],
    hi: {
      badge: '15 अगस्त स्वतंत्रता दिवस',
      title: '15 अगस्त स्वतंत्रता दिवस (Independence Day) कार्ड मेकर – CopyTara',
      description: 'तिरंगा थीम, पटाखे, अपनी फोटो और हिंदी देशभक्ति शायरी के साथ 15 अगस्त स्वतंत्रता दिवस कार्ड और WhatsApp स्टेटस फ्री बनाएं।',
      h1: '15 अगस्त स्वतंत्रता दिवस (Independence Day) ग्रीटिंग कार्ड मेकर',
      subtitle: 'अपनी फोटो, नाम और तिरंगा इफेक्ट्स के साथ 15 अगस्त स्वतंत्रता दिवस के लिए शानदार ग्रीटिंग कार्ड और WhatsApp स्टेटस बनाएं।',
    },
  },
  {
    slug: 'holi',
    occasionId: 'holi',
    badge: 'Holi',
    title: 'Happy Holi Greeting Card Maker Free (Hindi & Photo) – CopyTara',
    description:
      'Make colorful Happy Holi greeting cards free with confetti bursts, vibrant gradients, custom photos, Hindi & Hinglish Holi shayari, and instant WhatsApp sharing.',
    h1: 'Happy Holi Greeting Card & Color Celebration Studio',
    subtitle:
      'Send joyful splashes of color with vibrant Holi card templates, playful confetti animations, personal photos, and copy-ready Holi wishes in Hindi and English.',
    keywords: [
      'happy holi greeting card maker',
      'holi wishes card with name and photo',
      'holi shayari greeting card online',
      'holi whatsapp status maker free',
      'होली शुभकामना कार्ड मेकर हिंदी',
      'rang barse holi card with photo',
      'happy holi ecard free download',
    ],
    highlights: [
      'Vibrant gradients & festive confetti burst animations',
      'Hindi, Hinglish & English Holi wishes and shayari',
      'Zero signup & instant PNG/JPG/PDF downloads',
    ],
    faqs: [
      {
        question: 'How can I send my Holi card quickly to friends?',
        answer:
          'Use the Share & QR button to copy the interactive link, open WhatsApp directly, or download a PNG/JPG card.',
      },
    ],
    hi: {
      badge: 'होली शुभकामनाएं',
      title: 'Happy Holi ग्रीटिंग कार्ड मेकर (फोटो और हिंदी शायरी) – CopyTara',
      description: 'रंगों भरी थीम, अपनी फोटो और हिंदी-हिंग्लिश होली शायरी के साथ फ्री Happy Holi ग्रीटिंग कार्ड और WhatsApp स्टेटस बनाएं।',
      h1: 'Happy Holi ग्रीटिंग कार्ड और रंगोत्सव स्टूडियो',
      subtitle: 'रंग-बिरंगे इफेक्ट्स, अपनी फोटो और मजेदार होली शायरी के साथ तुरंत ग्रीटिंग कार्ड बनाएं और WhatsApp पर भेजें।',
    },
  },
  {
    slug: 'eid',
    occasionId: 'eid',
    badge: 'Eid Mubarak',
    title: 'Eid Mubarak Greeting Card Maker Online Free (Photo & Name) – CopyTara',
    description:
      'Design elegant Eid Mubarak greeting cards with emerald & gold themes, crescent moon stickers, starry animations, personal photos, and instant QR or WhatsApp sharing.',
    h1: 'Eid Mubarak Greeting Card & Blessings Maker',
    subtitle:
      'Craft graceful emerald and royal gold Eid Mubarak cards adorned with crescent moons, lantern stickers, family photos, and warm wishes.',
    keywords: [
      'eid mubarak greeting card maker',
      'eid card online free with name and photo',
      'eid mubarak wishes card download',
      'chaand mubarak whatsapp status maker',
      'ईद मुबारक ग्रीटिंग कार्ड मेकर',
      'eid ul fitr eid ul adha ecard free',
      'eid mubarak shayari card online',
    ],
    highlights: [
      'Emerald Luxe & Royal Gold palettes with crescent moon & lantern stickers',
      'Starry night particle animation and envelope reveal',
      'Export crisp PNG, JPG, PDF, or share link with QR code',
    ],
    faqs: [
      {
        question: 'Are Eid cards free to download without watermarks blocking the design?',
        answer:
          'Yes. Every export is 100% free with zero signup and clean, balanced typography.',
      },
    ],
    hi: {
      badge: 'ईद मुबारक',
      title: 'ईद मुबारक (Eid Mubarak) ग्रीटिंग कार्ड मेकर फ्री – CopyTara',
      description: 'चांद-सितारों, एमराल्ड गोल्ड थीम और अपनी फोटो व नाम के साथ खूबसूरत ईद मुबारक ग्रीटिंग कार्ड फ्री में बनाएं।',
      h1: 'ईद मुबारक ग्रीटिंग कार्ड व शुभकामना स्टूडियो',
      subtitle: 'चांद और लालटेन स्टिकर, अपनी फोटो और दुआओं के साथ ईद मुबारक कार्ड बनाएं और WhatsApp या PDF में शेयर करें।',
    },
  },
  {
    slug: 'raksha-bandhan',
    occasionId: 'raksha-bandhan',
    badge: 'Raksha Bandhan',
    title: 'Happy Raksha Bandhan Greeting Card Maker (Rakhi Wishes) – CopyTara',
    description:
      'Create free Raksha Bandhan greeting cards with rakhi stickers, sibling photo frames, Hindi & Hinglish Rakhi shayari, gift reveals, and instant WhatsApp downloads.',
    h1: 'Happy Raksha Bandhan & Rakhi Greeting Card Studio',
    subtitle:
      'Celebrate the special brother-sister bond with marigold & rose Rakhi templates, Polaroid sibling photos, gift box reveals, and heartfelt Hindi wishes.',
    keywords: [
      'raksha bandhan greeting card maker free',
      'happy rakhi card with photo and name',
      'raksha bandhan wishes card hindi',
      'rakhi whatsapp status maker online',
      'रक्षाबंधन शुभकामना कार्ड मेकर',
      'bhai behan shayari greeting card',
      'rakhi gift surprise card link',
    ],
    highlights: [
      'Festive Marigold & Classic Rose themes with 🪢 Rakhi stickers',
      'Interactive Gift Box & Envelope reveal modes for sibling surprises',
      'Hindi, Hinglish & English Raksha Bandhan wishes ready offline',
    ],
    faqs: [
      {
        question: 'Can I attach a secret gift voucher link inside my Raksha Bandhan card?',
        answer:
          'Yes. Select Link / Code in the Info tab and switch Reveal Mode to Gift Box so your sibling unwraps a surprise link.',
      },
    ],
    hi: {
      badge: 'रक्षाबंधन',
      title: 'रक्षाबंधन (Raksha Bandhan) ग्रीटिंग कार्ड मेकर फ्री – CopyTara',
      description: 'राखी स्टिकर, भाई-बहन की फोटो और हिंदी शायरी के साथ फ्री रक्षाबंधन ग्रीटिंग कार्ड व गिफ्ट सरप्राइज लिंक बनाएं।',
      h1: 'रक्षाबंधन (Raksha Bandhan) ग्रीटिंग कार्ड व शुभकामना स्टूडियो',
      subtitle: 'भाई-बहन के प्यारे रिश्ते के लिए राखी थीम, फोटो फ्रेम और हिंदी शुभकामनाओं वाला सुंदर कार्ड तुरंत बनाएं।',
    },
  },
  {
    slug: 'ganesh-chaturthi',
    occasionId: 'ganesh-chaturthi',
    badge: 'Ganesh Chaturthi',
    title: 'Happy Ganesh Chaturthi Greeting Card Maker Free – CopyTara',
    description:
      'Make auspicious Ganesh Chaturthi greeting cards online free with saffron & gold themes, Ganpati Bappa Morya wishes in Hindi & English, and WhatsApp exports.',
    h1: 'Ganesh Chaturthi & Ganpati Bappa Morya Card Maker',
    subtitle:
      'Design radiant saffron and royal gold Ganesh Chaturthi cards with flower petals, custom family names, Hindi blessings, and printable PDF downloads.',
    keywords: [
      'ganesh chaturthi greeting card maker',
      'ganpati bappa morya wishes card free',
      'ganesh chaturthi card with photo and name',
      'गणेश चतुर्थी शुभकामना कार्ड मेकर',
      'ganesh chaturthi whatsapp status online',
      'marathi hindi ganesh festival ecard',
    ],
    highlights: [
      'Saffron Glow & Royal Gold templates with 🕉️ and diya stickers',
      'Hindi & English Ganpati Bappa Morya wishes included offline',
      'Export WhatsApp Story 9:16, PNG, JPG, or printable PDF',
    ],
    faqs: [
      {
        question: 'Can I share a Ganesh Chaturthi invitation or greeting card on WhatsApp?',
        answer:
          'Yes. Customize the subtitle, date, and family name in the Info tab, then download a crisp image or copy the interactive share link.',
      },
    ],
    hi: {
      badge: 'गणेश चतुर्थी',
      title: 'गणेश चतुर्थी (Ganesh Chaturthi) ग्रीटिंग कार्ड मेकर – CopyTara',
      description: 'गणपति बप्पा मोरया शुभकामनाओं, केसरिया थीम और अपनी फोटो के साथ फ्री गणेश चतुर्थी ग्रीटिंग कार्ड बनाएं।',
      h1: 'गणेश चतुर्थी (Ganpati Bappa Morya) ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'केसरिया व गोल्डन थीम, परिवार के नाम और हिंदी शुभकामनाओं के साथ शुभ गणेश चतुर्थी कार्ड फ्री में बनाएं।',
    },
  },
  {
    slug: 'navratri',
    occasionId: 'navratri',
    badge: 'Navratri',
    title: 'Shubh Navratri & Dussehra Greeting Card Maker Free – CopyTara',
    description:
      'Create vibrant Shubh Navratri, Durga Puja & Dussehra greeting cards with crimson & marigold themes, custom photos, Hindi wishes, and WhatsApp downloads.',
    h1: 'Shubh Navratri, Durga Puja & Dussehra Card Maker',
    subtitle:
      'Send festive blessings across all nine nights of Navratri and Dussehra with glowing diya themes, custom family photos, and Hindi/English greetings.',
    keywords: [
      'shubh navratri greeting card maker',
      'navratri wishes card with photo and name',
      'durga puja dussehra card maker free',
      'नवरात्रि शुभकामना कार्ड मेकर हिंदी',
      'happy navratri whatsapp status maker',
      'garba invitation card maker online',
    ],
    highlights: [
      'Crimson Lantern & Marigold palettes with glowing sparkles and diyas',
      'Suitable for Navratri, Garba invites, Durga Puja & Dussehra wishes',
      'Instant PNG, JPG, PDF, and QR code sharing',
    ],
    faqs: [
      {
        question: 'Can I make Garba night invites or Vijayadashami cards here?',
        answer:
          'Yes. Edit the badge, date, and custom message in the Info tab to turn any Navratri template into a Garba invite or Dussehra greeting.',
      },
    ],
    hi: {
      badge: 'शुभ नवरात्रि',
      title: 'शुभ नवरात्रि और दशहरा ग्रीटिंग कार्ड मेकर फ्री – CopyTara',
      description: 'माँ दुर्गा के पावन पर्व नवरात्रि, दुर्गा पूजा और दशहरा के लिए फोटो व हिंदी शायरी के साथ फ्री ग्रीटिंग कार्ड बनाएं।',
      h1: 'शुभ नवरात्रि, दुर्गा पूजा व दशहरा ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'नवरात्रि व गरबा इनवाइट के लिए सुंदर थीम, परिवार का नाम और हिंदी शुभकामना कार्ड तुरंत बनाएं।',
    },
  },
  {
    slug: 'birthday',
    occasionId: 'birthday',
    badge: 'Birthday',
    title: 'Free Birthday Greeting Card Maker with Photo & Music – CopyTara',
    description:
      'Make animated birthday greeting cards online free with photo frames, confetti effects, scratch-to-reveal wishes, quiz surprises, voice messages & PDF download.',
    h1: 'Birthday Greeting Card & Interactive Surprise Maker',
    subtitle:
      'Surprise friends, family, or partners with animated birthday envelopes, scratch-off wishes, quiz unlocks, photo collages, voice notes, and printable PDF cards.',
    keywords: [
      'birthday greeting card maker free',
      'happy birthday card with photo and name',
      'animated birthday surprise link',
      'janamdin mubarak card maker',
      'जन्मदिन शुभकामना कार्ड मेकर',
      'birthday whatsapp status card online',
      'scratch to reveal birthday card free',
      'printable birthday card pdf maker',
    ],
    highlights: [
      'Interactive Envelope, Gift Box, Scratch Card, Quiz & 3D Flip reveal modes',
      'Warm, funny, emotional & Hinglish birthday messages ready in 1 click',
      'Optional microphone voice note previewed locally in browser',
    ],
    faqs: [
      {
        question: 'Can I add a secret gift code or scratch surprise to a birthday card?',
        answer:
          'Yes. Choose Link / Code in the Info tab for vouchers or secret gift links, and switch Reveal Mode to Scratch-to-Reveal or Gift Box in Surprise & Audio.',
      },
      {
        question: 'Can I print the birthday card as a PDF?',
        answer:
          'Yes. Click Download PDF to export a crisp, print-ready high-resolution PDF generated directly in your browser.',
      },
    ],
    hi: {
      badge: 'जन्मदिन मुबारक',
      title: 'जन्मदिन (Birthday) ग्रीटिंग कार्ड मेकर फोटो व नाम के साथ – CopyTara',
      description: 'अपनी फोटो, केक स्टिकर, वॉयस मैसेज और स्क्रैच सरप्राइज के साथ फ्री Happy Birthday ग्रीटिंग कार्ड बनाएं और PDF/PNG डाउनलोड करें।',
      h1: 'जन्मदिन (Happy Birthday) ग्रीटिंग कार्ड व सरप्राइज मेकर',
      subtitle: 'दोस्तों और परिवार के लिए फोटो, हिंदी-अंग्रेजी शायरी, क्विज़ लॉक और एनिमेटेड कन्फेटी के साथ शानदार बर्थडे कार्ड बनाएं।',
    },
  },
  {
    slug: 'love-romantic',
    occasionId: 'love',
    badge: 'Romance',
    title: 'Romantic & Love Greeting Card Maker Free – CopyTara',
    description:
      'Design romantic love cards with floating hearts, Polaroid photo frames, Hindi & English love shayari, secret code lock, and instant share links.',
    h1: 'Romantic Love Greeting Card & Secret Message Studio',
    subtitle:
      'Craft heartfelt digital love notes with rose themes, floating hearts, Polaroid frames, romantic shayari, and optional secret-code unlock.',
    keywords: [
      'romantic greeting card maker free',
      'love card online with photo',
      'secret love message link generator',
      'hindi love shayari greeting card',
      'i love you card maker online',
      'प्यार भरी शायरी कार्ड मेकर',
      'romantic anniversary birthday love card',
    ],
    highlights: [
      'Floating hearts & flower petals animations with soft pastel & rose themes',
      'Heart & Polaroid photo frames with before/after filter preview',
      'Lock your card with a Secret Code so only your partner can open it',
    ],
    faqs: [
      {
        question: 'How does Secret Code unlock work on love cards?',
        answer:
          'Set any word or anniversary date as your secret code in Surprise & Audio. When your recipient opens the share link, they enter the code to unlock the card.',
      },
      {
        question: 'Do my private photos stay safe?',
        answer:
          'Yes. Photos stay inside your own browser memory and local device drafts. CopyTara never uploads personal photos to any server.',
      },
    ],
    hi: {
      badge: 'रोमांटिक लव कार्ड',
      title: 'रोमांटिक लव (Love) व सीक्रेट मैसेज कार्ड मेकर फ्री – CopyTara',
      description: 'दिल वाले फोटो फ्रेम, हिंदी लव शायरी और सीक्रेट पासकोड लॉक के साथ फ्री रोमांटिक ग्रीटिंग कार्ड बनाएं।',
      h1: 'रोमांटिक लव ग्रीटिंग कार्ड व सीक्रेट शायरी स्टूडियो',
      subtitle: 'पार्टनर के लिए रोज़ थीम, पोलरॉइड फोटो फ्रेम और सीक्रेट कोड अनलॉक के साथ खास डिजिटल लव लेटर बनाएं।',
    },
  },
  {
    slug: 'anniversary',
    occasionId: 'anniversary',
    badge: 'Anniversary',
    title: 'Anniversary Greeting Card Maker Online Free – CopyTara',
    description:
      'Create elegant wedding & couple anniversary cards with royal gold styles, custom dates, Polaroid photo frames, Hindi & English wishes, and shareable QR links.',
    h1: 'Anniversary Greeting Card & Milestone Studio',
    subtitle:
      'Celebrate years together with champagne gold designs, couple photo frames, custom milestone dates, and heartfelt anniversary wishes.',
    keywords: [
      'anniversary greeting card maker',
      'happy anniversary card with photo and date',
      'wedding anniversary wishes card free',
      'marriage anniversary card hindi shayari',
      'शादी की सालगिरह कार्ड मेकर',
      'couple anniversary ecard pdf download',
    ],
    highlights: [
      'Optional milestone date & year badge right on the envelope',
      'Royal Champagne, Emerald Luxe & Classic Rose templates',
      'Instant PNG, JPG, PDF, and QR code export',
    ],
    faqs: [
      {
        question: 'Can I include our anniversary date on the card?',
        answer:
          'Yes. Enter your milestone year or date in the Info tab to display it cleanly inside both the live preview and exported card.',
      },
    ],
    hi: {
      badge: 'सालगिरह मुबारक',
      title: 'शादी की सालगिरह (Anniversary) कार्ड मेकर फोटो के साथ – CopyTara',
      description: 'रॉयल गोल्ड थीम, कपल फोटो फ्रेम और तारीख के साथ शादी की सालगिरह (Anniversary) का ग्रीटिंग कार्ड फ्री बनाएं।',
      h1: 'शादी की सालगिरह (Anniversary) ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'अपने खास माइलस्टोन की तारीख, कपल फोटो और प्यारे संदेशों के साथ यादगार एनिवर्सरी कार्ड बनाएं।',
    },
  },
  {
    slug: 'christmas',
    occasionId: 'christmas',
    badge: 'Christmas',
    title: 'Merry Christmas Greeting Card Maker with Snow – CopyTara',
    description:
      'Create Merry Christmas greeting cards with falling snow animation, winter themes, family photos, and printable PDF & shareable links.',
    h1: 'Merry Christmas & Holiday Card Maker',
    subtitle:
      'Spread cozy winter cheer with falling snow effects, Polaroid family photo frames, festive stickers, and printable holiday cards.',
    keywords: [
      'christmas greeting card maker free',
      'animated christmas card with snow',
      'merry christmas printable pdf card',
      'family photo christmas card online',
      'xmas ecard maker no signup',
      'क्रिसमस ग्रीटिंग कार्ड मेकर फ्री',
    ],
    highlights: [
      'Gentle falling snow effect respecting reduced-motion settings',
      'Winter Snow & Cozy Paper templates with holiday tree & gift stickers',
      'Printable PDF & high-res PNG downloads',
    ],
    faqs: [
      {
        question: 'Can I print my Christmas card at home?',
        answer:
          'Yes. Click Download PDF to save a clean, high-resolution PDF file ready for home or local shop printing.',
      },
    ],
    hi: {
      badge: 'मैरी क्रिसमस',
      title: 'मैरी क्रिसमस (Merry Christmas) कार्ड मेकर स्नो इफेक्ट के साथ – CopyTara',
      description: 'स्नोफॉल एनिमेशन, फैमिली फोटो फ्रेम और प्रिंटेबल PDF के साथ फ्री Merry Christmas ग्रीटिंग कार्ड बनाएं।',
      h1: 'मैरी क्रिसमस (Merry Christmas) ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'गिरती बर्फ के एनिमेशन, क्रिसमस ट्री स्टिकर्स और फैमिली फोटो के साथ सुंदर हॉलिडे कार्ड तैयार करें।',
    },
  },
  {
    slug: 'friendship',
    occasionId: 'friendship',
    badge: 'Friendship',
    title: 'Friendship Day & Best Friend Card Maker – CopyTara',
    description:
      'Make funny or heartfelt best friend greeting cards with Hinglish dosti shayari, Polaroid photo frames, quiz unlocks, and scratch-to-reveal surprises.',
    h1: 'Friendship & Bestie Greeting Card Studio',
    subtitle:
      'Celebrate your best friends with funny captions, Hinglish dosti messages, Polaroid snapshots, and interactive scratch surprises.',
    keywords: [
      'friendship day greeting card maker',
      'best friend card with photo free',
      'dosti shayari card maker',
      'funny bestie greeting card online',
      'दोस्ती शायरी कार्ड मेकर',
    ],
    highlights: [
      'Funny, warm & Hinglish dosti message library',
      'Polaroid photo frame & floating decorative stickers',
      'Instant WhatsApp share link & QR code',
    ],
    faqs: [
      {
        question: 'Can I customize text fonts and sticker placement?',
        answer:
          'Yes. Add floating stickers in Design & Effects and drag, scale, or remove them freely right on the card preview.',
      },
    ],
    hi: {
      badge: 'फ्रेंडशिप डे',
      title: 'फ्रेंडशिप डे और बेस्ट फ्रेंड (Dosti) कार्ड मेकर – CopyTara',
      description: 'बेस्ट फ्रेंड की फोटो, मजेदार कैप्शन और हिंदी-हिंग्लिश दोस्ती शायरी के साथ फ्री फ्रेंडशिप कार्ड बनाएं।',
      h1: 'बेस्ट फ्रेंड व दोस्ती ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'पोलरॉइड फोटो फ्रेम, क्विज़ सरप्राइज और मजेदार दोस्ती शायरी के साथ अपने यार के लिए खास कार्ड बनाएं।',
    },
  },
  {
    slug: 'mothers-day',
    occasionId: 'mothers-day',
    badge: "Mother's Day",
    title: "Mother's Day Greeting Card Maker Free – CopyTara",
    description:
      "Create a heartfelt Mother's Day card with floral pastel themes, family photo frames, flower petals animation, voice notes, and printable PDF download.",
    h1: "Mother's Day Greeting Card & Gratitude Studio",
    subtitle:
      'Design a gentle, loving tribute for Mom with pastel floral styles, floating petals, family photos, and heartfelt messages.',
    keywords: [
      'mothers day greeting card maker free',
      'card for mom with photo online',
      'mothers day printable card pdf',
      'happy mothers day wishes hindi',
      'मदर्स डे ग्रीटिंग कार्ड मेकर',
    ],
    highlights: [
      'Pastel Blush & Botanical Sage floral designs',
      'Heart & Polaroid photo frames with warm filters',
      'Printable PDF & instant WhatsApp link',
    ],
    faqs: [
      {
        question: 'Can I record a voice note for Mom in the browser?',
        answer:
          'Yes. Use the Surprise & Audio tab to record a local microphone voice greeting and preview it right inside the card.',
      },
    ],
    hi: {
      badge: 'मदर्स डे',
      title: "मदर्स डे (Mother's Day) ग्रीटिंग कार्ड मेकर फ्री – CopyTara",
      description: 'फूलों वाली थीम, फैमिली फोटो और दिल छू लेने वाले संदेशों के साथ माँ के लिए फ्री Mother’s Day कार्ड बनाएं।',
      h1: "मदर्स डे (Mother's Day) ग्रीटिंग कार्ड स्टूडियो",
      subtitle: 'पेस्टल फ्लोरल डिजाइन, वॉयस मैसेज और फोटो फ्रेम के साथ माँ के लिए प्यार भरा कार्ड तुरंत बनाएं।',
    },
  },
  {
    slug: 'fathers-day',
    occasionId: 'fathers-day',
    badge: "Father's Day",
    title: "Father's Day Greeting Card Maker Free – CopyTara",
    description:
      "Design a classy Father's Day greeting card with minimal editorial or noir themes, custom photos, gratitude notes, and printable PDF export.",
    h1: "Father's Day Greeting Card & Appreciation Studio",
    subtitle:
      'Honor Dad with clean editorial typography, classic frames, warm appreciation notes, and instant print or digital sharing.',
    keywords: [
      'fathers day greeting card maker free',
      'fathers day card with photo and message',
      'card for dad printable pdf',
      'happy fathers day wishes hindi',
      'फादर्स डे ग्रीटिंग कार्ड मेकर',
    ],
    highlights: [
      'Midnight Indigo, Royal Champagne & Minimal Editorial styles',
      'Heartfelt & formal messages for Dad included offline',
      'Instant PNG, JPG, and PDF downloads',
    ],
    faqs: [
      {
        question: 'Is any account required to create a Father’s Day card?',
        answer:
          'No. Everything runs locally in your browser with zero login or subscription.',
      },
    ],
    hi: {
      badge: 'फादर्स डे',
      title: "फादर्स डे (Father's Day) ग्रीटिंग कार्ड मेकर फ्री – CopyTara",
      description: 'क्लासिक डिजाइन, फैमिली फोटो और सम्मान भरे संदेशों के साथ पापा के लिए फ्री Father’s Day कार्ड बनाएं।',
      h1: "फादर्स डे (Father's Day) ग्रीटिंग कार्ड स्टूडियो",
      subtitle: 'रॉयल थीम, फोटो फ्रेम और हिंदी-अंग्रेजी शुभकामनाओं के साथ पापा के लिए खास डिजिटल या प्रिंटेबल कार्ड बनाएं।',
    },
  },
  {
    slug: 'congratulations',
    occasionId: 'congratulations',
    badge: 'Congratulations',
    title: 'Congratulations Greeting Card Maker Free – CopyTara',
    description:
      'Celebrate graduations, promotions, new jobs, or weddings with animated Congratulations cards, confetti bursts, custom badges, and instant share links.',
    h1: 'Congratulations & Milestone Greeting Card Maker',
    subtitle:
      'Applaud big wins with celebratory confetti, bold milestone badges, and inspiring messages for career, study, or life moments.',
    keywords: [
      'congratulations greeting card maker',
      'congrats card online free',
      'promotion new job greeting card',
      'badhai ho card maker hindi',
      'बधाई ग्रीटिंग कार्ड मेकर',
    ],
    highlights: [
      'Custom milestone badge and date display on every card',
      'Formal, warm & casual Hinglish congratulation wishes',
      'Landscape, Portrait, Square & Story canvas presets',
    ],
    faqs: [
      {
        question: 'Can I use Congratulations cards for team or colleague wins?',
        answer:
          'Yes. Filter wishes by Formal tone in Messages & Shayari for clean workplace-ready congratulations.',
      },
    ],
    hi: {
      badge: 'बधाई कार्ड',
      title: 'बधाई (Congratulations) ग्रीटिंग कार्ड मेकर फ्री – CopyTara',
      description: 'नई नौकरी, प्रमोशन, परीक्षा या बड़ी सफलता पर कन्फेटी इफेक्ट्स के साथ फ्री Congratulations ग्रीटिंग कार्ड बनाएं।',
      h1: 'बधाई (Congratulations) ग्रीटिंग कार्ड व माइलस्टोन स्टूडियो',
      subtitle: 'गोल्डन थीम, कन्फेटी और फॉर्मल व कैजुअल बधाई संदेशों के साथ तुरंत डिजिटल या प्रिंट कार्ड बनाएं।',
    },
  },
  {
    slug: 'thank-you',
    occasionId: 'thank-you',
    badge: 'Thank You',
    title: 'Free Thank You Greeting Card Maker Online – CopyTara',
    description:
      'Write and design thoughtful Thank You cards with minimal or botanical themes, personal notes, QR codes, and printable PDF export.',
    h1: 'Thank You & Appreciation Card Maker',
    subtitle:
      'Express sincere gratitude to mentors, friends, teachers, or clients with clean editorial cards, warm notes, and effortless sharing.',
    keywords: [
      'thank you greeting card maker free',
      'thank you card online with name',
      'appreciation card pdf download',
      'dhanyawad card maker hindi',
      'धन्यवाद ग्रीटिंग कार्ड मेकर',
    ],
    highlights: [
      'Minimal Editorial, Botanical Sage & Paper Craft templates',
      'Polite formal & warm personal gratitude wishes',
      'Instant PNG, JPG, PDF, and QR code sharing',
    ],
    faqs: [
      {
        question: 'Can I save drafts and come back later?',
        answer:
          'Yes. CopyTara auto-saves your latest work locally and lets you store multiple named drafts inside your browser.',
      },
    ],
    hi: {
      badge: 'धन्यवाद कार्ड',
      title: 'धन्यवाद (Thank You) ग्रीटिंग कार्ड मेकर ऑनलाइन फ्री – CopyTara',
      description: 'टीचर, दोस्त, मेंटर या क्लाइंट के लिए मिनिमल व बोटैनिकल थीम वाला फ्री Thank You ग्रीटिंग कार्ड बनाएं।',
      h1: 'धन्यवाद (Thank You) व आभार ग्रीटिंग कार्ड मेकर',
      subtitle: 'साफ-सुथरे एडिटोरियल डिजाइन और दिल से लिखे आभार संदेश के साथ डिजिटल या PDF थैंक यू कार्ड डाउनलोड करें।',
    },
  },
  {
    slug: 'sorry',
    occasionId: 'sorry',
    badge: 'Sorry',
    title: 'Heartfelt Sorry & Apology Greeting Card Maker Free – CopyTara',
    description:
      'Make sincere Sorry & Apology greeting cards online free with gentle paper craft themes, Hinglish & Hindi apology notes, and private share links.',
    h1: 'Sincere Sorry & Apology Greeting Card Studio',
    subtitle:
      'Mend misunderstandings gently with thoughtful paper-craft cards, calm petals animations, heartfelt Hindi/English apologies, and private surprise links.',
    keywords: [
      'sorry greeting card maker free',
      'i am sorry card online with name',
      'apology ecard maker no signup',
      'dil se sorry card hindi hinglish',
      'माफी ग्रीटिंग कार्ड मेकर',
    ],
    highlights: [
      'Warm Paper Craft & Soft Rose designs tailored for sincere notes',
      'Heartfelt English & Hinglish apology wishes included offline',
      'Optional Secret Code unlock so only your recipient sees your message',
    ],
    faqs: [
      {
        question: 'Can I share a Sorry card privately without posting publicly?',
        answer:
          'Yes. Copy your direct link or lock it with a Secret Code—CopyTara never publishes or stores private messages on a server.',
      },
    ],
    hi: {
      badge: 'दिल से सॉरी',
      title: 'सॉरी (Sorry & Apology) ग्रीटिंग कार्ड मेकर फ्री – CopyTara',
      description: 'दिल से माफी मांगने और रिश्तों को जोड़ने के लिए हिंदी-हिंग्लिश संदेशों वाला फ्री Sorry ग्रीटिंग कार्ड बनाएं।',
      h1: 'सॉरी (Sorry) व माफी ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'शांत पेपर-क्राफ्ट थीम और सच्चे शब्दों के साथ खास सॉरी कार्ड बनाकर प्राइवेट लिंक या PNG से भेजें।',
    },
  },
  {
    slug: 'get-well-soon',
    occasionId: 'get-well',
    badge: 'Get Well Soon',
    title: 'Free Get Well Soon Greeting Card Maker Online – CopyTara',
    description:
      'Send warm Get Well Soon greeting cards online free with botanical sunshine themes, uplifting recovery wishes, custom photos, and printable PDF downloads.',
    h1: 'Get Well Soon & Warm Recovery Card Studio',
    subtitle:
      'Brighten someone’s recovery day with calm sage & sunshine designs, gentle messages in Hindi and English, and print-ready or instant WhatsApp cards.',
    keywords: [
      'get well soon greeting card maker free',
      'speedy recovery ecard online',
      'get well soon card with photo pdf',
      'jaldi theek ho jao card hindi',
      'जल्दी ठीक हो जाओ ग्रीटिंग कार्ड',
    ],
    highlights: [
      'Botanical Sage & Calm Sunshine color palettes',
      'Warm recovery wishes in English & Hinglish included',
      'Download printable PDF or send a thoughtful digital card',
    ],
    faqs: [
      {
        question: 'Can multiple family members sign or personalize a Get Well Soon card?',
        answer:
          'Yes. Type all family names inside the Sender field and customize your warm recovery note in seconds.',
      },
    ],
    hi: {
      badge: 'जल्दी ठीक हो जाएं',
      title: 'Get Well Soon ग्रीटिंग कार्ड मेकर ऑनलाइन फ्री – CopyTara',
      description: 'अपनों के जल्द स्वस्थ होने की कामना के लिए शांत बोटैनिकल थीम और हिंदी-अंग्रेजी संदेशों वाला कार्ड फ्री बनाएं।',
      h1: 'Get Well Soon ग्रीटिंग कार्ड व शुभकामना स्टूडियो',
      subtitle: 'हल्के सूरजमुखी और प्रकृति थीम के साथ प्यार भरा रिकवरी संदेश भेजें और तुरंत PNG या PDF डाउनलोड करें।',
    },
  },
  {
    slug: 'shayari-wishes',
    occasionId: 'love',
    badge: 'Shayari',
    title: 'Hindi & Hinglish Shayari Greeting Card Maker – CopyTara',
    description:
      'Create stylish Hindi & Hinglish Shayari greeting cards for Love, New Year 2027, Birthday, Diwali & Friendship with offline shayari library and photo frames.',
    h1: 'Hindi & Hinglish Shayari Greeting Card Studio',
    subtitle:
      'Pair poetic Hindi and Hinglish shayari with custom photo frames, sunset or royal gold designs, and instant WhatsApp status downloads.',
    keywords: [
      'hindi shayari greeting card maker',
      'hinglish shayari card online',
      'shayari photo card maker free',
      'हिंदी शायरी फोटो कार्ड मेकर',
      'dosti love birthday shayari card',
      'whatsapp status shayari maker online',
    ],
    highlights: [
      'Curated offline Hindi, Hinglish & English shayari library',
      'One-click recipient name insertion inside every shayari',
      '9:16 Story & 1:1 Square exports ready for WhatsApp & Instagram',
    ],
    faqs: [
      {
        question: 'Do I need an internet API or AI key for shayari?',
        answer:
          'No. The shayari and wish generator works 100% offline using CopyTara’s built-in multilingual library.',
      },
    ],
    hi: {
      badge: 'हिंदी व हिंग्लिश शायरी',
      title: 'हिंदी व हिंग्लिश शायरी फोटो कार्ड मेकर फ्री – CopyTara',
      description: 'लव, दोस्ती, जन्मदिन, दिवाली और न्यू ईयर 2027 के लिए अपनी फोटो व नाम के साथ हिंदी शायरी कार्ड फ्री बनाएं।',
      h1: 'हिंदी व हिंग्लिश शायरी ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'अपनी पसंदीदा शायरी चुनें, नाम और फोटो जोड़ें, और 9:16 WhatsApp स्टेटस या HD कार्ड एक क्लिक में डाउनलोड करें।',
    },
  },
  {
    slug: 'thanksgiving',
    occasionId: 'thanksgiving',
    badge: 'Thanksgiving',
    title: 'Free Thanksgiving Greeting Card Maker (USA Harvest) – CopyTara',
    description:
      'Design warm Thanksgiving greeting cards online free with autumn harvest themes, family photos, gratitude notes, and printable PDF or QR share links.',
    h1: 'Thanksgiving Greeting Card & Gratitude Studio',
    subtitle:
      'Share warm harvest blessings and heartfelt gratitude with autumn-themed Thanksgiving cards, family Polaroid frames, and instant printable PDFs.',
    keywords: [
      'thanksgiving greeting card maker free',
      'happy thanksgiving ecard online',
      'printable thanksgiving gratitude card',
      'thanksgiving dinner card with family photo',
      'usa thanksgiving card maker no signup',
    ],
    highlights: [
      'Warm Autumn Harvest & Craft Paper templates with turkey & leaf stickers',
      'Personalize recipient and family names with zero login',
      'Export print-ready PDF, PNG, JPG, or share interactive links worldwide',
    ],
    faqs: [
      {
        question: 'Can I make printable Thanksgiving dinner cards for free?',
        answer:
          'Yes. Design your card with family names and export a high-resolution PDF or PNG right in your browser with zero signup.',
      },
    ],
    hi: {
      badge: 'थैंक्सगिविंग (USA)',
      title: 'थैंक्सगिविंग (Thanksgiving) ग्रीटिंग कार्ड मेकर – CopyTara',
      description: 'ऑटम हार्वेस्ट थीम, फैमिली फोटो और आभार संदेशों के साथ फ्री Thanksgiving ग्रीटिंग कार्ड और प्रिंटेबल PDF बनाएं।',
      h1: 'थैंक्सगिविंग (Thanksgiving) ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'अपनों का आभार व्यक्त करने के लिए गर्मजोशी भरे हार्वेस्ट कार्ड, फोटो फ्रेम और PDF डाउनलोड करें।',
    },
  },
  {
    slug: 'halloween',
    occasionId: 'halloween',
    badge: 'Halloween',
    title: 'Spooky Halloween Greeting Card & Party Invite Maker – CopyTara',
    description:
      'Create animated Halloween greeting cards and party invites with neon pumpkin themes, quiz riddles, gift box reveals, and WhatsApp/Instagram Story downloads.',
    h1: 'Halloween Greeting Card & Spooky Party Studio',
    subtitle:
      'Send eerie laughs, spooky riddle reveals, and Trick-or-Treat party cards with midnight pumpkin styles and 9:16 Story exports.',
    keywords: [
      'halloween greeting card maker free',
      'spooky halloween ecard online',
      'halloween party invite maker browser',
      'trick or treat animated card',
      'halloween story maker 9:16',
    ],
    highlights: [
      'Spooky Midnight & Neon Party themes with pumpkin & candle stickers',
      'Interactive Quiz Unlock & Gift Box surprise modes',
      '1080×1920 Story & Square exports for social sharing',
    ],
    faqs: [
      {
        question: 'Can I add a custom spooky riddle before friends open the card?',
        answer:
          'Yes. Select Quiz Unlock in the Surprise tab, type your Halloween riddle and answer, and share the link or QR code.',
      },
    ],
    hi: {
      badge: 'हैलोवीन पार्टी',
      title: 'हैलोवीन (Halloween) स्पूकी ग्रीटिंग कार्ड व पार्टी इनवाइट – CopyTara',
      description: 'नियॉन पम्पकिन थीम, क्विज़ पहेली और गिफ्ट सरप्राइज के साथ फ्री Halloween ग्रीटिंग कार्ड और स्टोरी बनाएं।',
      h1: 'हैलोवीन (Halloween) कार्ड व स्पूकी पार्टी स्टूडियो',
      subtitle: 'पार्टी इनवाइट और दोस्तों के लिए मजेदार हैलोवीन क्विज़ कार्ड तुरंत ब्राउज़र में तैयार करें।',
    },
  },
  {
    slug: 'fourth-of-july',
    occasionId: 'fourth-of-july',
    badge: '4th of July',
    title: '4th of July Independence Day Greeting Card Maker (USA) – CopyTara',
    description:
      'Design patriotic 4th of July greeting cards with live fireworks animations, 3-2-1 countdown reveals, custom photos, and instant PNG/JPG/PDF downloads.',
    h1: '4th of July USA Independence Day Card Maker',
    subtitle:
      'Celebrate July 4th with Starlight Navy themes, sparkling midnight fireworks, countdown reveals, and family cookout photo frames.',
    keywords: [
      '4th of july greeting card maker',
      'happy fourth of july ecard free',
      'independence day fireworks card usa',
      'july 4th barbecue party invite online',
      '4th of july story card png pdf',
    ],
    highlights: [
      'Starlight Navy palette with live fireworks particle burst',
      'Interactive 3-2-1 Countdown reveal and family BBQ photo collages',
      'Zero signup — download PNG, JPG, or PDF immediately',
    ],
    faqs: [
      {
        question: 'Does the 4th of July card include live fireworks animations?',
        answer:
          'Yes. Fireworks bursts play automatically when opened or replayed, while keeping particle counts smooth on mobile devices.',
      },
    ],
    hi: {
      badge: '4th ऑफ़ जुलाई (USA)',
      title: '4th ऑफ़ जुलाई (USA Independence Day) कार्ड मेकर – CopyTara',
      description: 'लाइव आतिशबाजी, काउंटडाउन सरप्राइज और फैमिली फोटो के साथ 4th of July ग्रीटिंग कार्ड फ्री बनाएं।',
      h1: '4th ऑफ़ जुलाई (USA स्वतंत्रता दिवस) कार्ड मेकर',
      subtitle: 'स्टारलाइट नेवी थीम और पटाखों के एनिमेशन के साथ तुरंत USA इंडिपेंडेंस डे कार्ड डाउनलोड करें।',
    },
  },
  {
    slug: 'valentines-day',
    occasionId: 'valentines-day',
    badge: "Valentine's Day",
    title: "Free Valentine's Day Love Card Maker Online – CopyTara",
    description:
      "Create romantic Valentine's Day greeting cards with floating hearts, Polaroid photo frames, secret-code unlock, and printable PDF or link sharing.",
    h1: "Valentine's Day Love Card & Secret Message Studio",
    subtitle:
      'Surprise your Valentine with rose letter templates, floating hearts, Polaroid photo frames, voice notes, and secret passcode reveals.',
    keywords: [
      'valentines day greeting card maker free',
      'romantic valentine ecard with photo',
      'secret valentine love message link',
      'happy valentines day card hindi shayari',
      'printable feb 14 love card pdf',
    ],
    highlights: [
      'Classic Rose, Pastel Blush & Minimal Editorial romance themes',
      'Secret Code Lock & Scratch-to-Reveal love notes',
      'Heart & Polaroid photo frames kept 100% private in browser',
    ],
    faqs: [
      {
        question: 'Can I lock my Valentine card with a secret word?',
        answer:
          'Yes. Choose Secret Code in the Surprise tab so only your partner can unlock the love message inside.',
      },
    ],
    hi: {
      badge: 'वैलेंटाइन्स डे',
      title: "वैलेंटाइन्स डे (Valentine's Day) लव कार्ड मेकर फ्री – CopyTara",
      description: 'दिल वाले एनिमेशन, पोलरॉइड फोटो, हिंदी लव शायरी और सीक्रेट कोड लॉक के साथ Valentine कार्ड फ्री बनाएं।',
      h1: 'वैलेंटाइन्स डे (14 Feb) लव कार्ड व सीक्रेट मैसेज स्टूडियो',
      subtitle: 'अपने पार्टनर के लिए रोज़ थीम, वॉयस नोट और पासकोड लॉक वाला खास वैलेंटाइन कार्ड बनाएं।',
    },
  },
  {
    slug: 'easter',
    occasionId: 'easter',
    badge: 'Easter',
    title: 'Happy Easter Greeting Card & Spring Wishes Maker – CopyTara',
    description:
      'Design cheerful Happy Easter greeting cards with pastel spring styles, floral petals, egg hunt quiz reveals, and printable PDF downloads.',
    h1: 'Happy Easter & Spring Renewal Card Studio',
    subtitle:
      'Send joyful spring greetings with pastel floral palettes, Easter egg quiz surprises, family photos, and instant print-ready cards.',
    keywords: [
      'happy easter greeting card maker free',
      'easter egg hunt ecard online',
      'printable spring easter card pdf',
      'easter sunday family card with photo',
    ],
    highlights: [
      'Cute Pastel & Botanical Sage spring templates',
      'Fun Easter Egg Hunt quiz unlock mode for friends & kids',
      'High-resolution PNG, JPG, and printable PDF downloads',
    ],
    faqs: [
      {
        question: 'Can I customize the Easter template colors and stickers?',
        answer:
          'Yes. Every template is 100% editable—change fonts, colors, messages, stickers, and reveal styles anytime.',
      },
    ],
    hi: {
      badge: 'हैप्पी ईस्टर',
      title: 'हैप्पी ईस्टर (Happy Easter) ग्रीटिंग कार्ड मेकर फ्री – CopyTara',
      description: 'पेस्टल स्प्रिंग थीम, ईस्टर एग क्विज़ और फैमिली फोटो के साथ फ्री Happy Easter ग्रीटिंग कार्ड बनाएं।',
      h1: 'हैप्पी ईस्टर व स्प्रिंग ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'खूबसूरत फूलों और क्विज़ सरप्राइज के साथ ईस्टर संडे के लिए प्रिंटेबल व डिजिटल कार्ड तैयार करें।',
    },
  },
  {
    slug: 'hanukkah',
    occasionId: 'hanukkah',
    badge: 'Hanukkah',
    title: 'Happy Hanukkah Greeting Card Maker (Festival of Lights) – CopyTara',
    description:
      'Create elegant Hanukkah greeting cards with winter blue, silver & gold themes, menorah stickers, starry glow animations, and printable PDF cards.',
    h1: 'Hanukkah Festival of Lights Card Studio',
    subtitle:
      'Share warm Chag Sameach wishes with serene winter blue and gold cards, glowing star effects, and printable family greetings.',
    keywords: [
      'happy hanukkah greeting card maker',
      'chag sameach ecard online free',
      'printable hanukkah card pdf',
      'menorah festival of lights greeting card',
    ],
    highlights: [
      'Winter Blue, Royal Gold & Frost Aurora themes with menorah stickers',
      'Starry light particle effects and 3D flip card reveal',
      'Download crisp PNG, JPG, PDF, or share link worldwide',
    ],
    faqs: [
      {
        question: 'Are Hanukkah cards free to print and share with family?',
        answer:
          'Yes. You can download printable PDFs and share interactive card links worldwide completely free with zero signup.',
      },
    ],
    hi: {
      badge: 'हनूकाह (Hanukkah)',
      title: 'हनूकाह (Hanukkah) फेस्टिवल ऑफ लाइट्स कार्ड मेकर – CopyTara',
      description: 'मेनोराह स्टिकर, विंटर ब्लू-गोल्ड थीम और तारों के एनिमेशन के साथ फ्री Hanukkah ग्रीटिंग कार्ड बनाएं।',
      h1: 'हनूकाह (Hanukkah) ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'शांत नीले और गोल्डन रंगों में आठ दिनों के प्रकाश पर्व की शुभकामनाएं भेजें और PDF डाउनलोड करें।',
    },
  },
  {
    slug: 'lunar-new-year',
    occasionId: 'lunar-new-year',
    badge: 'Lunar New Year',
    title: 'Lunar New Year Greeting Card & Red Envelope Maker – CopyTara',
    description:
      'Design Crimson & Gold Lunar New Year greeting cards with lucky red envelope gift reveals, lanterns, fireworks, and WhatsApp Story exports.',
    h1: 'Lunar New Year Greeting Card & Red Envelope Studio',
    subtitle:
      'Celebrate good fortune and joyful reunions with crimson lantern palettes, red envelope reveals, golden fireworks, and customizable wishes.',
    keywords: [
      'lunar new year greeting card maker',
      'chinese new year red envelope ecard',
      'gong xi fa cai greeting card free',
      'spring festival fortune card online',
    ],
    highlights: [
      'Crimson Lantern & Royal Gold designs with lucky envelope stickers',
      'Interactive Gift Box / Red Envelope reveal with fireworks',
      '100% browser private with instant PNG, JPG & PDF export',
    ],
    faqs: [
      {
        question: 'Can I include a lucky gift link inside the Lunar New Year card?',
        answer:
          'Yes. Switch Card Content to Secret Link / Code in the Info tab to share a gift voucher or message inside.',
      },
    ],
    hi: {
      badge: 'लूनर न्यू ईयर',
      title: 'लूनर न्यू ईयर व रेड एनवलप ग्रीटिंग कार्ड मेकर – CopyTara',
      description: 'क्रिमसन लालटेन थीम, लकी रेड एनवलप गिफ्ट सरप्राइज और आतिशबाजी के साथ फ्री Lunar New Year कार्ड बनाएं।',
      h1: 'लूनर न्यू ईयर व लकी रेड एनवलप कार्ड स्टूडियो',
      subtitle: 'सुख-समृद्धि की शुभकामनाओं और गिफ्ट सरप्राइज के साथ लाल-सुनहरे रंगों वाला लूनर न्यू ईयर कार्ड बनाएं।',
    },
  },
  {
    slug: 'graduation',
    occasionId: 'graduation',
    badge: 'Graduation',
    title: 'Graduation Greeting Card Maker (Class of 2027) – CopyTara',
    description:
      'Create proud Graduation Day cards for Class of 2027 with royal gold themes, confetti bursts, cap stickers, custom photos, and printable PDF downloads.',
    h1: 'Graduation Milestone & Class of 2027 Card Maker',
    subtitle:
      'Applaud graduates across schools, colleges, and universities with royal gold Class of 2027 designs, confetti bursts, and photo frames.',
    keywords: [
      'graduation greeting card maker free',
      'class of 2027 congrats card online',
      'printable graduation card with photo',
      'college school graduation ecard',
    ],
    highlights: [
      'Royal Gold, Midnight Honors & Minimal Campus templates',
      'Optional graduate photo frame with Polaroid or Circle crops',
      'Instant PNG, JPG, PDF, and QR code sharing',
    ],
    faqs: [
      {
        question: 'Can I upload a graduation photo on the card?',
        answer:
          'Yes. Open the Photo tab to add local graduation photos and frame them in Polaroid, Circle, or Rounded styles.',
      },
    ],
    hi: {
      badge: 'ग्रेजुएशन (Class of 2027)',
      title: 'ग्रेजुएशन (Graduation Class of 2027) कार्ड मेकर – CopyTara',
      description: 'रॉयल गोल्ड थीम, ग्रेजुएशन कैप स्टिकर और फोटो फ्रेम के साथ फ्री Graduation बधाई कार्ड व PDF बनाएं।',
      h1: 'ग्रेजुएशन (Class of 2027) बधाई कार्ड स्टूडियो',
      subtitle: 'स्कूल या कॉलेज पास करने की खुशी में फोटो और कन्फेटी इफेक्ट्स वाला शानदार ग्रेजुएशन कार्ड बनाएं।',
    },
  },
];

export function getOccasionSeoPage(slug: string): OccasionSeoPage | undefined {
  return GREETING_OCCASION_PAGES.find((p) => p.slug === slug);
}
