import React from 'react';
import { useResumeStore } from '../store/useResumeStore';
import { Eye, FileText, Download, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MiniPreview = () => {
  const navigate = useNavigate();
  const { resumeData } = useResumeStore();
  const { personalInfo, summary, accentColor } = resumeData;

  return (
    <div className="sticky top-6 bg-white p-4 rounded-lg shadow-md border border-gray-100 overflow-hidden">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
          <Eye size={16} /> Live Preview
        </h3>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
      </div>

      <div className="bg-gray-50 rounded border border-gray-200 aspect-[1/1.4] overflow-hidden scale-90 origin-top p-4 text-[6px] transition-all duration-300">
        <div style={{ borderColor: accentColor }} className="border-t-4 pt-2">
          <h1 className="text-sm font-bold m-0" style={{ color: accentColor }}>{personalInfo.fullName || 'Full Name'}</h1>
          <p className="text-[8px] text-gray-600 m-0">{personalInfo.professionalTitle || 'Professional Title'}</p>

          <div className="flex gap-2 mt-2 border-b pb-1 text-gray-500">
            <span>{personalInfo.email}</span>
            <span>{personalInfo.phone}</span>
          </div>

          <div className="mt-2">
            <h2 className="font-bold border-b pb-0.5 mb-1" style={{ color: accentColor }}>Summary</h2>
            <p className="text-gray-700 leading-tight">
              {summary || 'Start typing your professional summary to see it here...'}
            </p>
          </div>

          <div className="mt-2">
            <h2 className="font-bold border-b pb-0.5 mb-1" style={{ color: accentColor }}>Experience</h2>
            {resumeData.experience.map(exp => (
              <div key={exp.id} className="mb-1">
                <div className="flex justify-between font-bold">
                  <span>{exp.companyName || 'Company'}</span>
                  <span>{exp.startDate} - {exp.currentRole ? 'Present' : exp.endDate}</span>
                </div>
                <div className="italic">{exp.jobTitle}</div>
              </div>
            ))}
          </div>

          {/* Visual representations of other sections */}
          <div className="mt-2 opacity-50">
            <div className="h-1 w-20 bg-gray-200 mb-1"></div>
            <div className="h-1 w-full bg-gray-100 mb-1"></div>
            <div className="h-1 w-full bg-gray-100"></div>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>Completion</span>
          <span>85%</span>
        </div>
        <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
          <div className="bg-green-500 h-full w-[85%]"></div>
        </div>
        <button
          onClick={() => navigate('/preview')}
          className="w-full mt-4 py-2 bg-blue-600 text-white rounded-lg flex items-center justify-center gap-2 text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Download size={16} /> Finish & Download
        </button>
      </div>
    </div>
  );
};

export default MiniPreview;
