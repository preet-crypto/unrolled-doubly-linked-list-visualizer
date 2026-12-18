import React, { useState, useEffect } from 'react';
import { Info, CheckCircle2, Edit3, Save } from 'lucide-react';
import { ABOUT_PROJECT_DATA } from '../data/educationalContent';

const DEFAULT_STUDENT_INFO = {
  studentName: 'Enter Student Name',
  rollNumber: 'Enter Roll / USN',
  course: 'B.E. / B.Tech — Computer Science & Engineering',
  semester: '3rd / 4th Semester',
  institution: 'Enter College / University Name',
  facultyGuide: 'Enter Faculty Guide Name',
};

export default function AboutView() {
  const [studentInfo, setStudentInfo] = useState(() => {
    try {
      const saved = localStorage.getItem('udll_student_info');
      return saved ? { ...DEFAULT_STUDENT_INFO, ...JSON.parse(saved) } : DEFAULT_STUDENT_INFO;
    } catch {
      return DEFAULT_STUDENT_INFO;
    }
  });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('udll_student_info', JSON.stringify(studentInfo));
    } catch {
      // ignore storage errors
    }
  }, [studentInfo]);

  return (
    <div className="space-y-5">
      {/* Header Summary Card */}
      <section className="theme-card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div>
            <span
              className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold mb-2"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
            >
              Subject: {ABOUT_PROJECT_DATA.subject}
            </span>
            <h1 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
              <Info className="w-5 h-5" style={{ color: 'var(--accent)' }} />
              <span>{ABOUT_PROJECT_DATA.title}</span>
            </h1>
          </div>
        </div>

        <div className="theme-elevated p-4 mb-4">
          <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--accent)' }}>
            Primary Objective
          </div>
          <p className="text-sm leading-relaxed">{ABOUT_PROJECT_DATA.objective}</p>
        </div>

        <div className="theme-elevated p-4">
          <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
            Problem Statement
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {ABOUT_PROJECT_DATA.problemStatement}
          </p>
        </div>
      </section>

      {/* Editable Student Information Card */}
      <section className="theme-card p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold">Student & Presentation Details</h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Editable details saved locally in your browser for faculty demonstrations
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEditing((v) => !v)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: editing ? 'var(--success)' : 'var(--accent-soft)',
              color: editing ? '#ffffff' : 'var(--accent-text)',
            }}
          >
            {editing ? <Save className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
            <span>{editing ? 'Done Editing' : 'Edit Details'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { key: 'studentName', label: 'Student Name' },
            { key: 'rollNumber', label: 'Roll Number / USN' },
            { key: 'course', label: 'Course / Department' },
            { key: 'semester', label: 'Semester' },
            { key: 'institution', label: 'College / Institution' },
            { key: 'facultyGuide', label: 'Faculty Guide' },
          ].map((field) => (
            <div key={field.key} className="theme-elevated p-3">
              <label className="text-[11px] font-semibold uppercase tracking-wider block mb-1" style={{ color: 'var(--text-muted)' }}>
                {field.label}
              </label>
              {editing ? (
                <input
                  type="text"
                  value={studentInfo[field.key]}
                  onChange={(e) => setStudentInfo((prev) => ({ ...prev, [field.key]: e.target.value }))}
                  className="theme-input w-full px-2.5 py-1.5 text-sm"
                />
              ) : (
                <div className="text-sm font-medium">{studentInfo[field.key]}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Objectives, Features, Applications, Advantages, Limitations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { title: 'Project Objectives', items: ABOUT_PROJECT_DATA.objectives },
          { title: 'Key Features', items: ABOUT_PROJECT_DATA.features },
          { title: 'Real-World Applications', items: ABOUT_PROJECT_DATA.applications },
          { title: 'Advantages', items: ABOUT_PROJECT_DATA.advantages },
        ].map((section) => (
          <section key={section.title} className="theme-card p-5">
            <h2 className="text-base font-bold mb-3">{section.title}</h2>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {section.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Limitations & Conclusion */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="theme-card p-5">
          <h2 className="text-base font-bold mb-3">Limitations</h2>
          <ul className="space-y-2 text-sm list-disc pl-5" style={{ color: 'var(--text-secondary)' }}>
            {ABOUT_PROJECT_DATA.limitations.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="theme-card p-5">
          <h2 className="text-base font-bold mb-3">Conclusion</h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {ABOUT_PROJECT_DATA.conclusion}
          </p>
        </section>
      </div>
    </div>
  );
}
