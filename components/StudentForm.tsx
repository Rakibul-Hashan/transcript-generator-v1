
import React from 'react';
import { StudentInfo, SubjectMarks } from '../types';
import { calculateSubjectTotal } from '../utils/calculations';
import { FONT_OPTIONS } from '../constants';

interface StudentFormProps {
  student: StudentInfo;
  onUpdate: (updated: StudentInfo) => void;
  onSave: () => void;
  onNew: () => void;
}

const StudentForm: React.FC<StudentFormProps> = ({ student, onUpdate, onSave, onNew }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    onUpdate({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubjectNameChange = (idx: number, name: string) => {
    const newSubjects = [...student.subjects];
    newSubjects[idx].name = name;
    onUpdate({ ...student, subjects: newSubjects });
  };

  const handleRemarkChange = (idx: number, remarks: string) => {
    const newSubjects = [...student.subjects];
    newSubjects[idx].remarks = remarks;
    onUpdate({ ...student, subjects: newSubjects });
  };

  const handleMarkChange = (subjectIndex: number, examKey: string, field: 'learning' | 'written', value: string) => {
    const newSubjects = [...student.subjects];
    let val = value === '' ? null : parseInt(value);
    if (val !== null && val < 0) val = 0;
    
    // @ts-ignore
    newSubjects[subjectIndex].exams[examKey][field] = val;
    newSubjects[subjectIndex].total = calculateSubjectTotal(newSubjects[subjectIndex]);
    
    onUpdate({ ...student, subjects: newSubjects });
  };

  const addSubject = () => {
    const newSubject: SubjectMarks = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      exams: {
        monthly1: { learning: null, written: null },
        halfYearly: { learning: null, written: null },
        monthlyAnnual: { learning: null, written: null },
        annual: { learning: null, written: null },
      },
      total: 0,
      remarks: ''
    };
    onUpdate({ ...student, subjects: [...student.subjects, newSubject] });
  };

  const removeSubject = (id: string) => {
    if (student.subjects.length <= 1) return;
    onUpdate({ ...student, subjects: student.subjects.filter(s => s.id !== id) });
  };

  const inputClasses = "mt-1 block w-full border border-slate-400 rounded-lg px-2 lg:px-3 py-1.5 lg:py-2 text-xs lg:text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white text-black font-medium";
  const labelClasses = "block text-[10px] lg:text-xs font-bold text-slate-700 uppercase tracking-tight mb-0.5";

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="bg-slate-100 px-4 lg:px-6 py-3 lg:py-4 border-b border-slate-200 flex justify-between items-center">
        <h2 className="text-base lg:text-lg font-bold text-slate-900 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          ডাটা এন্ট্রি
        </h2>
        <div className="flex gap-2">
          <button onClick={onNew} className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 px-2.5 lg:px-3 py-1 lg:py-1.5 rounded-lg text-[10px] lg:text-sm font-bold shadow-sm">নতুন</button>
          <button onClick={onSave} className="bg-blue-600 hover:bg-blue-700 text-white px-3 lg:px-4 py-1 lg:py-1.5 rounded-lg text-[10px] lg:text-sm font-bold shadow-md">সেভ</button>
        </div>
      </div>

      <div className="p-4 lg:p-6 space-y-6 lg:space-y-8">
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4 lg:gap-6">
          <div className="md:col-span-2">
            <label className={labelClasses}>প্রতিষ্ঠানের নাম</label>
            <input name="institutionName" value={student.institutionName} onChange={handleChange} className={inputClasses} />
          </div>
          <div>
            <label className={labelClasses}>ট্রান্সক্রিপ্ট শিরোনাম</label>
            <input name="documentTitle" value={student.documentTitle} onChange={handleChange} className={inputClasses} />
          </div>
          <div>
            <label className={labelClasses}>ডকুমেন্ট ফন্ট</label>
            <select name="selectedFont" value={student.selectedFont} onChange={handleChange} className={inputClasses}>
              {FONT_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.name}</option>
              ))}
            </select>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 bg-blue-50/50 p-4 rounded-xl border border-blue-100">
           <div>
            <label className={labelClasses}>পেজ অরিয়েন্টেশন (প্রিন্ট সাইজ)</label>
            <div className="flex gap-2 mt-2">
              <button 
                onClick={() => onUpdate({...student, pageOrientation: 'portrait'})}
                className={`flex-1 py-2 px-3 rounded-lg border flex items-center justify-center gap-2 font-bold transition-all ${student.pageOrientation === 'portrait' ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'}`}
              >
                <div className="w-3 h-4 border-2 border-current rounded-sm"></div>
                Portrait (A4)
              </button>
              <button 
                onClick={() => onUpdate({...student, pageOrientation: 'landscape'})}
                className={`flex-1 py-2 px-3 rounded-lg border flex items-center justify-center gap-2 font-bold transition-all ${student.pageOrientation === 'landscape' ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'}`}
              >
                <div className="w-4 h-3 border-2 border-current rounded-sm"></div>
                Landscape (A4)
              </button>
            </div>
          </div>
          <div>
            <label className={labelClasses}>পরীক্ষার ধরন</label>
            <input name="examTypeLabel" value={student.examTypeLabel} onChange={handleChange} className={inputClasses} placeholder="যেমন: বার্ষিক পরীক্ষা - ২০২৫" />
          </div>
        </section>

        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          <div className="col-span-2 sm:col-span-1">
            <label className={labelClasses}>শিক্ষার্থীর নাম</label>
            <input name="name" value={student.name} onChange={handleChange} className={inputClasses} />
          </div>
          <div className="col-span-1">
            <label className={labelClasses}>এসআইডি নং</label>
            <input name="studentId" value={student.studentId} onChange={handleChange} maxLength={10} className={inputClasses} />
          </div>
          <div className="col-span-1">
            <label className={labelClasses}>শ্রেণি</label>
            <input name="className" value={student.className} onChange={handleChange} className={inputClasses} />
          </div>
          <div className="col-span-1">
            <label className={labelClasses}>শাখা</label>
            <input name="section" value={student.section} onChange={handleChange} className={inputClasses} />
          </div>
          <div className="col-span-1">
            <label className={labelClasses}>রোল নম্বর</label>
            <input name="roll" value={student.roll} onChange={handleChange} className={inputClasses} />
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex justify-between items-end border-b pb-2">
            <h3 className="text-[10px] lg:text-sm font-black text-slate-500 uppercase tracking-widest">ফলাফল এন্ট্রি</h3>
            <button onClick={addSubject} className="text-blue-600 text-[10px] lg:text-xs font-bold hover:underline flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              বিষয় যোগ করুন
            </button>
          </div>
          
          <div className="relative border border-slate-300 rounded-xl overflow-hidden bg-white shadow-sm">
            <div className="overflow-x-auto overflow-y-hidden touch-pan-x scrollbar-thin scrollbar-thumb-slate-300">
              <table className="w-full text-[10px] lg:text-[12px] border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-slate-200 text-slate-800 font-bold border-b border-slate-300">
                    <th className="p-3 text-left w-48 sticky left-0 bg-slate-200 z-10 border-r border-slate-300">বিষয়ের নাম</th>
                    <th colSpan={2} className="p-2 border-r border-slate-300 bg-blue-100/40 text-center">১ম প্রস্তুতি</th>
                    <th colSpan={2} className="p-2 border-r border-slate-300 bg-orange-100/40 text-center">অর্ধ-বার্ষিক</th>
                    <th colSpan={2} className="p-2 border-r border-slate-300 bg-green-100/40 text-center">বার্ষিক প্রস্তুতি</th>
                    <th colSpan={2} className="p-2 border-r border-slate-300 bg-purple-100/40 text-center">বার্ষিক</th>
                    <th className="p-3 border-r border-slate-300 text-center">মন্তব্য</th>
                    <th className="p-3 w-12"></th>
                  </tr>
                  <tr className="text-[9px] lg:text-[10px] bg-slate-100 border-b border-slate-300">
                    <th className="sticky left-0 bg-slate-100 z-10 border-r border-slate-300"></th>
                    <th className="border-r border-slate-300 text-center py-1">শিখন</th><th className="border-r border-slate-300 text-center py-1">লিখিত</th>
                    <th className="border-r border-slate-300 text-center py-1">শিখন</th><th className="border-r border-slate-300 text-center py-1">লিখিত</th>
                    <th className="border-r border-slate-300 text-center py-1">শিখন</th><th className="border-r border-slate-300 text-center py-1">লিখিত</th>
                    <th className="border-r border-slate-300 text-center py-1">শিখন</th><th className="border-r border-slate-300 text-center py-1">লিখিত</th>
                    <th className="border-r border-slate-300"></th>
                    <th></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {student.subjects.map((subj, idx) => (
                    <tr key={subj.id} className="hover:bg-slate-50 transition-colors group">
                      <td className="p-1 sticky left-0 bg-white group-hover:bg-slate-50 z-10 border-r border-slate-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                        <input 
                          className="w-full p-2 border-none focus:ring-0 font-bold text-black bg-transparent text-[12px] placeholder-slate-300" 
                          value={subj.name} 
                          onChange={(e) => handleSubjectNameChange(idx, e.target.value)} 
                          placeholder="বিষয়ের নাম লিখুন..." 
                        />
                      </td>
                      <td className="p-1 border-r border-slate-100">
                        <input type="number" min="0" className="w-12 h-9 text-center p-1 border border-slate-200 rounded mx-auto block text-black bg-white focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none font-medium" value={subj.exams.monthly1.learning || ''} onChange={(e) => handleMarkChange(idx, 'monthly1', 'learning', e.target.value)} />
                      </td>
                      <td className="p-1 border-r border-slate-100">
                        <input type="number" min="0" className="w-12 h-9 text-center p-1 border border-slate-200 rounded mx-auto block text-black bg-white focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none font-medium" value={subj.exams.monthly1.written || ''} onChange={(e) => handleMarkChange(idx, 'monthly1', 'written', e.target.value)} />
                      </td>
                      <td className="p-1 border-r border-slate-100">
                        <input type="number" min="0" className="w-12 h-9 text-center p-1 border border-slate-200 rounded mx-auto block text-black bg-white focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none font-medium" value={subj.exams.halfYearly.learning || ''} onChange={(e) => handleMarkChange(idx, 'halfYearly', 'learning', e.target.value)} />
                      </td>
                      <td className="p-1 border-r border-slate-100">
                        <input type="number" min="0" className="w-12 h-9 text-center p-1 border border-slate-200 rounded mx-auto block text-black bg-white focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none font-medium" value={subj.exams.halfYearly.written || ''} onChange={(e) => handleMarkChange(idx, 'halfYearly', 'written', e.target.value)} />
                      </td>
                      <td className="p-1 border-r border-slate-100">
                        <input type="number" min="0" className="w-12 h-9 text-center p-1 border border-slate-200 rounded mx-auto block text-black bg-white focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none font-medium" value={subj.exams.monthlyAnnual.learning || ''} onChange={(e) => handleMarkChange(idx, 'monthlyAnnual', 'learning', e.target.value)} />
                      </td>
                      <td className="p-1 border-r border-slate-100">
                        <input type="number" min="0" className="w-12 h-9 text-center p-1 border border-slate-200 rounded mx-auto block text-black bg-white focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none font-medium" value={subj.exams.monthlyAnnual.written || ''} onChange={(e) => handleMarkChange(idx, 'monthlyAnnual', 'written', e.target.value)} />
                      </td>
                      <td className="p-1 border-r border-slate-100">
                        <input type="number" min="0" className="w-12 h-9 text-center p-1 border border-slate-200 rounded mx-auto block text-black bg-white focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none font-medium" value={subj.exams.annual.learning || ''} onChange={(e) => handleMarkChange(idx, 'annual', 'learning', e.target.value)} />
                      </td>
                      <td className="p-1 border-r border-slate-100">
                        <input type="number" min="0" className="w-12 h-9 text-center p-1 border border-slate-200 rounded mx-auto block text-black bg-white focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none font-medium" value={subj.exams.annual.written || ''} onChange={(e) => handleMarkChange(idx, 'annual', 'written', e.target.value)} />
                      </td>
                      <td className="p-1 border-r border-slate-100">
                        <input 
                          className="w-full h-9 p-2 border border-slate-100 focus:border-blue-400 rounded text-black bg-white text-[11px] min-w-[120px]" 
                          value={subj.remarks || ''} 
                          onChange={(e) => handleRemarkChange(idx, e.target.value)} 
                          placeholder="মন্তব্য..." 
                        />
                      </td>
                      <td className="p-1 text-center">
                        <button onClick={() => removeSubject(subj.id)} className="text-red-300 hover:text-red-600 p-2 transition-colors">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="md:hidden bg-blue-50 text-blue-600 text-[10px] px-3 py-2 font-bold italic border-t border-slate-300">
              * ডানে স্ক্রল করে সব ঘর পূরণ করুন
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-200">
          <div><label className={labelClasses}>১ম স্বাক্ষর</label><input name="signatureLabel1" value={student.signatureLabel1} onChange={handleChange} className={inputClasses} /></div>
          <div><label className={labelClasses}>২য় স্বাক্ষর</label><input name="signatureLabel2" value={student.signatureLabel2} onChange={handleChange} className={inputClasses} /></div>
          <div><label className={labelClasses}>৩য় স্বাক্ষর</label><input name="signatureLabel3" value={student.signatureLabel3} onChange={handleChange} className={inputClasses} /></div>
          <div><label className={labelClasses}>৪র্থ স্বাক্ষর</label><input name="signatureLabel4" value={student.signatureLabel4} onChange={handleChange} className={inputClasses} /></div>
        </section>
      </div>
    </div>
  );
};

export default StudentForm;
