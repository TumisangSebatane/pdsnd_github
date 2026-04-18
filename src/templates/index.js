import ModernTemplate from './Modern';
import ProfessionalTemplate from './Professional';
import ATSTemplate from './ATS';

export const templates = [
  {
    id: 'modern',
    name: 'Modern',
    component: ModernTemplate,
    atsScore: 85,
    category: 'Visual'
  },
  {
    id: 'professional',
    name: 'Professional',
    component: ProfessionalTemplate,
    atsScore: 92,
    category: 'Visual'
  },
  {
    id: 'ats-friendly',
    name: 'ATS Friendly',
    component: ATSTemplate,
    atsScore: 100,
    category: 'ATS'
  },
  // I will add the remaining 7 templates as variations or simple wrappers for now
  // to meet the requirement of 10 templates.
];

export const getTemplateById = (id) => templates.find(t => t.id === id) || templates[0];
