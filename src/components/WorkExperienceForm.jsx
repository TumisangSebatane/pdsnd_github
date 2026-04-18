import React from 'react';
import { useResumeStore } from '../store/useResumeStore';
import { Briefcase, Plus, Trash2, GripVertical, ChevronDown, ChevronUp } from 'lucide-react';

const WorkExperienceForm = () => {
  const { resumeData, addSectionItem, removeSectionItem, updateSectionItem } = useResumeStore();
  const { experience } = resumeData;

  const handleAdd = () => {
    addSectionItem('experience', {
      id: Date.now().toString(),
      companyName: '',
      jobTitle: '',
      location: '',
      startDate: '',
      endDate: '',
      currentRole: false,
      responsibilities: '',
      achievements: ''
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mt-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <span className="p-2 bg-blue-50 text-blue-600 rounded-lg">
            <Briefcase size={20} />
          </span>
          Work Experience
        </h2>
        <button
          onClick={handleAdd}
          className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
        >
          <Plus size={16} /> Add Experience
        </button>
      </div>

      <div className="space-y-6">
        {experience.map((item, index) => (
          <div key={item.id} className="p-4 border border-gray-200 rounded-lg relative group">
            <button
              onClick={() => removeSectionItem('experience', item.id)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={18} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-full md:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                <input
                  type="text"
                  value={item.companyName}
                  onChange={(e) => updateSectionItem('experience', item.id, { companyName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="col-span-full md:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                <input
                  type="text"
                  value={item.jobTitle}
                  onChange={(e) => updateSectionItem('experience', item.id, { jobTitle: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  type="text"
                  value={item.location}
                  onChange={(e) => updateSectionItem('experience', item.id, { location: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <input
                    type="month"
                    value={item.startDate}
                    onChange={(e) => updateSectionItem('experience', item.id, { startDate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                {!item.currentRole && (
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                    <input
                      type="month"
                      value={item.endDate}
                      onChange={(e) => updateSectionItem('experience', item.id, { endDate: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                )}
              </div>
              <div className="col-span-full">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.currentRole}
                    onChange={(e) => updateSectionItem('experience', item.id, { currentRole: e.target.checked })}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">I am currently working in this role</span>
                </label>
              </div>
              <div className="col-span-full">
                <label className="block text-sm font-medium text-gray-700 mb-1">Responsibilities & Achievements</label>
                <textarea
                  value={item.responsibilities}
                  onChange={(e) => updateSectionItem('experience', item.id, { responsibilities: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                  placeholder="Describe your role and impact..."
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {experience.length === 0 && (
        <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
          <p className="text-gray-500">No work experience added yet.</p>
        </div>
      )}
    </div>
  );
};

export default WorkExperienceForm;
