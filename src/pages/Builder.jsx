import React from 'react';
import PersonalInfoForm from '../components/PersonalInfoForm';
import WorkExperienceForm from '../components/WorkExperienceForm';
import MiniPreview from '../components/MiniPreview';
import SmartImportPanel from '../components/SmartImportPanel';
import { useResumeStore } from '../store/useResumeStore';
import { FileText, GraduationCap, Code, FolderGit2, Plus } from 'lucide-react';

const Builder = () => {
  const { resumeData, setResumeData } = useResumeStore();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <FileText className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">Resume<span className="text-blue-600">Forge</span></span>
          </div>

          <nav className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
              Autosaved
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Main Form Area */}
          <div className="lg:col-span-8 space-y-6">

            <SmartImportPanel />

            <PersonalInfoForm />

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <span className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <FileText size={20} />
                </span>
                Professional Summary
              </h2>
              <textarea
                value={resumeData.summary}
                onChange={(e) => setResumeData(prev => ({ ...prev, summary: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                rows={5}
                placeholder="Write a brief professional overview..."
              />
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                <span>{resumeData.summary.length} / 600 characters</span>
                {resumeData.summary.length > 600 && <span className="text-red-500">Too long</span>}
              </div>
            </div>

            <WorkExperienceForm />

            <div className="flex flex-wrap gap-4 mt-8">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                <GraduationCap size={18} /> Add Education
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                <Code size={18} /> Add Skills
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                <FolderGit2 size={18} /> Add Projects
              </button>
            </div>
          </div>

          {/* Sidebar Preview */}
          <div className="lg:col-span-4">
            <MiniPreview />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Builder;
