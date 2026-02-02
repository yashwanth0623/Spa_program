import { Outlet } from 'react-router-dom';

function Dboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Outlet /> {/* This renders the nested route like /dashboard/settings */}
    </div>
  );
}

export default Dboard;
