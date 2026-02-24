import React, { useState, useEffect } from 'react';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';

export default function TimePickerModal({ isOpen, initialTime, onConfirm, onClose, label }) {
  const [time, setTime] = useState(null);

  useEffect(() => {
    if (initialTime) {
      const [hours, minutes] = initialTime.split(':');
      setTime(dayjs().hour(parseInt(hours)).minute(parseInt(minutes)));
    } else {
      setTime(dayjs());
    }
  }, [initialTime, isOpen]);

  const handleConfirm = () => {
    if (time) {
      const formattedTime = time.format('HH:mm');
      onConfirm(formattedTime);
    }
  };

  if (!isOpen) return null;

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <h2 style={styles.title}>{label || 'Select Time'}</h2>
          <button onClick={onClose} style={styles.closeBtn}>✕</button>
        </div>

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <div style={styles.pickerContainer}>
            <TimePicker
              value={time}
              onChange={(newTime) => setTime(newTime)}
              ampm={true}
              slotProps={{
                textField: {
                  fullWidth: true,
                  size: 'small',
                  sx: {
                    '& .MuiOutlinedInput-root': {
                      fontSize: 32,
                      fontWeight: 700,
                      textAlign: 'center',
                      '& input': {
                        textAlign: 'center',
                      },
                    },
                  },
                },
              }}
            />
          </div>
        </LocalizationProvider>

        <div style={styles.footer}>
          <button onClick={onClose} style={styles.cancelBtn}>
            Cancel
          </button>
          <button onClick={handleConfirm} style={styles.confirmBtn}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1001,
  },
  modal: {
    background: '#fff',
    borderRadius: 16,
    padding: 28,
    width: '90%',
    maxWidth: 400,
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.25)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    margin: 0,
    fontSize: 18,
    fontWeight: 700,
    color: '#111827',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    fontSize: 24,
    cursor: 'pointer',
    color: '#9ca3af',
    padding: 0,
  },
  pickerContainer: {
    marginBottom: 28,
    display: 'flex',
    justifyContent: 'center',
  },
  footer: {
    display: 'flex',
    gap: 10,
    justifyContent: 'flex-end',
  },
  cancelBtn: {
    padding: '12px 24px',
    background: '#e5e7eb',
    color: '#374151',
    border: 'none',
    borderRadius: 8,
    fontWeight: 600,
    fontSize: 14,
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  confirmBtn: {
    padding: '12px 24px',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    fontWeight: 600,
    fontSize: 14,
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
};
