import React, { useState, useEffect, useCallback } from 'react';
import StudentForm from './components/StudentForm';
import TranscriptLayout from './components/TranscriptLayout';
import { StudentInfo, ClassTemplate, SubjectMarks } from './types';
import { DEFAULT_SUBJECTS, INSTITUTION_NAME, DOCUMENT_TITLE, FONT_OPTIONS } from './constants';

const App: React.FC = () => {
  const createNewSubject = (name: string = ''): SubjectMarks => ({
    id: Math.random().toString(36).substr(2, 9),
    name,
    exams: {
      monthly1: { learning: null, written: null },
      halfYearly: { learning: null, written: null },
      monthlyAnnual: { learning: null, written: null },
      annual: { learning: null, written: null },
    },
    total: 0,
    remarks: ''
  });

  const createEmptyStudent = (): StudentInfo => ({
    id: Date.now().toString(),
    name: '',
    studentId: '',
    className: '',
    section: '',
    roll: '',
    examTypeLabel: '',
    institutionName: INSTITUTION_NAME,
    documentTitle: DOCUMENT_TITLE,
    signatureLabel1: 'ক্লাস টিচার :',
    signatureLabel2: 'একাডেমিক ইনচার্জ :',
    signatureLabel3: 'ভাইস প্রিন্সিপাল :',
    signatureLabel4: 'প্রিন্সিপাল :',
    selectedFont: FONT_OPTIONS[0].value,
    pageOrientation: 'portrait',
    subjects: DEFAULT_SUBJECTS.map(name => createNewSubject(name))
  });

  const [currentStudent, setCurrentStudent] = useState<StudentInfo>(createEmptyStudent());
  const [savedStudents, setSavedStudents] = useState<StudentInfo[]>([]);
  const [templates, setTemplates] = useState<ClassTemplate[]>([]);
  const [showSaved, setShowSaved] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  
  const [autoSave, setAutoSave] = useState(() => {
    return localStorage.getItem('auto_save_enabled') === 'true';
  });

  useEffect(() => {
    document.body.classList.remove('portrait-mode', 'landscape-mode');
    document.body.classList.add(`${currentStudent.pageOrientation}-mode`);
    
    const styleEl = document.getElementById('dynamic-print-style');
    if (styleEl) {
      styleEl.innerHTML = `@media print { @page { size: A4 ${currentStudent.pageOrientation}; margin: 0; } }`;
    }
  }, [currentStudent.pageOrientation]);

  useEffect(() => {
    const studentsData = localStorage.getItem('madrasa_transcripts');
    const templatesData = localStorage.getItem('madrasa_templates');
    if (studentsData) setSavedStudents(JSON.parse(studentsData));
    if (templatesData) setTemplates(JSON.parse(templatesData));
  }, []);

  const handleSaveStudent = useCallback((studentToSave: StudentInfo) => {
    setSaveStatus('saving');
    setSavedStudents(prev => {
      const updated = [...prev];
      const index = updated.findIndex(s => s.id === studentToSave.id);
      if (index > -1) updated[index] = studentToSave;
      else updated.push(studentToSave);
      localStorage.setItem('madrasa_transcripts', JSON.stringify(updated));
      return updated;
    });
    
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 500);
  }, []);

  useEffect(() => {
    if (autoSave) {
      const timeoutId = setTimeout(() => {
        handleSaveStudent(currentStudent);
      }, 1000);
      return () => clearTimeout(timeoutId);
    }
  }, [currentStudent, autoSave, handleSaveStudent]);

  useEffect(() => {
    localStorage.setItem('auto_save_enabled', autoSave.toString());
  }, [autoSave]);

  const handleSaveTemplate = () => {
    const name = prompt('টেমপ্লেটের একটি নাম দিন (যেমন: ক্লাস ৯ জেনারেল):');
    if (!name) return;
    
    const newTemplate: ClassTemplate = {
      id: Date.now().toString(),
      templateName: name,
      institutionName: currentStudent.institutionName,
      documentTitle: currentStudent.documentTitle,
      examTypeLabel: currentStudent.examTypeLabel,
      selectedFont: currentStudent.selectedFont,
      pageOrientation: currentStudent.pageOrientation,
      signatureLabels: [
        currentStudent.signatureLabel1,
        currentStudent.signatureLabel2,
        currentStudent.signatureLabel3,
        currentStudent.signatureLabel4
      ],
      subjectNames: currentStudent.subjects.map(s => s.name)
    };

    const updated = [...templates, newTemplate];
    setTemplates(updated);
    localStorage.setItem('madrasa_templates', JSON.stringify(updated));
    alert('টেমপ্লেট সফলভাবে সংরক্ষিত হয়েছে!');
  };

  const applyTemplate = (template: ClassTemplate) => {
    setCurrentStudent(prev => ({
      ...prev,
      institutionName: template.institutionName,
      documentTitle: template.documentTitle,
      examTypeLabel: template.examTypeLabel,
      selectedFont: template.selectedFont || FONT_OPTIONS[0].value,
      pageOrientation: template.pageOrientation || 'portrait',
      signatureLabel1: template.signatureLabels[0],
      signatureLabel2: template.signatureLabels[1],
      signatureLabel3: template.signatureLabels[2],
      signatureLabel4: template.signatureLabels[3],
      subjects: template.subjectNames.map(name => createNewSubject(name))
    }));
    setShowTemplates(false);
  };

  const deleteTemplate = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('আপনি কি এই টেমপ্লেটটি মুছতে চান?')) {
      const updated = templates.filter(t => t.id !== id);
      setTemplates(updated);
      localStorage.setItem('madrasa_templates', JSON.stringify(updated));
    }
  };

  const deleteStudent = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('আপনি কি এই শিক্ষার্থীর তথ্য মুছে ফেলতে চান?')) {
      const updated = savedStudents.filter(s => s.id !== id);
      setSavedStudents(updated);
      localStorage.setItem('madrasa_transcripts', JSON.stringify(updated));
      if (currentStudent.id === id) {
        setCurrentStudent(createEmptyStudent());
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-serif overflow-x-hidden">
      <header className="bg-slate-900 text-white p-3 lg:p-4 shadow-xl no-print sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-3 self-start sm:self-center">
            <div className="bg-blue-600 p-2 rounded-lg hidden xs:block">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 lg:h-6 lg:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg lg:text-xl font-black leading-tight">ট্রান্সক্রিপ্ট ম্যানেজার</h1>
              <div className="flex items-center gap-2">
                <p className="text-[10px] text-blue-400 uppercase font-bold tracking-widest hidden xs:block">Professional Suite</p>
                {saveStatus !== 'idle' && (
                  <div className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse ${saveStatus === 'saving' ? 'bg-orange-500/20 text-orange-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${saveStatus === 'saving' ? 'bg-orange-400 animate-bounce' : 'bg-emerald-400'}`}></div>
                    {saveStatus === 'saving' ? 'সংরক্ষণ হচ্ছে...' : 'সংরক্ষিত'}
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2 w-full sm:w-auto">
            <button 
              onClick={() => setAutoSave(!autoSave)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all border ${autoSave ? 'bg-blue-600/10 border-blue-500/50 text-blue-400' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
            >
              <span className="text-[10px] lg:text-xs font-bold uppercase tracking-wider">অটো-সেভ</span>
              <div className={`relative w-8 h-4 rounded-full transition-colors ${autoSave ? 'bg-blue-500' : 'bg-slate-600'}`}>
                <div className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform transform ${autoSave ? 'translate-x-4' : 'translate-x-0'}`}></div>
              </div>
            </button>

            <button onClick={() => setShowTemplates(!showTemplates)} className="bg-slate-800 hover:bg-slate-700 text-white py-1.5 px-3 rounded-lg flex items-center gap-2 border border-slate-700 text-xs sm:text-sm">
              টেমপ্লেট ({templates.length})
            </button>
            <button onClick={() => setShowSaved(!showSaved)} className="bg-slate-800 hover:bg-slate-700 text-white py-1.5 px-3 rounded-lg flex items-center gap-2 border border-slate-700 text-xs sm:text-sm">
              শিক্ষার্থী ({savedStudents.length})
            </button>
            <button onClick={() => window.print()} className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-1.5 px-4 rounded-lg flex items-center gap-2 shadow-lg active:scale-95 text-xs sm:text-sm">
              প্রিন্ট
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1600px] mx-auto w-full p-3 md:p-6 space-y-6">
        {showTemplates && (
          <div className="no-print bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden animate-in slide-in-from-top duration-300">
            <div className="p-4 bg-slate-50 border-b flex justify-between items-center">
              <h3 className="font-bold text-slate-800 text-sm sm:text-base">ক্লাস টেমপ্লেটসমূহ</h3>
              <button onClick={handleSaveTemplate} className="bg-blue-600 text-white px-3 py-1.5 rounded-md text-xs font-bold hover:bg-blue-700">+ নতুন</button>
            </div>
            <div className="p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-h-[300px] overflow-y-auto">
              {templates.length === 0 ? <div className="col-span-full py-6 text-center text-slate-400 text-xs">কোন টেমপ্লেট নেই</div> : 
                templates.map(t => (
                  <div key={t.id} onClick={() => applyTemplate(t)} className="group relative p-3 rounded-lg cursor-pointer border border-slate-200 bg-white hover:border-blue-300 hover:shadow-md transition-all">
                    <div className="font-bold text-slate-800 text-xs sm:text-sm">{t.templateName}</div>
                    <div className="text-[10px] text-slate-500 mt-1">{t.subjectNames.length} টি বিষয়</div>
                    <button onClick={(e) => deleteTemplate(t.id, e)} className="absolute top-2 right-2 text-slate-300 hover:text-red-500 p-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                  </div>
                ))
              }
            </div>
          </div>
        )}

        {showSaved && (
          <div className="no-print bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden animate-in slide-in-from-top duration-300">
            <div className="p-4 bg-slate-50 border-b flex justify-between items-center">
              <h3 className="font-bold text-slate-800 text-sm sm:text-base">সংরক্ষিত শিক্ষার্থী</h3>
              <button onClick={() => setShowSaved(false)} className="text-slate-400 p-1 hover:bg-slate-100 rounded">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-h-[300px] overflow-y-auto">
              {savedStudents.length === 0 ? <div className="col-span-full py-6 text-center text-slate-400 text-xs">কোন রেকর্ড নেই</div> : 
                savedStudents.map(s => (
                  <div key={s.id} onClick={() => { setCurrentStudent(s); setShowSaved(false); }} className={`group relative p-3 rounded-lg cursor-pointer border-2 transition-all ${currentStudent.id === s.id ? 'border-blue-500 bg-blue-50' : 'border-slate-100 bg-white hover:border-slate-300'}`}>
                    <div className="font-bold text-slate-800 truncate text-xs sm:text-sm">{s.name || 'নামহীন'}</div>
                    <div className="text-[10px] text-slate-500">শ্রেণি: {s.className} | রোল: {s.roll}</div>
                    <button onClick={(e) => deleteStudent(s.id, e)} className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 p-1 transition-opacity">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                  </div>
                ))
              }
            </div>
          </div>
        )}

        <div className={`flex gap-6 items-start ${currentStudent.pageOrientation === 'landscape' ? 'flex-col' : 'flex-col xl:flex-row'}`}>
          <section className="flex-1 w-full no-print">
            <StudentForm 
              student={currentStudent} 
              onUpdate={setCurrentStudent} 
              onSave={() => handleSaveStudent(currentStudent)} 
              onNew={() => setCurrentStudent(createEmptyStudent())} 
            />
          </section>
          
          <section className={`w-full mx-auto print:static ${currentStudent.pageOrientation === 'portrait' ? 'xl:w-auto sticky top-[80px]' : ''}`}>
            <div className="bg-white p-2 shadow-2xl rounded-lg border border-slate-200 print:p-0 print:border-none print:shadow-none min-w-0">
              <div className="preview-container">
                <div className="preview-scale-wrapper">
                  <TranscriptLayout student={currentStudent} />
                </div>
              </div>
            </div>
            <p className="no-print text-center text-[10px] text-slate-400 mt-4 uppercase font-bold tracking-widest">
              A4 {currentStudent.pageOrientation === 'portrait' ? 'Portrait' : 'Landscape'} Document Preview
            </p>
          </section>
        </div>
      </main>
      
      {/* DEVELOPER CREDENTIALS SECTION */}
      <footer className="no-print py-6 text-center border-t border-slate-200 bg-white mt-auto">
        <p className="text-xs text-slate-500 font-bold">© ২০২৫ মাদ্রাসা ডিজিটাল ট্রান্সক্রিপ্ট ম্যানেজমেন্ট সিস্টেম</p>
        <div className="mt-2 text-[10px] text-slate-400 font-medium flex items-center justify-center gap-1">
            <span>Developed by</span>
            <a className="text-blue-500 font-bold"  href="https://www.linkedin.com/in/rakibulhashanrabbi/">Rakibul Hashan</a>
        </div>
      </footer>
    </div>
  );
};

export default App;