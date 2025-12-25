import { RadioStation, SectionData } from './types';

// ==========================================
// RADIO STATIONS CONFIGURATION
// Edit stream URLs and names here
// ==========================================
export const RADIO_STATIONS: RadioStation[] = [
  {
    id: 'general',
    name: 'إذاعة القرآن الكريم - العامة',
    url: 'https://backup.quradio.com.au/live-mp3', 
    readerName: 'بث مباشر من مكة المكرمة'
  },
  {
    id: 'maher',
    name: 'الشيخ ماهر المعيقلي',
    url: 'https://backup.quradio.com.au/maher-al-muaiqly',
    readerName: 'ماهر المعيقلي'
  },
  {
    id: 'abdulbasit',
    name: 'الشيخ عبدالباسط عبدالصمد',
    url: 'https://backup.quradio.com.au/abdulbasit-abdulsamad',
    readerName: 'عبدالباسط عبدالصمد - مجود'
  },
  {
    id: 'sudais',
    name: 'الشيخ عبدالرحمن السديس',
    url: 'https://backup.quradio.com.au/abdulrahman-alsudaes',
    readerName: 'عبدالرحمن السديس'
  },
  {
    id: 'shuraim',
    name: 'الشيخ سعود الشريم',
    url: 'https://backup.quradio.com.au/saud-al-shuraim',
    readerName: 'سعود الشريم'
  },
  {
    id: 'mishary',
    name: 'الشيخ مشاري العفاسي',
    url: 'https://backup.quradio.com.au/mishary-alafasi',
    readerName: 'مشاري العفاسي'
  }
];

// ==========================================
// SECTIONS CONFIGURATION
// ==========================================
export const QURAN_SCIENCES: SectionData = {
  id: 'sciences',
  title: 'بحوث وعلوم القرآن',
  description: 'مصادر موثوقة للتفسير وعلوم القرآن الكريم',
  items: [
    {
      id: 'tafsir',
      title: 'التفسير',
      description: 'كتب وتفاسير معتمدة لأهل السنة والجماعة',
      url: 'https://quran.ksu.edu.sa/tafseer/tabary/sura1-aya1.html',
      icon: 'book'
    },
    {
      id: 'tajweed',
      title: 'أحكام التجويد',
      description: 'دروس تعليمية لإتقان تلاوة القرآن',
      url: 'https://www.islamweb.net/ar/article/68832/',
      icon: 'mic'
    },
    {
      id: 'causes',
      title: 'أسباب النزول',
      description: 'معرفة سياق الآيات وأسباب نزولها',
      url: 'https://islamqa.info/ar/categories/topics/125/asbab-al-nuzul',
      icon: 'info'
    },
    {
      id: 'miracles',
      title: 'إعجاز القرآن',
      description: 'مقالات حول الإعجاز العلمي والبياني',
      url: 'https://kaheel7.com/ar/',
      icon: 'star'
    },
    {
      id: 'readings',
      title: 'القراءات العشر',
      description: 'التعريف بالقراءات المتواترة ورواتها',
      url: 'https://www.mp3quran.net/ar',
      icon: 'book'
    }
  ]
};

export const TEXT_QURAN_LINKS: SectionData = {
  id: 'text-quran',
  title: 'القرآن الكريم نصًا',
  items: [
    {
      id: 'quran-com',
      title: 'Quran.com',
      description: 'المصحف الإلكتروني العالمي',
      url: 'https://quran.com',
      icon: 'link'
    },
    {
      id: 'ksu-quran',
      title: 'مصحف جامعة الملك سعود',
      description: 'مشروع المصحف الإلكتروني المميز',
      url: 'https://quran.ksu.edu.sa/',
      icon: 'link'
    },
    {
      id: 'madinah',
      title: 'مجمع الملك فهد',
      description: 'لطباعة المصحف الشريف',
      url: 'https://qurancomplex.gov.sa/',
      icon: 'link'
    }
  ]
};