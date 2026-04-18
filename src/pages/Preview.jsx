import React, { useState, useEffect, useRef } from 'react';
import { useResumeStore } from '../store/useResumeStore';
import { getTemplateById, templates } from '../templates';
import {
  ChevronLeft,
  Download,
  Palette,
  Layout,
  Settings,
  ZoomIn,
  ZoomOut,
  Check,
  Smartphone,
  Tablet,
  Monitor
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';

const Preview = () => {
  const componentRef = useRef();
  const navigate = useNavigate();
  const { resumeData, setTemplate, setAccentColor } = useResumeStore();
  const [zoom, setZoom] = useState(100);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: `${resumeData.personalInfo.fullName.replace(/\s+/g, '_')}_Resume`,
  });
  const [viewMode, setViewMode] = useState('desktop'); // mobile, tablet, desktop

  const templateInfo = getTemplateById(resumeData.selectedTemplate);
  const SelectedTemplate = templateInfo.component;

  const colors = [
    { name: 'Slate', value: '#475569' },
    { name: 'Navy', value: '#1e3a8a' },
    { name: 'Emerald', value: '#059669' },
    { name: 'Maroon', value: '#991b1b' },
    { name: 'Charcoal', value: '#334155' },
    { name: 'Indigo', value: '#4f46e5' },
    { name: 'Teal', value: '#0d9488' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Top Toolbar */}
      <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ChevronLeft size={18} /> Back to Editor
          </button>
          <div className="h-6 w-px bg-gray-200"></div>
          <h1 className="font-bold text-gray-900">Preview & Customize</h1>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setZoom(prev => Math.max(prev - 10, 50))}
              className="p-1.5 hover:bg-white rounded-md transition-all text-gray-600"
            >
              <ZoomOut size={18} />
            </button>
            <span className="text-xs font-bold w-12 text-center text-gray-500">{zoom}%</span>
            <button
              onClick={() => setZoom(prev => Math.min(prev + 10, 150))}
              className="p-1.5 hover:bg-white rounded-md transition-all text-gray-600"
            >
              <ZoomIn size={18} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handlePrint()}
              className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg font-bold text-sm hover:bg-blue-700 transition-all shadow-sm"
            >
              <Download size={18} /> Download PDF
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Customization */}
        <aside className="w-80 bg-white border-r border-gray-200 overflow-y-auto p-6 hidden lg:block">
          <div className="space-y-8">
            <section>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Layout size={14} /> Choose Template
              </h3>
              <div className="space-y-3">
                {templates.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setTemplate(t.id)}
                    className={`w-full text-left p-3 rounded-xl border-2 transition-all ${
                      resumeData.selectedTemplate === t.id
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className={`font-bold text-sm ${resumeData.selectedTemplate === t.id ? 'text-blue-700' : 'text-gray-700'}`}>
                        {t.name}
                      </span>
                      {resumeData.selectedTemplate === t.id && <Check size={14} className="text-blue-600" />}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-gray-400 uppercase px-1.5 py-0.5 bg-gray-100 rounded">
                        {t.category}
                      </span>
                      <span className="text-[10px] font-bold text-green-600">
                        {t.atsScore}% ATS
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Palette size={14} /> Accent Color
              </h3>
              <div className="grid grid-cols-7 gap-2">
                {colors.map(color => (
                  <button
                    key={color.name}
                    onClick={() => setAccentColor(color.value)}
                    title={color.name}
                    className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                      resumeData.accentColor === color.value ? 'border-gray-900 scale-110' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color.value }}
                  >
                    {resumeData.accentColor === color.value && <Check size={14} className="text-white" />}
                  </button>
                ))}
              </div>
            </section>
          </div>
        </aside>

        {/* Main Preview Area */}
        <main className="flex-1 overflow-auto bg-gray-200 p-12 flex justify-center">
          <div
            className="shadow-2xl transition-all duration-300 origin-top bg-white"
            style={{
              transform: `scale(${zoom / 100})`,
              width: '210mm', // A4 Width
            }}
          >
            <div ref={componentRef}>
              <SelectedTemplate data={resumeData} accentColor={resumeData.accentColor} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Preview;
