import React from 'react';
import { StudentInfo } from '../types';
import { GRADING_SYSTEM } from '../constants';
import { 
  toBengaliNumber, 
  getLetterGrade, 
  getGP, 
  calculateSubjectTotal // Import your helper
} from '../utils/calculations';

interface TranscriptLayoutProps {
  student: StudentInfo;
}

const TranscriptLayout: React.FC<TranscriptLayoutProps> = ({ student }) => {
  const isLandscape = student.pageOrientation === 'landscape';
  
  // 1. Calculate Grade Point Average (GPA)
  const subjectGPs = student.subjects.map(s => getGP(s.total, 100));
  const totalGP = subjectGPs.reduce((sum, gp) => sum + gp, 0);
  const finalGPA = student.subjects.length > 0 ? totalGP / student.subjects.length : 0;
  
  const getLetterGradeFromGPA = (gpa: number) => {
    if (gpa >= 5.0) return 'A+';
    if (gpa >= 4.0) return 'A';
    if (gpa >= 3.5) return 'A-';
    if (gpa >= 3.0) return 'B';
    if (gpa >= 2.0) return 'C';
    if (gpa >= 1.0) return 'D';
    return 'F';
  };

  const finalLetterGrade = getLetterGradeFromGPA(finalGPA);
  
  // 2. Calculate Grand Totals for Summary Bar
  // We use your calculateSubjectTotal to ensure row logic matches summary logic
  const totalMarks = student.subjects.reduce((sum, s) => sum + calculateSubjectTotal(s), 0);

  // 3. Helper to Calculate Vertical Column Totals
  const getColumnTotal = (
    examKey: 'monthly1' | 'halfYearly' | 'monthlyAnnual' | 'annual',
    type: 'learning' | 'written'
  ) => {
    return student.subjects.reduce((sum, s) => sum + (s.exams[examKey][type] || 0), 0);
  };

  // Pre-calculate these for the footer row
  const totalM1Learning = getColumnTotal('monthly1', 'learning');
  const totalM1Written = getColumnTotal('monthly1', 'written');
  const totalHYLearning = getColumnTotal('halfYearly', 'learning');
  const totalHYWritten = getColumnTotal('halfYearly', 'written');
  const totalMALearning = getColumnTotal('monthlyAnnual', 'learning');
  const totalMAWritten = getColumnTotal('monthlyAnnual', 'written');
  const totalAnnLearning = getColumnTotal('annual', 'learning');
  const totalAnnWritten = getColumnTotal('annual', 'written');

  // Calculate distinct totals for learning vs written across ALL exams for the summary bar
  const grandTotalLearning = totalM1Learning + totalHYLearning + totalMALearning + totalAnnLearning;
  const grandTotalWritten = totalM1Written + totalHYWritten + totalMAWritten + totalAnnWritten;

  const hasFailedSubject = student.subjects.some(s => getLetterGrade(s.total, 100) === 'F');

  const containerStyle: React.CSSProperties = {
    width: isLandscape ? '297mm' : '210mm',
    height: isLandscape ? '210mm' : '297mm',
    minHeight: isLandscape ? '210mm' : '297mm',
    maxHeight: isLandscape ? '210mm' : '297mm',
    margin: '0',
    fontFamily: student.selectedFont || "'Noto Serif Bengali', serif",
    padding: isLandscape ? '6mm 10mm' : '10mm 12mm',
    boxSizing: 'border-box',
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: 'white',
    display: 'flex',
    flexDirection: 'column'
  };

  const labelBg = "bg-[#c0c0c0]";

  // Dynamically calculate row height based on available vertical space
  const subjectCount = student.subjects.length || 1;
  const tableContainerHeight = isLandscape ? 380 : 540; 
  const rowHeight = Math.max(isLandscape ? 20 : 26, Math.min(36, tableContainerHeight / (subjectCount + 4)));

  return (
    <div 
      className={`transcript-container transcript-table-container bg-white text-black select-none ${isLandscape ? 'landscape-mode' : 'portrait-mode'}`} 
      style={containerStyle}
    >
      
      {/* Institution Header */}
      <div className={`text-center ${isLandscape ? 'mb-2' : 'mb-3'}`}>
        <h1 className={`${isLandscape ? 'text-[22px]' : 'text-[24px]'} font-black tracking-tight leading-none mb-1`}>{student.institutionName}</h1>
        <h2 className={`${isLandscape ? 'text-[16px]' : 'text-[18px]'} font-bold leading-none mb-1`}>{toBengaliNumber(student.documentTitle)}</h2>
        <div className="text-[11px] font-bold leading-normal inline-block">
          {student.examTypeLabel || '১ম প্রস্তুতিমূলক/অর্ধ-বার্ষিক/বার্ষিক প্রস্তুতিমূলক/বার্ষিক পরীক্ষা'}
        </div>
      </div>

      {/* Identity & Grade Table Row */}
      <div className={`flex items-start justify-between gap-3 ${isLandscape ? 'mb-2' : 'mb-3'} w-full`}>
        
        {/* Left: Identity Table */}
        <div className="flex-1 border-[1.2px] border-black text-[11px] font-bold bg-white">
          <div className="flex border-b border-black h-[32px]">
            <div className="flex-[3] flex h-full border-r border-black items-center">
              <div className={`px-2 h-full flex items-center border-r border-black ${labelBg} min-w-[100px]`}>শিক্ষার্থীর নাম:</div>
              <div className="px-2 flex-1 flex items-center h-full text-[12px] font-bold truncate">{student.name}</div>
            </div>
            <div className="flex-[2] flex h-full items-center">
              <div className={`px-2 h-full flex items-center border-r border-black ${labelBg} min-w-[80px]`}>এসআইডি নং:</div>
              <div className="flex flex-1 items-center px-1 h-full gap-0 bg-white overflow-hidden">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="flex-1 min-w-[14px] max-w-[18px] h-[22px] border border-black text-center leading-[22px] -ml-[1px] first:ml-0 font-bold text-[11px]">
                    {student.studentId[i] ? toBengaliNumber(student.studentId[i]) : ''}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex h-[32px]">
            <div className={`w-[60px] h-full flex items-center justify-center border-r border-black ${labelBg}`}>শ্রেণি:</div>
            <div className="w-[110px] h-full flex items-center px-2 border-r border-black font-bold">{student.className}</div>
            <div className={`w-[60px] h-full flex items-center justify-center border-r border-black ${labelBg}`}>শাখা</div>
            <div className="w-[70px] h-full flex items-center justify-center border-r border-black font-bold">{student.section}</div>
            <div className={`w-[90px] h-full flex items-center px-2 border-r border-black ${labelBg}`}>রোল নম্বর:</div>
            <div className="flex-1 h-full flex items-center px-2 font-bold">{toBengaliNumber(student.roll)}</div>
          </div>
        </div>

        {/* Right: Grade Table */}
        <div className="w-[185px] shrink-0">
          <table className="w-full text-[8px] border-collapse border-black bg-white">
            <thead>
              <tr className="bg-white">
                <th className="border border-black px-1 py-0.5 font-bold text-center" colSpan={4}>গ্রেডিং পদ্ধতি</th>
              </tr>
            </thead>
            <tbody>
              {GRADING_SYSTEM.map((g, i) => (
                <tr key={i} className="h-[12px]">
                  <td className="border border-black text-center px-0.5 font-bold w-[20px]">{g.letter}</td>
                  <td className="border border-black text-center px-0.5 font-bold w-[38px]">{toBengaliNumber(g.range)}</td>
                  <td className="border border-black text-center px-0.5 font-bold w-[22px]">{toBengaliNumber(g.point.toFixed(1))}</td>
                  <td className="border border-black text-center px-0.5 leading-tight font-normal">{g.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Main Results Table */}
      <div className=" mb-2 overflow-hidden">
        <table className="w-full text-[11px] border-collapse border-black table-fixed bg-white">
          <thead>
            <tr className={`bg-white font-bold text-center ${isLandscape ? 'h-6' : 'h-7'}`}>
              <th rowSpan={3} className={`border border-black ${isLandscape ? 'w-[170px]' : 'w-[150px]'} px-2`}>বিষয়</th>
              <th colSpan={2} className="border border-black py-0.5">১ম প্রস্তুতিমূলক</th>
              <th colSpan={2} className="border border-black py-0.5">অর্ধ-বার্ষিক</th>
              <th colSpan={2} className="border border-black py-0.5">বার্ষিক প্রস্তুতিমূলক</th>
              <th colSpan={2} className="border border-black py-0.5">বার্ষিক</th>
              <th rowSpan={3} className="border border-black w-[65px]">বিষয়ের সর্বমোট</th>
              <th rowSpan={3} className="border border-black w-[80px]">মন্তব্য</th>
            </tr>
            <tr className={`h-4 text-[9px] font-bold bg-white text-center`}>
              <th colSpan={2} className="border border-black">প্রাপ্ত নম্বর:</th>
              <th colSpan={2} className="border border-black">প্রাপ্ত নম্বর:</th>
              <th colSpan={2} className="border border-black">প্রাপ্ত নম্বর:</th>
              <th colSpan={2} className="border border-black">প্রাপ্ত নম্বর:</th>
            </tr>
            <tr className="text-[8px] font-normal text-center h-4">
              <th className="border border-black px-0.5">শিখনকালীন</th><th className="border border-black px-0.5">লিখিত</th>
              <th className="border border-black px-0.5">শিখনকালীন</th><th className="border border-black px-0.5">লিখিত</th>
              <th className="border border-black px-0.5">শিখনকালীন</th><th className="border border-black px-0.5">লিখিত</th>
              <th className="border border-black px-0.5">শিখনকালীন</th><th className="border border-black px-0.5">লিখিত</th>
            </tr>
          </thead>
          <tbody>
            {student.subjects.map((subj) => {
              // Ensure we use the robust calculation function for the row total
              const subjectTotal = calculateSubjectTotal(subj);
              
              return (
                <tr key={subj.id} style={{ height: `${rowHeight}px` }} className="text-center">
                  <td className="border border-black text-left px-2 font-bold truncate">{subj.name}</td>
                  <td className="border border-black">{subj.exams.monthly1.learning !== null ? toBengaliNumber(subj.exams.monthly1.learning) : ''}</td>
                  <td className="border border-black">{subj.exams.monthly1.written !== null ? toBengaliNumber(subj.exams.monthly1.written) : ''}</td>
                  <td className="border border-black">{subj.exams.halfYearly.learning !== null ? toBengaliNumber(subj.exams.halfYearly.learning) : ''}</td>
                  <td className="border border-black">{subj.exams.halfYearly.written !== null ? toBengaliNumber(subj.exams.halfYearly.written) : ''}</td>
                  <td className="border border-black">{subj.exams.monthlyAnnual.learning !== null ? toBengaliNumber(subj.exams.monthlyAnnual.learning) : ''}</td>
                  <td className="border border-black">{subj.exams.monthlyAnnual.written !== null ? toBengaliNumber(subj.exams.monthlyAnnual.written) : ''}</td>
                  <td className="border border-black">{subj.exams.annual.learning !== null ? toBengaliNumber(subj.exams.annual.learning) : ''}</td>
                  <td className="border border-black">{subj.exams.annual.written !== null ? toBengaliNumber(subj.exams.annual.written) : ''}</td>
                  <td className="border border-black font-bold text-[12px]">{toBengaliNumber(subjectTotal)}</td>
                  <td className="border border-black text-[9px] px-1 truncate">{subj.remarks || ''}</td>
                </tr>
              );
            })}
            
            {/* ---------------- TOTAL ROW (Correctly Calculated) ---------------- */}
            <tr className={`font-bold ${isLandscape ? 'h-7' : 'h-8'} text-center bg-gray-50/5`}>
              <td className="border border-black text-left px-2">মোট নম্বর</td>
              
              {/* Monthly 1 Columns */}
              <td className="border border-black font-bold text-[10px]">{toBengaliNumber(totalM1Learning)}</td>
              <td className="border border-black font-bold text-[10px]">{toBengaliNumber(totalM1Written)}</td>
              
              {/* Half Yearly Columns */}
              <td className="border border-black font-bold text-[10px]">{toBengaliNumber(totalHYLearning)}</td>
              <td className="border border-black font-bold text-[10px]">{toBengaliNumber(totalHYWritten)}</td>
              
              {/* Monthly Annual Columns */}
              <td className="border border-black font-bold text-[10px]">{toBengaliNumber(totalMALearning)}</td>
              <td className="border border-black font-bold text-[10px]">{toBengaliNumber(totalMAWritten)}</td>
              
              {/* Annual Columns */}
              <td className="border border-black font-bold text-[10px]">{toBengaliNumber(totalAnnLearning)}</td>
              <td className="border border-black font-bold text-[10px]">{toBengaliNumber(totalAnnWritten)}</td>
              
              {/* Grand Total */}
              <td className="border border-black font-black text-[14px]">{toBengaliNumber(totalMarks)}</td>
              <td className="border border-black"></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Summary Row */}
      <div className={`${isLandscape ? 'mb-2' : 'mb-3'}`}>
        <div className={`border-[1.2px] border-black flex flex-row items-center ${isLandscape ? 'h-[36px]' : 'h-[40px]'} text-[11px] font-bold bg-white`}>
          <div className="flex-1 border-r border-black h-full flex items-center px-1.5">
            শিখন কালীন মোট নম্বর = {toBengaliNumber(grandTotalLearning)}
          </div>
          <div className="flex-1 border-r border-black h-full flex items-center px-1.5">
            লিখিত মোট নম্বর = {toBengaliNumber(grandTotalWritten)}
          </div>
          <div className="flex-1 border-r border-black h-full flex items-center px-1.5 bg-gray-100/10">
            সর্বমোট নম্বর {toBengaliNumber(totalMarks)}
          </div>
          <div className="flex-1 border-r border-black h-full flex items-center px-1.5">
            লেটার গ্রেড = {hasFailedSubject ? 'F' : finalLetterGrade}
          </div>
          <div className="flex-1 border-r border-black h-full flex items-center px-1.5">
            জিপি = {toBengaliNumber(getGP(totalMarks, student.subjects.length * 100).toFixed(1))}
          </div>
          <div className="flex-1 border-r border-black h-full flex items-center px-1.5">
            জিপিএ = {toBengaliNumber(finalGPA.toFixed(2))}
          </div>
          <div className="flex-1.2 h-full flex items-center px-1.5 whitespace-nowrap">
            মন্তব্য : {hasFailedSubject ? 'অনুতীর্ণ' : 'উত্তীর্ণ'}
          </div>
        </div>
      </div>

      {/* Signatures */}
      <div className={`flex justify-between items-end px-3 text-[11px] font-bold mt-[50px] ${isLandscape ? 'pb-0.5' : 'pb-1'}`}>
        <div className="text-center w-30 border-t border-black pt-1">
          {student.signatureLabel1}
        </div>
        <div className="text-center w-36 border-t border-black pt-1">
          {student.signatureLabel2}
        </div>
        <div className="text-center w-36 border-t border-black pt-1">
          {student.signatureLabel3}
        </div>
        <div className="text-center w-30 border-t border-black pt-1">
          {student.signatureLabel4}
        </div>
      </div>
      
    </div>
  );
};

export default TranscriptLayout;