import React from 'react';
import { X, Download, Briefcase, GraduationCap, Award, Check } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose, onShowToast }) {
  if (!isOpen) return null;

  const handleDownload = () => {
    onShowToast('Ayurvedic Guide & Lineage PDF downloaded!');
  };

  const experience = [
    {
      role: 'Master Ayurvedic Herbalist & Clinician',
      company: 'Aumveda Ayurvedic Sanctuary (Portland, OR)',
      period: '2019 — Present',
      desc: 'Conducting clinical Prakriti consultations, compounding custom adaptogenic formulations, and directing seasonal Panchakarma and Ritucharya protocols for 500+ clients.'
    },
    {
      role: 'Senior Ayurvedic Formulation Chemist',
      company: 'Kerala Botanical Laboratories, India & US',
      period: '2016 — 2019',
      desc: 'Formulated classical 26-herb Kumkumadi tailas, adaptogenic spagyric tinctures, and bronze Kansa therapeutic bodywork rituals.'
    },
    {
      role: 'Ayurvedic Marma & Panchakarma Practitioner',
      company: 'Rishikesh Vedic Sanctuary, Himalayas',
      period: '2014 — 2016',
      desc: 'Trained under traditional Vaidyas in pulse diagnostics (Nadi Pariksha) and classical 107 Marma point energy therapy.'
    }
  ];

  const education = [
    {
      degree: 'Doctor of Ayurvedic Medicine (B.A.M.S. & Classical Studies)',
      school: 'Kerala Ayurveda Academy & Gurukula',
      year: '2010 — 2014',
      honors: 'Distinction in Dravyaguna (Botanical Pharmacology)'
    },
    {
      degree: 'Board Certified Ayurvedic Practitioner',
      school: 'National Ayurvedic Medical Association (NAMA)',
      year: '2015',
      honors: 'Fellow of Integrative Botanical Medicine'
    }
  ];

  const skills = [
    'Nadi Pariksha (Pulse Diagnosis)',
    'Dravyaguna (Botanical Herbology)',
    'Tridosha Constitution Analysis',
    'Spagyric & Solar Extractions',
    'Abhyanga & Marma Therapy',
    'Ritucharya Seasonal Detoxes',
    'Agni & Digestive Fire Revival',
    'Classical Medicated Oil Brewing'
  ];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '720px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="tag-label">AYURVEDIC LINEAGE &amp; CREDENTIALS</span>
            <h3 className="serif-display" style={{ fontSize: '2rem' }}>
              Aumveda — Ayurvedic Vaidya
            </h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* Quick Summary */}
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '2rem' }}>
            Board-certified Ayurvedic herbalist with 8+ years of specialized clinical experience in classical botanical medicine, constitutional dosha balance, and holistic restorative protocols.
          </p>

          {/* Work Experience */}
          <div style={{ marginBottom: '2rem' }}>
            <h4 className="serif-display" style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--text-heading)' }}>
              <Briefcase size={18} color="var(--green-primary)" /> Clinical Practice &amp; Alchemy
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {experience.map((exp, idx) => (
                <div key={idx} style={{ paddingLeft: '1rem', borderLeft: '2px solid var(--border-light)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '0.95rem', color: 'var(--text-heading)' }}>{exp.role}</strong>
                    <span style={{ fontSize: '0.78rem', color: 'var(--green-primary)', fontWeight: 600 }}>{exp.period}</span>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>{exp.company}</div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-main)', lineHeight: '1.5' }}>{exp.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Grid */}
          <div style={{ marginBottom: '2rem' }}>
            <h4 className="serif-display" style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--text-heading)' }}>
              <Award size={18} color="var(--green-primary)" /> Ayurvedic Modalities
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
              {skills.map((skill, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.86rem' }}>
                  <Check size={14} color="var(--green-primary)" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div style={{ marginBottom: '2rem' }}>
            <h4 className="serif-display" style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--text-heading)' }}>
              <GraduationCap size={18} color="var(--green-primary)" /> Classical Education &amp; Gurukula
            </h4>
            {education.map((edu, idx) => (
              <div key={idx} style={{ paddingLeft: '1rem', borderLeft: '2px solid var(--border-light)', marginBottom: '0.75rem' }}>
                <strong style={{ fontSize: '0.95rem', color: 'var(--text-heading)' }}>{edu.degree}</strong>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{edu.school} • {edu.year}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--green-primary)' }}>{edu.honors}</div>
              </div>
            ))}
          </div>

          {/* Action Download */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={handleDownload}
            >
              <Download size={16} /> Download Ayurvedic Guide &amp; Lineage PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
