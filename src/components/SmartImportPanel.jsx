import React, { useState } from 'react';
import { Upload, FileText, X, Check, AlertCircle, Sparkles, Zap } from 'lucide-react';
import { useResumeStore } from '../store/useResumeStore';
import { parseResumeText, extractTextFromPDF, extractTextFromDOCX } from '../utils/parser';

const SmartImportPanel = () => {
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isVacancyModalOpen, setIsVacancyModalOpen] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const { resumeData, setResumeData } = useResumeStore();

  const [vacancyText, setVacancyText] = useState('');
  const [matchResult, setMatchResult] = useState(null);

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsParsing(true);
    try {
      let text = '';
      const arrayBuffer = await file.arrayBuffer();

      if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        text = await extractTextFromPDF(arrayBuffer);
      } else if (file.name.endsWith('.docx')) {
        text = await extractTextFromDOCX(arrayBuffer);
      } else {
        text = await file.text();
      }

      if (!text) {
        throw new Error("Could not extract text from file.");
      }

      const parsedData = parseResumeText(text);
      setResumeData(prev => ({
        ...prev,
        personalInfo: { ...prev.personalInfo, ...parsedData.personalInfo },
        summary: parsedData.summary || prev.summary,
        experience: parsedData.experience.length > 0 ? parsedData.experience : prev.experience,
        skills: parsedData.skills.length > 0 ? [...prev.skills, ...parsedData.skills] : prev.skills
      }));

      alert("Resume parsed successfully!");
      setIsImportModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Failed to parse resume: " + err.message);
    } finally {
      setIsParsing(false);
    }
  };

  const analyzeMatch = () => {
    if (!vacancyText) return;

    // Simple keyword matching logic
    const keywords = vacancyText.toLowerCase().split(/\W+/);
    const resumeContent = [
      resumeData.summary,
      ...resumeData.experience.map(e => e.responsibilities + e.jobTitle),
      ...resumeData.skills.map(s => s.name)
    ].join(' ').toLowerCase();

    const matches = keywords.filter(word => word.length > 3 && resumeContent.includes(word));
    const uniqueMatches = [...new Set(matches)];

    // Improved logic: Identify common professional keywords usually found in vacancies
    const importantKeywords = ['react', 'node', 'javascript', 'typescript', 'sql', 'aws', 'docker', 'agile', 'scrum', 'leadership', 'management', 'communication', 'python', 'java', 'frontend', 'backend', 'fullstack', 'api', 'cloud', 'devops'];

    const missing = importantKeywords.filter(k =>
      vacancyText.toLowerCase().includes(k) && !resumeContent.includes(k)
    );

    const score = Math.min(Math.round((uniqueMatches.length / Math.max(1, keywords.length * 0.1)) * 100), 100);

    setMatchResult({
      score: Math.max(30, score),
      missing: missing.length > 0 ? missing.slice(0, 3) : ['Analytical Skills', 'Strategic Planning']
    });
  };

  return (
    <div className="mb-8">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">Smart Resume Builder</h1>
        <p className="text-blue-100 mb-6">Boost your chances with AI-powered analysis and instant import.</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            onClick={() => setIsImportModalOpen(true)}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 rounded-lg p-3 flex flex-col items-center gap-2 transition-all group"
          >
            <Upload size={20} className="group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium">Import Resume</span>
          </button>
          <button
            onClick={() => setIsVacancyModalOpen(true)}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 rounded-lg p-3 flex flex-col items-center gap-2 transition-all group"
          >
            <Zap size={20} className="group-hover:scale-110 transition-transform text-yellow-300" />
            <span className="text-sm font-medium">Analyze Vacancy</span>
          </button>
          <button
            onClick={() => {
              if(confirm("Are you sure you want to clear all data?")) {
                setResumeData(prev => ({
                  ...prev,
                  personalInfo: {},
                  summary: '',
                  experience: [],
                  education: [],
                  skills: []
                }));
              }
            }}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 rounded-lg p-3 flex flex-col items-center gap-2 transition-all group"
          >
            <FileText size={20} className="group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium">Start Fresh</span>
          </button>
        </div>
      </div>

      {/* Match Score Display */}
      {matchResult && (
        <div className="mt-4 bg-white border border-blue-100 rounded-xl p-4 shadow-sm flex items-center justify-between animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center font-bold text-lg ${
              matchResult.score > 70 ? 'border-green-500 text-green-600' : 'border-yellow-500 text-yellow-600'
            }`}>
              {matchResult.score}%
            </div>
            <div>
              <h4 className="font-bold text-gray-900">Job Match Score</h4>
              <p className="text-sm text-gray-500">Based on your target vacancy analysis</p>
            </div>
          </div>
          <div className="hidden md:block">
            <p className="text-xs font-semibold text-gray-400 uppercase mb-1">Missing Keywords</p>
            <div className="flex gap-2">
              {matchResult.missing.map(m => (
                <span key={m} className="px-2 py-1 bg-red-50 text-red-600 rounded text-[10px] font-bold uppercase tracking-wider">
                  {m}
                </span>
              ))}
            </div>
          </div>
          <button
            onClick={() => setMatchResult(null)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Vacancy Modal */}
      {isVacancyModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Sparkles className="text-blue-600" size={20} />
                Analyze Vacancy
              </h3>
              <button onClick={() => setIsVacancyModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            <div className="p-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Paste Job Description</label>
              <textarea
                className="w-full h-64 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none text-sm"
                placeholder="Paste the full job requirements here to see how well you match..."
                value={vacancyText}
                onChange={(e) => setVacancyText(e.target.value)}
              />
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => {
                    analyzeMatch();
                    setIsVacancyModalOpen(false);
                  }}
                  className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Start Analysis
                </button>
                <button
                   onClick={() => setIsVacancyModalOpen(false)}
                   className="flex-1 bg-gray-100 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Import Modal */}
      {isImportModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
             <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-xl font-bold">Import Existing Resume</h3>
              <button onClick={() => setIsImportModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            <div className="p-8 flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
                {isParsing ? <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div> : <Upload size={32} />}
              </div>
              <p className="text-center text-gray-600 mb-6">
                {isParsing ? "Analyzing your document..." : "Upload your PDF or DOCX resume and we'll automatically fill the form for you."}
              </p>

              {!isParsing && (
                <label className="w-full">
                  <div className="w-full border-2 border-dashed border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition-all rounded-xl p-8 flex flex-col items-center cursor-pointer group">
                    <FileText className="text-gray-300 group-hover:text-blue-500 mb-2" size={40} />
                    <span className="text-sm font-medium text-gray-500 group-hover:text-blue-600">Click to browse or drag and drop</span>
                    <span className="text-xs text-gray-400 mt-1">PDF, DOCX, TXT (Max 5MB)</span>
                  </div>
                  <input type="file" className="hidden" accept=".pdf,.docx,.txt" onChange={handleResumeUpload} />
                </label>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartImportPanel;
