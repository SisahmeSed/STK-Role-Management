import React, { useState } from 'react';
import EmployeePositionSelect from '../components/EmployeePositionSelect';
import TimePickerModal from '../components/TimePickerModal';
import Logo from '../assets/images/logo.png';

export default function EmployeeSchedule({ isOpen, onClose }) {
  const [form, setForm] = useState({
    timeIn: '',
    timeOut: '',
    breaks: 0,
    position: null,
  });

  const [saved, setSaved] = useState(false);
  const [timePickerOpen, setTimePickerOpen] = useState(false);
  const [currentTimeField, setCurrentTimeField] = useState(null);

  const handleSubmit = () => {
    if (!form.position) return alert('Please select a position!');
    console.log('Schedule saved:', form);
    onClose();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const formatTime = (time24) => {
    if (!time24) return 'Select time';
    const [hours, minutes] = time24.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const handleTimeConfirm = (time) => {
    if (currentTimeField === 'timeIn') {
      setForm({ ...form, timeIn: time });
    } else if (currentTimeField === 'timeOut') {
      setForm({ ...form, timeOut: time });
    }
    setTimePickerOpen(false);
  };

  const openTimePicker = (field) => {
    setCurrentTimeField(field);
    setTimePickerOpen(true);
  };

  return (
    <>

     {/* ── Toast ── */}
{saved && (
  <div style={styles.toast}>
    {/* Wave background */}
    <svg style={styles.toastWave} viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M0,256L11.4,240C22.9,224,46,192,69,192C91.4,192,114,224,137,234.7C160,245,183,235,206,213.3C228.6,192,251,160,274,149.3C297.1,139,320,149,343,181.3C365.7,213,389,267,411,282.7C434.3,299,457,277,480,250.7C502.9,224,526,192,549,181.3C571.4,171,594,181,617,208C640,235,663,277,686,256C708.6,235,731,149,754,122.7C777.1,96,800,128,823,165.3C845.7,203,869,245,891,224C914.3,203,937,117,960,112C982.9,107,1006,181,1029,197.3C1051.4,213,1074,171,1097,144C1120,117,1143,107,1166,133.3C1188.6,160,1211,224,1234,218.7C1257.1,213,1280,139,1303,133.3C1325.7,128,1349,192,1371,192C1394.3,192,1417,128,1429,96L1440,64L1440,320L1428.6,320C1417.1,320,1394,320,1371,320C1348.6,320,1326,320,1303,320C1280,320,1257,320,1234,320C1211.4,320,1189,320,1166,320C1142.9,320,1120,320,1097,320C1074.3,320,1051,320,1029,320C1005.7,320,983,320,960,320C937.1,320,914,320,891,320C868.6,320,846,320,823,320C800,320,777,320,754,320C731.4,320,709,320,686,320C662.9,320,640,320,617,320C594.3,320,571,320,549,320C525.7,320,503,320,480,320C457.1,320,434,320,411,320C388.6,320,366,320,343,320C320,320,297,320,274,320C251.4,320,229,320,206,320C182.9,320,160,320,137,320C114.3,320,91,320,69,320C45.7,320,23,320,11,320L0,320Z"
        fill="#04e4003a"
      />
    </svg>

    {/* Icon */}
    <div style={styles.toastIconContainer}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" style={styles.toastIcon}>
        <path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-111 111-47-47c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l64 64c9.4 9.4 24.6 9.4 33.9 0L369 209z" />
      </svg>
    </div>

    {/* Text */}
    <div style={styles.toastBody}>
      <p style={styles.toastTitle}>Success!</p>
      <p style={styles.toastMessage}>Schedule updated successfully.</p>
    </div>

    {/* Close */}
    <svg
      onClick={() => setSaved(false)}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 15 15"
      fill="none"
      style={styles.toastCloseBtn}
    >
      <path
        fill="#555555"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z"
      />
    </svg>
  </div>
)}
      {/* ── Modal ── */}
      {isOpen && (
        <div style={styles.overlay} onClick={onClose}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>

            {/* Header */}
            <div style={styles.header}>
              <img style={styles.headerIcon} src={Logo} alt="Sparkle Logo" />
              <div>
                <h1 style={styles.title}>Edit Schedule</h1>
                <p style={styles.subtitle}>Update employee shift details</p>
              </div>
            </div>

            <div style={styles.divider} />

            {/* Time Row */}
            <div style={styles.timeRow}>
              <div style={styles.timeBlock}>
                <label style={styles.label}>
                  <span style={styles.labelDot} />
                  Time In
                </label>
                <button
                  onClick={() => openTimePicker('timeIn')}
                  style={{ ...styles.timeBtn, ...(form.timeIn ? styles.timeBtnFilled : {}) }}
                >
                  <span style={styles.timeBtnIcon}>⏱</span>
                  <span style={form.timeIn ? styles.timeBtnTextFilled : styles.timeBtnTextEmpty}>
                    {formatTime(form.timeIn)}
                  </span>
                </button>
              </div>

              <div style={styles.timeArrow}>→</div>

              <div style={styles.timeBlock}>
                <label style={styles.label}>
                  <span style={{ ...styles.labelDot, background: '#ef4444' }} />
                  Time Out
                </label>
                <button
                  onClick={() => openTimePicker('timeOut')}
                  style={{ ...styles.timeBtn, ...(form.timeOut ? styles.timeBtnFilled : {}) }}
                >
                  <span style={styles.timeBtnIcon}>⏱</span>
                  <span style={form.timeOut ? styles.timeBtnTextFilled : styles.timeBtnTextEmpty}>
                    {formatTime(form.timeOut)}
                  </span>
                </button>
              </div>
            </div>

            {/* Breaks */}
            <label style={styles.label}>
              <span style={{ ...styles.labelDot, background: '#f59e0b' }} />
              No. of Breaks (Hrs)
            </label>
            <div style={styles.stepperContainer}>
              <button
                onClick={() => setForm({ ...form, breaks: Math.max(0, form.breaks - 1) })}
                style={styles.stepBtn}
              >
                −
              </button>
              <div style={styles.stepperCenter}>
                <input
                  type="number"
                  style={styles.stepperInput}
                  value={form.breaks}
                  min={0}
                  max={24}
                  onChange={(e) => setForm({ ...form, breaks: Number(e.target.value) })}
                />
                <span style={styles.stepperUnit}>hrs</span>
              </div>
              <button
                onClick={() => setForm({ ...form, breaks: Math.min(24, form.breaks + 1) })}
                style={styles.stepBtn}
              >
                +
              </button>
            </div>

            {/* Position */}
            <label style={styles.label}>
              <span style={{ ...styles.labelDot, background: '#8b5cf6' }} />
              Position
            </label>
            <EmployeePositionSelect
              value={form.position?._id}
              onChange={(role) => setForm({ ...form, position: role })}
            />

            {/* Actions */}
            <div style={styles.actions}>
              <button onClick={onClose} style={styles.cancelBtn}>
                Cancel
              </button>
              <button onClick={handleSubmit} style={styles.submitBtn}>
                Update Schedule
              </button>
            </div>

            <TimePickerModal
              isOpen={timePickerOpen}
              initialTime={currentTimeField === 'timeIn' ? form.timeIn : form.timeOut}
              onConfirm={handleTimeConfirm}
              onClose={() => setTimePickerOpen(false)}
              label={currentTimeField === 'timeIn' ? 'Select Time-in' : 'Select Time-out'}
            />
          </div>
        </div>
      )}
    </>
  );
}

const styles = {
  // ─── Overlay ───────────────────────────────────────────────
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },

  // ─── Modal ─────────────────────────────────────────────────
  modal: {
    background: '#ffffff',
    borderRadius: 20,
    padding: '24px 20px 20px',
    width: '95%',
    maxWidth: 500,
    boxShadow: '0 20px 60px rgba(15, 23, 42, 0.18), 0 4px 16px rgba(37, 99, 235, 0.08)',
    border: '1px solid #e2e8f0',
  },

  // ─── Header ────────────────────────────────────────────────
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    marginBottom: 20,
  },

  headerIcon: {
    width: 40,
    height: 44,
    objectFit: 'contain',
    padding: 2,
    borderRadius: 12,
    flexShrink: 0,
  },

  title: {
    fontSize: 18,
    fontWeight: 700,
    color: '#2a55b9',
    margin: 0,
    letterSpacing: '-0.3px',
    textTransform: 'uppercase',
    fontFamily: 'Inter, sans-serif',
  },

  subtitle: {
    fontSize: 13,
    color: '#64748b',
    margin: '2px 0 0',
  },

  divider: {
    height: 1,
    background: 'linear-gradient(to right, #e2e8f0, transparent)',
    marginBottom: 22,
  },

  // ─── Labels ────────────────────────────────────────────────
  label: {
    display: 'flex',
    alignItems: 'center',
    gap: 7,
    fontSize: 12,
    fontWeight: 700,
    color: '#475569',
    marginBottom: 8,
    marginTop: 20,
    textTransform: 'uppercase',
    letterSpacing: '0.6px',
  },

  labelDot: {
    width: 7,
    height: 7,
    borderRadius: '50%',
    background: '#3b82f6',
    flexShrink: 0,
  },

  // ─── Time Row ──────────────────────────────────────────────
  timeRow: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: 8,
    marginTop: 4,
    flexWrap: 'wrap',
  },

  timeBlock: {
    flex: 1,
    minWidth: 120,
  },

  timeArrow: {
    fontSize: 16,
    color: '#94a3b8',
    paddingBottom: 32,
    flexShrink: 0,
  },

  timeBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    width: '100%',
    padding: '12px 14px',
    borderRadius: 12,
    border: '1.5px solid #e2e8f0',
    background: '#f8fafc',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'all 0.15s ease',
    boxSizing: 'border-box',
    minHeight: 44,
  },

  timeBtnFilled: {
    border: '1.5px solid #bfdbfe',
    background: '#eff6ff',
  },

  timeBtnIcon: {
    fontSize: 14,
    opacity: 0.6,
    flexShrink: 0,
  },

  timeBtnTextEmpty: {
    fontSize: 13,
    color: '#94a3b8',
    fontWeight: 500,
  },

  timeBtnTextFilled: {
    fontSize: 13,
    color: '#1e40af',
    fontWeight: 700,
  },

  // ─── Stepper ───────────────────────────────────────────────
  stepperContainer: {
    display: 'flex',
    alignItems: 'stretch',
    border: '1.5px solid #e2e8f0',
    borderRadius: 12,
    overflow: 'hidden',
    background: '#f8fafc',
    height: 44,
  },

  stepBtn: {
    width: 44,
    flexShrink: 0,
    background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)',
    color: '#ffffff',
    border: 'none',
    fontSize: 18,
    fontWeight: 700,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'opacity 0.15s ease',
  },

  stepperCenter: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderLeft: '1px solid #e2e8f0',
    borderRight: '1px solid #e2e8f0',
  },

  stepperInput: {
    width: 48,
    border: 'none',
    background: 'transparent',
    fontSize: 16,
    fontWeight: 700,
    color: '#0f172a',
    textAlign: 'center',
    outline: 'none',
    MozAppearance: 'textfield',
    WebkitAppearance: 'none',
  },

  stepperUnit: {
    fontSize: 11,
    fontWeight: 600,
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: '0.4px',
  },

  // ─── Actions ───────────────────────────────────────────────
  actions: {
    display: 'flex',
    gap: 10,
    marginTop: 24,
  },

  cancelBtn: {
    flex: 1,
    padding: '12px 16px',
    background: '#f1f5f9',
    color: '#475569',
    border: '1.5px solid #e2e8f0',
    borderRadius: 12,
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.15s ease',
    minHeight: 44,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  submitBtn: {
    flex: 2,
    padding: '12px 16px',
    background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)',
    color: '#ffffff',
    border: 'none',
    borderRadius: 12,
    fontSize: 13,
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)',
    letterSpacing: '0.1px',
    transition: 'all 0.15s ease',
    minHeight: 44,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ─── Toast ─────────────────────────────────────────────────
  // ─── Toast ─────────────────────────────────────────────────
toast: {
  position: 'fixed',
  top: 12,
  right: 12,
  width: 'calc(100vw - 24px)',
  maxWidth: 300,
  height: 'auto',
  borderRadius: 8,
  padding: '12px 12px',
  background: '#ffffff',
  boxShadow: 'rgba(149, 157, 165, 0.2) 0px 8px 24px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-around',
  gap: 12,
  overflow: 'hidden',
  boxSizing: 'border-box',
  zIndex: 9999,
},

toastWave: {
  position: 'absolute',
  transform: 'rotate(90deg)',
  left: -31,
  top: 32,
  width: 80,
},

toastIconContainer: {
  width: 32,
  height: 32,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  background: '#04e40048',
  borderRadius: '50%',
  marginLeft: 6,
  flexShrink: 0,
  color: '#269b24',
},

toastIcon: {
  width: 16,
  height: 16,
  color: '#269b24',
},

toastBody: {
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'flex-start',
  flexGrow: 1,
},

toastTitle: {
  margin: 0,
  color: '#269b24',
  fontSize: 15,
  fontWeight: 700,
  cursor: 'default',
},

toastMessage: {
  margin: 0,
  fontSize: 12,
  color: '#555555',
  cursor: 'default',
},

toastCloseBtn: {
  width: 16,
  height: 16,
  cursor: 'pointer',
  flexShrink: 0,
},
};