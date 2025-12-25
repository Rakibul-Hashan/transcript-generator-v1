
import { GradeRule } from './types';

export const GRADING_SYSTEM: GradeRule[] = [
  { range: '80-100', letter: 'A+', point: 5.0, description: 'উত্তম' },
  { range: '70-79', letter: 'A', point: 4.0, description: 'ভালো' },
  { range: '60-69', letter: 'A-', point: 3.5, description: 'চলনসই' },
  { range: '50-59', letter: 'B', point: 3.0, description: 'অগ্রগতি প্রয়োজন' },
  { range: '40-49', letter: 'C', point: 2.0, description: 'অগ্রগতি প্রয়োজন' },
  { range: '33-39', letter: 'D', point: 1.0, description: 'পাস (অধিক যত্ন প্রয়োজন)' },
  { range: '0-32', letter: 'F', point: 0.0, description: 'অকৃতকার্য' },
];

export const DEFAULT_SUBJECTS = [
  'কুরআন মাজীদ',
  'তাজবীদ',
  'আরবী ১ম পত্র',
  'আরবী ২য় পত্র',
  'ফিকহ',
  'বাংলা ১ম পত্র',
  'বাংলা ২য় পত্র',
  'ইংরেজি ১ম পত্র',
  'ইংরেজি ২য় পত্র',
  'গণিত',
  'ইতিহাস ও সমাজ বিজ্ঞান',
  'বিজ্ঞান',
  'G.K'
];

export const FONT_OPTIONS = [
  { name: 'Noto Serif Bengali (Sharif)', value: "'Noto Serif Bengali', serif" },
  { name: 'Hind Siliguri', value: "'Hind Siliguri', sans-serif" },
  { name: 'Tiro Bangla', value: "'Tiro Bangla', serif" },
  { name: 'Galada', value: "'Galada', cursive" }
];

export const INSTITUTION_NAME = 'দাসেরকান্দি দারুসুন্নাহ আলিম মাদ্রাসা';
export const DOCUMENT_TITLE = 'একাডেমিক ট্রান্সক্রিপ্ট- ২০২৫';
