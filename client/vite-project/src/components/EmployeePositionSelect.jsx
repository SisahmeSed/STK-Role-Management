import React, { useState, useEffect } from 'react';
import { roleService } from '../services/roleService';

export default function EmployeePositionSelect({ value, onChange, disabled }) {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    roleService.getAll(true).then(setRoles).finally(() => setLoading(false));
  }, []);

  const selected = roles.find((r) => r._id === value || r.name === value);

  return (
    <div style={styles.wrapper}>
      <label style={styles.label}></label>
      <div
        style={{ ...styles.selector, opacity: disabled ? 0.6 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}
        onClick={() => !disabled && setOpen((o) => !o)}
      >
        <span style={{ color: selected ? '#111827' : '#9ca3af' }}>
          {loading ? 'Loading...' : selected ? selected.name : 'Select position'}
        </span>
        <span style={{ fontSize: 12, color: '#9ca3af' }}>{open ? '▲' : '▼'}</span>
      </div>

      {open && !loading && (
        <div style={styles.dropdown}>
          {roles.length === 0 ? (
            <p style={styles.dropMsg}>No positions available</p>
          ) : (
            roles.map((role) => (
              <div
                key={role._id}
                style={{ ...styles.option, background: selected?._id === role._id ? '#eff6ff' : 'transparent', color: selected?._id === role._id ? '#2563eb' : '#111827' }}
                onClick={() => { onChange(role); setOpen(false); }}
              >
                <span style={styles.optionName}>{role.name}</span>
                {role.description ? <span style={styles.optionDesc}>{role.description}</span> : null}
                {selected?._id === role._id && <span style={styles.check}>✓</span>}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    position: 'relative',
    fontFamily: 'Inter, sans-serif',
    marginBottom: 16,
    marginTop: 10,
  },

  label: {
    display: 'block',
    fontSize: 13,
    fontWeight: 600,
    color: '#0059e7',
    marginBottom: 6,
  },

  selector: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 16px',
    border: '1.5px solid #e5e7eb',
    borderRadius: 10,
    background: '#fff',
    fontSize: 14,
  },

  dropdown: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    zIndex: 100,
    background: '#fff',
    border: '1.5px solid #e5e7eb',
    borderRadius: 10,
    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
    maxHeight: 240,
    overflowY: 'auto',
    marginTop: 4,
  },

  option: {
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    padding: '12px 16px',
    borderBottom: '1px solid #f3f4f6',
    cursor: 'pointer',
  },

  optionName: {
    fontSize: 14,
    fontWeight: 500,
  },

  optionDesc: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 2,
  },

  check: {
    position: 'absolute',
    top: '50%',
    right: 16,
    transform: 'translateY(-50%)',
    color: '#2563eb',
    fontWeight: 700,
  },

  dropMsg: {
    padding: 16,
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
  },
};