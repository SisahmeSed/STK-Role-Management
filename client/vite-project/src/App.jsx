import AdminRoles from './pages/AdminRoles';
import EmployeeSchedule from './pages/EmployeesSchedule';
import { useState } from 'react'; 


function App() {

  const [open, setOpen] = useState(false);

  return (
    <div>
      <AdminRoles />
      <hr />
      <button style={styles.button} onClick={() => setOpen(!open)}>Edit Schedule</button>

      <EmployeeSchedule isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
}


const styles = {
  button: {
    padding: '12px 18px',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    fontSize: 13,
    marginTop: 20,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
    fontWeight: 600,
  },
};
export default App;