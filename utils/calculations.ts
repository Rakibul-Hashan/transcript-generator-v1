
import { GRADING_SYSTEM } from '../constants';
import { SubjectMarks } from '../types';

export const calculateSubjectTotal = (subject: SubjectMarks): number => {
  const { exams } = subject;
  return (
    (exams.monthly1.learning || 0) + (exams.monthly1.written || 0) +
    (exams.halfYearly.learning || 0) + (exams.halfYearly.written || 0) +
    (exams.monthlyAnnual.learning || 0) + (exams.monthlyAnnual.written || 0) +
    (exams.annual.learning || 0) + (exams.annual.written || 0)
  );
};

/**
 * Normalized to 100 for grading logic.
 * Uses a descending check to handle scores that might exceed 100.
 */
export const getLetterGrade = (marks: number, maxPossible: number = 100): string => {
  const percentage = maxPossible > 0 ? (marks / maxPossible) * 100 : 0;
  
  // Since GRADING_SYSTEM is ordered A+ down to D, we find the first one where percentage >= min
  for (const rule of GRADING_SYSTEM) {
    const [min] = rule.range.split('-').map(Number);
    if (percentage >= min) return rule.letter;
  }
  return 'F';
};

export const getGP = (marks: number, maxPossible: number = 100): number => {
  const percentage = maxPossible > 0 ? (marks / maxPossible) * 100 : 0;
  
  for (const rule of GRADING_SYSTEM) {
    const [min] = rule.range.split('-').map(Number);
    if (percentage >= min) return rule.point;
  }
  return 0.0;
};

export const getGradeCounts = (subjects: SubjectMarks[]) => {
  const counts: Record<string, number> = {
    'A+': 0, 'A': 0, 'A-': 0, 'B': 0, 'C': 0, 'D': 0, 'F': 0
  };
  subjects.forEach(s => {
    const grade = getLetterGrade(s.total, 100); 
    if (counts[grade] !== undefined) counts[grade]++;
  });
  return counts;
};

export const toBengaliNumber = (num: number | string): string => {
  if (num === null || num === undefined) return '';
  const bengaliDigits: { [key: string]: string } = {
    '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪',
    '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯',
    '.': '.'
  };
  return num.toString().split('').map(digit => bengaliDigits[digit] || digit).join('');
};
