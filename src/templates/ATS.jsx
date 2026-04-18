import React from 'react';

const ATSTemplate = ({ data }) => {
  const { personalInfo, summary, experience, education, skills } = data;

  return (
    <div className="font-serif text-black p-10 min-h-[1123px] bg-white text-[11pt] leading-snug">
      <header className="text-center mb-4 border-b pb-2">
        <h1 className="text-2xl font-bold uppercase">{personalInfo.fullName}</h1>
        <p className="mt-1">
          {personalInfo.city}, {personalInfo.country} | {personalInfo.phone} | {personalInfo.email}
        </p>
        <p className="mt-1">
          {personalInfo.linkedinUrl} | {personalInfo.portfolioUrl}
        </p>
      </header>

      {summary && (
        <section className="mb-4">
          <h2 className="text-sm font-bold uppercase border-b mb-1">Professional Summary</h2>
          <p className="text-sm">{summary}</p>
        </section>
      )}

      <section className="mb-4">
        <h2 className="text-sm font-bold uppercase border-b mb-2">Work Experience</h2>
        <div className="space-y-3">
          {experience.map(exp => (
            <div key={exp.id}>
              <div className="flex justify-between font-bold">
                <span>{exp.companyName}</span>
                <span>{exp.startDate} – {exp.currentRole ? 'Present' : exp.endDate}</span>
              </div>
              <div className="flex justify-between italic">
                <span>{exp.jobTitle}</span>
                <span>{exp.location}</span>
              </div>
              <div className="text-sm mt-1 ml-4 list-disc whitespace-pre-line">
                {exp.responsibilities}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-4">
        <h2 className="text-sm font-bold uppercase border-b mb-1">Education</h2>
        {education.map(edu => (
          <div key={edu.id} className="mb-2">
            <div className="flex justify-between font-bold">
              <span>{edu.institution}</span>
              <span>{edu.endYear}</span>
            </div>
            <div className="italic">{edu.qualification} in {edu.fieldOfStudy}</div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="text-sm font-bold uppercase border-b mb-1">Skills</h2>
        <p className="text-sm">
          <span className="font-bold">Technical Skills:</span> {skills.filter(s => s.type === 'Technical').map(s => s.name).join(', ')}
        </p>
        <p className="text-sm mt-1">
          <span className="font-bold">Soft Skills:</span> {skills.filter(s => s.type === 'Soft').map(s => s.name).join(', ')}
        </p>
      </section>
    </div>
  );
};

export default ATSTemplate;
