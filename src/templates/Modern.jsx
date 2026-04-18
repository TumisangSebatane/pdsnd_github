import React from 'react';

const ModernTemplate = ({ data, accentColor }) => {
  const { personalInfo, summary, experience, education, skills } = data;

  return (
    <div className="font-sans text-gray-800 p-8 min-h-[1123px] bg-white">
      <header className="border-b-4 pb-6 mb-6" style={{ borderColor: accentColor }}>
        <h1 className="text-4xl font-bold uppercase tracking-tight" style={{ color: accentColor }}>
          {personalInfo.fullName}
        </h1>
        <p className="text-xl text-gray-600 mt-1 font-medium">{personalInfo.professionalTitle}</p>

        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm text-gray-500">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.city && <span>{personalInfo.city}, {personalInfo.country}</span>}
          {personalInfo.linkedinUrl && <span className="text-blue-600 underline">LinkedIn</span>}
        </div>
      </header>

      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2 space-y-8">
          {summary && (
            <section>
              <h2 className="text-lg font-bold uppercase border-b-2 mb-3 pb-1" style={{ borderColor: accentColor, color: accentColor }}>
                Professional Summary
              </h2>
              <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
            </section>
          )}

          <section>
            <h2 className="text-lg font-bold uppercase border-b-2 mb-4 pb-1" style={{ borderColor: accentColor, color: accentColor }}>
              Work Experience
            </h2>
            <div className="space-y-6">
              {experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-gray-900">{exp.jobTitle}</h3>
                    <span className="text-xs font-semibold text-gray-500">
                      {exp.startDate} — {exp.currentRole ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-gray-600 mb-2">{exp.companyName} | {exp.location}</div>
                  <p className="text-sm text-gray-700 whitespace-pre-line">{exp.responsibilities}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-1 space-y-8">
          <section>
            <h2 className="text-lg font-bold uppercase border-b-2 mb-3 pb-1" style={{ borderColor: accentColor, color: accentColor }}>
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <span key={skill.id} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium border border-gray-200">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold uppercase border-b-2 mb-3 pb-1" style={{ borderColor: accentColor, color: accentColor }}>
              Education
            </h2>
            <div className="space-y-4">
              {education.map(edu => (
                <div key={edu.id}>
                  <h3 className="text-sm font-bold text-gray-900">{edu.qualification}</h3>
                  <p className="text-xs text-gray-600">{edu.institution}</p>
                  <p className="text-[10px] text-gray-400 mt-1">{edu.startYear} — {edu.endYear}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ModernTemplate;
