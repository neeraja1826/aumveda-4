import React from 'react';
import { X, Calendar, User, Tag, CheckCircle } from 'lucide-react';

export default function ProjectModal({ project, onClose, onOpenContact }) {
  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '780px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="tag-label">{project.category}</span>
            <h3 className="serif-display" style={{ fontSize: '2.1rem' }}>
              {project.title}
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
          {/* Main Showcase Image */}
          <div
            style={{
              width: '100%',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              marginBottom: '1.75rem',
              boxShadow: 'var(--shadow-md)',
              maxHeight: '400px'
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Quick Meta Info Row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1rem',
              padding: '1.2rem',
              backgroundColor: 'var(--bg-card-subtle)',
              borderRadius: 'var(--radius-md)',
              marginBottom: '2rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <User size={18} color="var(--green-primary)" />
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Client</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-heading)' }}>{project.client}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Calendar size={18} color="var(--green-primary)" />
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Year</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-heading)' }}>{project.year}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Tag size={18} color="var(--green-primary)" />
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Discipline</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-heading)' }}>{project.category}</div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h4 className="serif-display" style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>
              Project Overview
            </h4>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', fontSize: '0.95rem' }}>
              {project.summary}
            </p>
          </div>

          {/* Deliverables */}
          {project.deliverables && (
            <div style={{ marginBottom: '1.75rem' }}>
              <h4 className="serif-display" style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>
                Key Deliverables
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                {project.deliverables.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-main)' }}>
                    <CheckCircle size={16} color="var(--green-primary)" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Challenge & Solution */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ padding: '1.2rem', backgroundColor: '#FAF7F2', borderRadius: 'var(--radius-md)' }}>
              <h5 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-heading)', marginBottom: '0.4rem' }}>
                The Challenge
              </h5>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                {project.challenge}
              </p>
            </div>

            <div style={{ padding: '1.2rem', backgroundColor: '#FAF7F2', borderRadius: 'var(--radius-md)' }}>
              <h5 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-heading)', marginBottom: '0.4rem' }}>
                The Solution
              </h5>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                {project.solution}
              </p>
            </div>
          </div>

          {/* Action Footer */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                onClose();
                onOpenContact();
              }}
            >
              Inquire About Similar Healing Protocol
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
