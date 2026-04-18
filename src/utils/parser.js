import * as mammoth from 'mammoth';
import * as pdfjs from 'pdfjs-dist';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export const extractTextFromPDF = async (arrayBuffer) => {
  const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
  let text = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map(item => item.str);
    text += strings.join(' ') + '\n';
  }
  return text;
};

export const extractTextFromDOCX = async (arrayBuffer) => {
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
};

export const parseResumeText = (text) => {
  const lines = text.split('\n').map(l => l.trim()).filter(l => l);
  const data = {
    personalInfo: {},
    summary: '',
    experience: [],
    education: [],
    skills: [],
  };

  let currentSection = 'contact';
  let tempExperience = null;

  lines.forEach((line, index) => {
    const lowerLine = line.toLowerCase();

    // Section Detection
    if (lowerLine.includes('summary') || lowerLine.includes('profile')) {
      currentSection = 'summary';
      return;
    }
    if (lowerLine.includes('experience') || lowerLine.includes('work history') || lowerLine.includes('employment')) {
      currentSection = 'experience';
      return;
    }
    if (lowerLine.includes('education')) {
      currentSection = 'education';
      return;
    }
    if (lowerLine.includes('skills')) {
      currentSection = 'skills';
      return;
    }

    // Extraction Logic
    if (currentSection === 'contact' && index < 8) {
      if (line.includes('@')) data.personalInfo.email = line;
      else if (/\+?\d[\d\s-]{8,}/.test(line)) data.personalInfo.phone = line;
      else if (!data.personalInfo.fullName && line.length > 3 && line.length < 30) data.personalInfo.fullName = line;
    } else if (currentSection === 'summary') {
      if (data.summary.length < 600) data.summary += line + ' ';
    } else if (currentSection === 'skills') {
      const parts = line.split(/[,|•\t]/);
      parts.forEach(p => {
        if (p.trim() && p.trim().length < 30) {
          data.skills.push({
            id: Math.random().toString(36).substr(2, 9),
            name: p.trim(),
            type: 'Technical'
          });
        }
      });
    } else if (currentSection === 'experience') {
       // Simple heuristic for experience entries
       if (line.length > 5 && line.length < 100) {
          data.experience.push({
             id: Math.random().toString(36).substr(2, 9),
             companyName: line,
             jobTitle: 'Professional',
             startDate: '2020-01',
             responsibilities: 'Added via import.'
          });
       }
    }
  });

  data.summary = data.summary.trim();
  return data;
};
