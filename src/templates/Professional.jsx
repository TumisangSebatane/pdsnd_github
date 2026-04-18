import React from 'react';

const ProfessionalTemplate = ({ data, accentColor }) => {
  const { personalInfo, summary, experience, education, skills } = data;

  return (
    <div className="font-serif text-gray-900 p-12 min-h-[1123px] bg-white text-center">
      <header className="mb-8 border-b-2 pb-8" style={{ borderColor: accentColor }}>
        <h1 className="text-4xl font-black uppercase tracking-widest mb-2" style={{ color: accentColor }}>
          {personalInfo.fullName}
        </h1>
        <div className="flex justify-center gap-4 text-sm font-medium text-gray-600 uppercase tracking-wider">
          <span>{personalInfo.email}</span>
          <span>•</span>
          <span>{personalInfo.phone}</span>
          <span>•</span>
          <span>{personalInfo.city}, {personalInfo.country}</span>
        </div>
      </header>

      <div className="text-left max-w-3xl mx-auto space-y-8">
        {summary && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] mb-3 pb-1 border-b" style={{ color: accentColor }}>
              Profile
            </h2>
            <p className="text-sm leading-relaxed text-gray-700 italic">{summary}</p>
          </section>
        )}

        <section>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] mb-4 pb-1 border-b" style={{ color: accentColor }}>
            Experience
          </h2>
          <div className="space-y-6">
            {experience.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-base">{exp.companyName}</h3>
                  <span className="text-xs font-semibold uppercase">{exp.startDate} — {exp.currentRole ? 'Present' : exp.endDate}</span>
                </div>
                <div className="text-sm italic text-gray-600 mb-2">{exp.jobTitle} | {exp.location}</div>
                <p className="text-sm text-gray-700 leading-normal">{exp.responsibilities}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-12">
           <section>
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] mb-3 pb-1 border-b" style={{ color: accentColor }}>
              Education
            </h2>
            <div className="space-y-4">
              {education.map(edu => (
                <div key={edu.id}>
                  <h3 className="text-sm font-bold">{edu.institution}</h3>
                  <p className="text-xs text-gray-600">{edu.qualification} in {edu.fieldOfStudy}</p>
                  <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-tighter">{edu.startYear} — {edu.endYear}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] mb-3 pb-1 border-b" style={{ color: accentColor }}>
              Expertise
            </h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              {skills.map(skill => (
                <div key={skill.id} className="text-xs text-gray-700 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }}></span>
                  {skill.name}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalTemplate;
