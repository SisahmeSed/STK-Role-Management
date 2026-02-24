import React, { useState, useEffect, useCallback } from 'react';
import { roleService } from '../services/roleService';
import Logo from '../assets/images/logo.png';

const initialForm = { name: '', description: '', isActive: true };

export default function AdminRoles() {
  const [roles, setRoles] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchRoles = useCallback(async () => {
    setLoading(true);
    try {
      const data = await roleService.getAll();
      setRoles(data);
    } catch {
      showToast('Failed to load roles', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchRoles(); }, [fetchRoles]);

  const openCreate = () => { setForm(initialForm); setEditingId(null); setModalOpen(true); };
  const openEdit = (role) => { setForm({ name: role.name, description: role.description, isActive: role.isActive }); setEditingId(role._id); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setForm(initialForm); setEditingId(null); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return showToast('Role name is required', 'error');
    setLoading(true);
    try {
      if (editingId) {
        await roleService.update(editingId, form);
        showToast('Role updated successfully');
      } else {
        await roleService.create(form);
        showToast('Role created successfully');
      }
      closeModal();
      fetchRoles();
    } catch (err) {
      showToast(err.response?.data?.message || 'Something went wrong', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await roleService.delete(id);
      showToast('Role deleted');
      setDeleteConfirm(null);
      fetchRoles();
    } catch {
      showToast('Failed to delete role', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>

      {/* ── Page Header ── */}
      <div style={styles.pageHeader}>
        <div style={styles.pageHeaderLeft}>
          <div style={styles.pageIconTile}><img style={styles.pageIcon} src={Logo} alt="Sparkle Logo" /></div>
          <div>
            <h1 style={styles.pageTitle}>Role Management</h1>
            <p style={styles.pageSubtitle}>
              {roles.length} role{roles.length !== 1 ? 's' : ''} configured
            </p>
          </div>
        </div>
        <button onClick={openCreate} style={styles.btnPrimary}>
          + Add Role
        </button>
      </div>

      {/* ── Toast ── */}
      {toast && (
        <div style={{
          ...styles.toast,
          background: toast.type === 'error' ? '#fef2f2' : '#f0fdf4',
          color: toast.type === 'error' ? '#dc2626' : '#15803d',
          border: `1px solid ${toast.type === 'error' ? '#fecaca' : '#bbf7d0'}`,
        }}>
          <span>{toast.type === 'error' ? '❌' : '✅'}</span>
          {toast.message}
        </div>
      )}

      {/* ── Table Card ── */}
      <div style={styles.card}>
        {loading && !modalOpen ? (
          <div style={styles.emptyState}>
            <p style={styles.emptyText}>Loading roles...</p>
          </div>
        ) : roles.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>🛡️</div>
            <p style={styles.emptyText}>No roles yet.</p>
            <p style={styles.emptyHint}>Click "Add Role" to create your first role.</p>
          </div>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr style={styles.theadRow}>
                <th style={styles.th}>Role Name</th>
                <th style={styles.th}>Description</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Created</th>
                <th style={{ ...styles.th, textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((role, i) => (
                <tr
                  key={role._id}
                  style={{
                    ...styles.tbodyRow,
                    background: i % 2 === 0 ? '#ffffff' : '#f8fafc',
                  }}
                >
                  <td style={styles.td}>
                    <div style={styles.roleNameCell}>
                      <div style={styles.roleAvatar}>
                        {role.name.charAt(0).toUpperCase()}
                      </div>
                      <strong style={styles.roleName}>{role.name}</strong>
                    </div>
                  </td>
                  <td style={styles.td}>
                    {role.description
                      ? <span style={styles.descText}>{role.description}</span>
                      : <span style={styles.emptyCell}>—</span>
                    }
                  </td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.badge,
                      background: role.isActive ? '#eff6ff' : '#fef2f2',
                      color: role.isActive ? '#1d4ed8' : '#dc2626',
                      border: `1px solid ${role.isActive ? '#bfdbfe' : '#fecaca'}`,
                    }}>
                      <span style={{
                        ...styles.badgeDot,
                        background: role.isActive ? '#3b82f6' : '#ef4444',
                      }} />
                      {role.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <span style={styles.dateText}>
                      {new Date(role.createdAt).toLocaleDateString('en-US', {
                        month: 'short', day: 'numeric', year: 'numeric',
                      })}
                    </span>
                  </td>
                  <td style={{ ...styles.td, textAlign: 'right' }}>
                    <button onClick={() => openEdit(role)} style={styles.btnEdit}>
                      ✏️ Edit
                    </button>
                    <button onClick={() => setDeleteConfirm(role)} style={styles.btnDelete}>
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* ── Create / Edit Modal ── */}
      {modalOpen && (
        <div style={styles.overlay} onClick={closeModal}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>

            <div style={styles.modalHeader}>
              <div style={styles.modalHeaderLeft}>
                <div style={styles.modalIconTile}>< img style={styles.modalIconTile} src={Logo} alt="" /></div>
                <div>
                  <h2 style={styles.modalTitle}>
                    {editingId ? 'Edit Role' : 'Add New Role'}
                  </h2>
                  <p style={styles.modalSubtitle}>
                    {editingId ? 'Update role details below' : 'Fill in the details for the new role'}
                  </p>
                </div>
              </div>
              <button onClick={closeModal} style={styles.closeBtn}>✕</button>
            </div>

            <div style={styles.modalDivider} />

            <form onSubmit={handleSubmit}>
              <div style={styles.field}>
                <label style={styles.fieldLabel}>
                  <span style={styles.labelDot} />
                  Role Name <span style={styles.required}>*</span>
                </label>
                <input
                  style={styles.input}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Store Manager, Cashier"
                />
              </div>

              <div style={styles.field}>
                <label style={styles.fieldLabel}>
                  <span style={{ ...styles.labelDot, background: '#8b5cf6' }} />
                  Description
                </label>
                <textarea
                  style={{ ...styles.input, height: 88, resize: 'vertical' }}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Optional: describe this role's responsibilities"
                />
              </div>

              <div style={styles.toggleRow}>
                <div>
                  <p style={styles.toggleLabel}>Active Status</p>
                  <p style={styles.toggleHint}>Visible and assignable to employees</p>
                </div>
                <label style={styles.switch}>
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                    style={{ display: 'none' }}
                  />
                  <div style={{
                    ...styles.switchTrack,
                    background: form.isActive
                      ? 'linear-gradient(135deg, #1d4ed8, #3b82f6)'
                      : '#e2e8f0',
                  }}>
                    <div style={{
                      ...styles.switchThumb,
                      transform: form.isActive ? 'translateX(22px)' : 'translateX(2px)',
                    }} />
                  </div>
                </label>
              </div>

              <div style={styles.modalFooter}>
                <button type="button" onClick={closeModal} style={styles.btnCancel}>
                  Cancel
                </button>
                <button type="submit" style={styles.btnPrimary} disabled={loading}>
                  {loading ? 'Saving...' : editingId ? 'Update Role' : 'Create Role'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Delete Confirm Modal ── */}
      {deleteConfirm && (
        <div style={styles.overlay} onClick={() => setDeleteConfirm(null)}>
          <div style={{ ...styles.modal, maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
            <div style={styles.deleteIconWrapper}>
              <div style={styles.deleteIconTile}>🗑️</div>
            </div>
            <h2 style={styles.deleteTitle}>Delete Role?</h2>
            <p style={styles.deleteText}>
              Are you sure you want to delete{' '}
              <strong style={{ color: '#0f172a' }}>"{deleteConfirm.name}"</strong>?
              This action cannot be undone.
            </p>
            <div style={styles.modalFooter}>
              <button onClick={() => setDeleteConfirm(null)} style={styles.btnCancel}>
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm._id)}
                style={styles.btnDanger}
                disabled={loading}
              >
                {loading ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  // ─── Page Layout ───────────────────────────────────────────
  page: {
    padding: '16px 16px',
    fontFamily: "'Inter', sans-serif",
    maxWidth: 1000,
    margin: '0 auto',
  },

  // ─── Page Header ───────────────────────────────────────────
  pageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
    width: '100%',
    flexWrap: 'wrap',
    gap: 16,
  },

  pageHeaderLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
  },

  pageIcon: {
    width: 50,
    height: 50,
  },

  pageIconTile: {
    objectFit: 'contain',
    borderRadius: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 22,
    boxShadow: '0 4px 12px rgba(59,130,246,0.35)',
    flexShrink: 0,
  },

  pageTitle: {
    margin: 0,
    fontSize: 18,
    fontWeight: 700,
    color: '#0f172a',
    letterSpacing: '-0.3px',
  },

  pageSubtitle: {
    margin: '3px 0 0',
    fontSize: 13,
    color: '#3b82f6',
    fontWeight: 500,
  },

  // ─── Toast ─────────────────────────────────────────────────
  toast: {
    position: 'fixed',
    top: 28,
    right: 28,
    width: 330,
    height: 80,
    borderRadius: 8,
    padding: '10px 15px',
    background: '#ffffff',
    boxShadow: 'rgba(149, 157, 165, 0.2) 0px 8px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    gap: 15,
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
    width: 35,
    height: 35,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '50%',
    marginLeft: 8,
    flexShrink: 0,
  },

  toastIcon: {
    width: 17,
    height: 17,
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
    fontSize: 17,
    fontWeight: 700,
    cursor: 'default',
  },

  toastMessage: {
    margin: 0,
    fontSize: 14,
    color: '#555555',
    cursor: 'default',
  },

  toastCloseBtn: {
    width: 18,
    height: 18,
    cursor: 'pointer',
    flexShrink: 0,
  },

  // ─── Table Card ────────────────────────────────────────────
  card: {
    background: '#ffffff',
    borderRadius: 16,
    boxShadow: '0 1px 4px rgba(15,23,42,0.08), 0 4px 16px rgba(15,23,42,0.04)',
    border: '1px solid #e2e8f0',
    overflowX: 'auto',
    WebkitOverflowScrolling: 'touch',
  },

  table: {
    width: '100%',
    borderCollapse: 'collapse',
    minWidth: 600,
  },

  theadRow: {
    background: '#f8fafc',
    borderBottom: '2px solid #e2e8f0',
  },

  th: {
    padding: '20px 12px 12px',
    textAlign: 'left',
    fontSize: 10,
    fontWeight: 700,
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },

  tbodyRow: {
    transition: 'background 0.1s ease',
  },

  td: {
    padding: '12px 12px',
    fontSize: 13,
    color: '#374151',
    borderBottom: '1px solid #f1f5f9',
    verticalAlign: 'middle',
  },

  roleNameCell: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },

  roleAvatar: {
    width: 32,
    height: 32,
    borderRadius: 8,
    background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)',
    color: '#1d4ed8',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 13,
    fontWeight: 700,
    flexShrink: 0,
  },

  roleName: {
    color: '#0f172a',
    fontWeight: 600,
  },

  descText: {
    color: '#64748b',
    fontSize: 13,
  },

  emptyCell: {
    color: '#cbd5e1',
    fontSize: 16,
  },

  dateText: {
    color: '#64748b',
    fontSize: 13,
  },

  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
    padding: '4px 10px',
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 600,
  },

  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    flexShrink: 0,
  },

  btnEdit: {
    background: '#eff6ff',
    color: '#2563eb',
    border: '1px solid #bfdbfe',
    padding: '8px 12px',
    borderRadius: 8,
    cursor: 'pointer',
    marginRight: 6,
    fontWeight: 600,
    fontSize: 11,
    minHeight: 32,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  btnDelete: {
    background: '#fef2f2',
    color: '#dc2626',
    border: '1px solid #fecaca',
    padding: '8px 12px',
    borderRadius: 8,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 11,
    minHeight: 32,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ─── Empty State ───────────────────────────────────────────
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 24px',
  },

  emptyIcon: {
    fontSize: 40,
    marginBottom: 12,
    opacity: 0.3,
  },

  emptyText: {
    color: '#94a3b8',
    fontSize: 15,
    fontWeight: 500,
    margin: 0,
  },

  emptyHint: {
    color: '#cbd5e1',
    fontSize: 13,
    margin: '6px 0 0',
  },

  // ─── Overlay ───────────────────────────────────────────────
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(15,23,42,0.5)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },

  // ─── Modal ─────────────────────────────────────────────────
  modal: {
    background: '#ffffff',
    borderRadius: 20,
    padding: '24px 24px 20px',
    width: '95%',
    maxWidth: 500,
    boxShadow: '0 20px 60px rgba(15,23,42,0.18), 0 4px 16px rgba(37,99,235,0.08)',
    border: '1px solid #e2e8f0',
  },

  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },

  modalHeaderLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
  },

  modalIconTile: {
    width: 44,
    height: 44,
    background: '#eff6ff',
    border: '1px solid #bfdbfe',
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  modalTitle: {
    margin: 0,
    fontSize: 16,
    fontWeight: 800,
    color: '#315dc5',
    letterSpacing: '-0.2px',
    textTransform: 'uppercase',
    
  },

  modalSubtitle: {
    margin: '3px 0 0',
    fontSize: 11,
    color: '#64748b',
  },

  modalDivider: {
    height: 1,
    background: 'linear-gradient(to right, #e2e8f0, transparent)',
    marginBottom: 22,
  },

  closeBtn: {
    background: '#f1f5f9',
    border: 'none',
    width: 32,
    height: 32,
    borderRadius: 8,
    fontSize: 14,
    cursor: 'pointer',
    color: '#64748b',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 600,
    flexShrink: 0,
  },

  // ─── Form Fields ───────────────────────────────────────────
  field: {
    marginBottom: 18,
    paddingLeft: 2,
  },

  fieldLabel: {
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: 6,
  fontSize: 13,
  fontWeight: 800,
  color: '#1d4ed8',
  marginBottom: 6,
  marginLeft: 0,                 // ← reset any inherited offset
  textTransform: 'uppercase',
  letterSpacing: '0.8px',
  lineHeight: 1.4,
},

  labelDot: {
  width: 6,
  height: 6,
  borderRadius: '50%',
  background: '#1d4ed8',
  flexShrink: 0,
  minWidth: 6,
},

  required: {
    color: '#ef4444',
    fontSize: 12,
    fontWeight: 700,
  },

  input: {
    width: '100%',
    padding: '11px 14px',
    borderRadius: 10,
    border: '1.5px solid #3b82f6',   // ← blue border
    fontSize: 14,
    fontWeight: 500,
    color: '#0f172a',
    background: '#ffffff',
    outline: 'none',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    transition: 'border-color 0.15s ease',
  },

  // ─── Toggle Switch ─────────────────────────────────────────
  toggleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 16px',
    background: '#f8fafc',
    borderRadius: 10,
    border: '1.5px solid #e2e8f0',
    marginBottom: 8,
  },

  toggleLabel: {
    margin: 0,
    fontSize: 14,
    fontWeight: 600,
    color: '#0f172a',
  },

  toggleHint: {
    margin: '3px 0 0',
    fontSize: 12,
    color: '#94a3b8',
  },

  switch: {
    cursor: 'pointer',
    flexShrink: 0,
  },

  switchTrack: {
    width: 46,
    height: 26,
    borderRadius: 13,
    position: 'relative',
    transition: 'background 0.2s ease',
  },

  switchThumb: {
    position: 'absolute',
    top: 3,
    width: 20,
    height: 20,
    borderRadius: '50%',
    background: '#ffffff',
    boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
    transition: 'transform 0.2s ease',
  },

  // ─── Modal Footer ──────────────────────────────────────────
  modalFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 24,
  },

  btnPrimary: {
    background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)',
    color: '#ffffff',
    border: 'none',
    padding: '12px 20px',
    borderRadius: 10,
    cursor: 'pointer',
    fontWeight: 700,
    fontSize: 13,
    boxShadow: '0 4px 12px rgba(59,130,246,0.35)',
    letterSpacing: '0.1px',
    minHeight: 44,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  btnCancel: {
    background: '#f1f5f9',
    color: '#475569',
    border: '1.5px solid #e2e8f0',
    padding: '12px 20px',
    borderRadius: 10,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 13,
    minHeight: 44,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ─── Delete Modal ──────────────────────────────────────────
  deleteIconWrapper: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: 16,
  },

  deleteIconTile: {
    width: 56,
    height: 56,
    background: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 26,
  },

  deleteTitle: {
    margin: '0 0 10px',
    fontSize: 18,
    fontWeight: 700,
    color: '#0f172a',
    textAlign: 'center',
  },

  deleteText: {
    color: '#64748b',
    fontSize: 14,
    lineHeight: 1.6,
    margin: '0 0 4px',
    textAlign: 'center',
  },

  btnDanger: {
    background: 'linear-gradient(135deg, #dc2626, #ef4444)',
    color: '#ffffff',
    border: 'none',
    padding: '12px 20px',
    borderRadius: 10,
    cursor: 'pointer',
    fontWeight: 700,
    fontSize: 13,
    boxShadow: '0 4px 12px rgba(239,68,68,0.3)',
    minHeight: 44,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
};