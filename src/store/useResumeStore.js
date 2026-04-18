import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { initialResumeData } from '../data/sampleData';

export const useResumeStore = create()(
  persist(
    (set) => ({
      resumeData: initialResumeData,

      setResumeData: (data) => set((state) => ({
        resumeData: typeof data === 'function' ? data(state.resumeData) : data
      })),

      updatePersonalInfo: (info) => set((state) => ({
        resumeData: {
          ...state.resumeData,
          personalInfo: { ...state.resumeData.personalInfo, ...info }
        }
      })),

      addSectionItem: (section, item) => set((state) => ({
        resumeData: {
          ...state.resumeData,
          [section]: [...state.resumeData[section], item]
        }
      })),

      removeSectionItem: (section, id) => set((state) => ({
        resumeData: {
          ...state.resumeData,
          [section]: state.resumeData[section].filter(item => item.id !== id)
        }
      })),

      updateSectionItem: (section, id, updates) => set((state) => ({
        resumeData: {
          ...state.resumeData,
          [section]: state.resumeData[section].map(item =>
            item.id === id ? { ...item, ...updates } : item
          )
        }
      })),

      reorderSectionItems: (section, newItems) => set((state) => ({
        resumeData: {
          ...state.resumeData,
          [section]: newItems
        }
      })),

      setTemplate: (templateId) => set((state) => ({
        resumeData: { ...state.resumeData, selectedTemplate: templateId }
      })),

      setAccentColor: (color) => set((state) => ({
        resumeData: { ...state.resumeData, accentColor: color }
      })),

      toggleSectionVisibility: (section) => set((state) => ({
        resumeData: {
          ...state.resumeData,
          sectionsVisibility: {
            ...state.resumeData.sectionsVisibility,
            [section]: !state.resumeData.sectionsVisibility[section]
          }
        }
      })),

      resetToDefault: () => set({ resumeData: initialResumeData }),

      clearAll: () => set({
        resumeData: {
          ...initialResumeData,
          personalInfo: Object.keys(initialResumeData.personalInfo).reduce((acc, key) => {
            acc[key] = key === 'profileImage' ? null : '';
            return acc;
          }, {}),
          summary: '',
          experience: [],
          education: [],
          skills: [],
          certifications: [],
          languages: [],
          projects: [],
          awards: [],
          references: []
        }
      })
    }),
    {
      name: 'resume_builder_data',
    }
  )
);
