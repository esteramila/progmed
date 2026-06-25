import { BrowserRouter as Router, Routes, Route, useNavigate, Navigate, useLocation } from 'react-router-dom';
import './App.css';

// Pages
import Login from './pages/Login.jsx';
import RegisterPatient from './pages/RegisterPatient.jsx';
import RegisterDoctor from './pages/RegisterDoctor'; 
import Home from './pages/Home.jsx';
import Calendar from './pages/Calendar.jsx';
import NewAppointment from './pages/NewAppointment';
import EditAppointment from './pages/EditAppointment';
import Payment from './pages/Payment';
import Confirmation from './pages/Confirmation.jsx';
import PatientProfile from './pages/PatientProfile';
import DoctorProfile from './pages/DoctorProfile';
import SearchDoctors from './pages/SearchDoctors.jsx';
import SearchPatients from './pages/SearchPatients'; 
import Settings from './pages/Settings';
import AboutUs from './pages/AboutUs';

import Navigation from './Navigation.jsx'; 

// Utility Route Guard Wrapper for programmatic security boundaries
const RoleRouteGuard = ({ children, allowedRoles }) => {
  const location = useLocation();
  const tokenData = localStorage.getItem('userToken');
  
  if (!tokenData) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  try {
    const parsed = JSON.parse(tokenData);
    const userRole = parsed?.user?.role || parsed?.userData?.role || parsed?.role;
    
    if (!userRole || !allowedRoles.includes(userRole)) {
      // If unauthorized, redirect internally to a safe shared fallback view
      return <Navigate to="/progmed/settings" replace />;
    }
  } catch (err) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function MainMenu() {
  const navigate = useNavigate();
  return (
    <section id="next-steps" className="flex items-center justify-center min-h-screen bg-gray-50 font-sans">
      <div id="center" className="text-center bg-white p-8 rounded-xl shadow-md max-w-sm w-full">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome to ProgMed!</h2>
        <p className="text-sm text-gray-500 mb-6">Medical Scheduling Platform</p>
        
        <div className="flex flex-col gap-2">
          <button onClick={() => navigate('/login')} style={btnStyle} className="bg-blue-600 text-white rounded font-medium hover:bg-blue-700 transition-colors">
            Login to Account
          </button>
          <button onClick={() => navigate('/register-patient')} style={btnStyle} className="bg-white text-gray-700 border border-gray-300 rounded font-medium hover:bg-gray-50 transition-colors">
            Create Patient Profile
          </button>
        </div>
        <hr className="my-6 border-gray-200" />
        <button onClick={() => navigate('/progmed/home')} className="text-sm text-blue-600 font-semibold hover:underline">
          Go to Dashboard →
        </button>
      </div>
    </section>
  );
}

const btnStyle = { padding: '0.6rem 1.2rem', fontSize: '0.95rem', cursor: 'pointer' };

function App() {
  const ALL_ROLES = ['PATIENT', 'DOCTOR', 'CLINIC', 'ADMIN'];

  return (
    <Router>
      <Routes>
        {/* --- STANDALONE PUBLIC UNGUARDED ROUTES --- */}
        <Route path="/" element={<MainMenu />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register-patient" element={<RegisterPatient />} />

        {/* --- PRISONED INTERIOR ROUTE ARCHITECTURE WITH STRUCTURAL PROTECTION --- */}
        <Route path="/progmed" element={<Navigation />}>
          
          <Route path="register-doctor" element={
            <RoleRouteGuard allowedRoles={['CLINIC', 'ADMIN']}><RegisterDoctor /></RoleRouteGuard>
          } />
          
          <Route path="home" element={
            <RoleRouteGuard allowedRoles={['PATIENT', 'ADMIN']}><Home /></RoleRouteGuard>
          } />
          
          <Route path="calendar" element={
            <RoleRouteGuard allowedRoles={['DOCTOR', 'ADMIN']}><Calendar /></RoleRouteGuard>
          } />

          <Route path="new-appointment" element={
            <RoleRouteGuard allowedRoles={['PATIENT', 'DOCTOR', 'ADMIN']}><NewAppointment /></RoleRouteGuard>
          } />
          
          <Route path="edit-appointment" element={
            <RoleRouteGuard allowedRoles={['PATIENT', 'DOCTOR', 'ADMIN']}><EditAppointment /></RoleRouteGuard>
          } />

          <Route path="payment" element={
            <RoleRouteGuard allowedRoles={['PATIENT', 'DOCTOR', 'ADMIN']}><Payment /></RoleRouteGuard>
          } />
          
          <Route path="confirmation" element={
            <RoleRouteGuard allowedRoles={['PATIENT', 'DOCTOR', 'ADMIN']}><Confirmation /></RoleRouteGuard>
          } />

          <Route path="patient-profile" element={
            <RoleRouteGuard allowedRoles={['PATIENT', 'ADMIN']}><PatientProfile /></RoleRouteGuard>
          } />
          
          <Route path="doctor-profile" element={
            <RoleRouteGuard allowedRoles={['DOCTOR', 'ADMIN']}><DoctorProfile /></RoleRouteGuard>
          } />
          
          <Route path="search-doctors" element={
            <RoleRouteGuard allowedRoles={['PATIENT', 'ADMIN']}><SearchDoctors /></RoleRouteGuard>
          } />
          
          <Route path="search-patients" element={
            <RoleRouteGuard allowedRoles={['DOCTOR', 'ADMIN']}><SearchPatients /></RoleRouteGuard>
          } />

          {/* Fully open to every logged-in user profile context */}
          <Route path="settings" element={
            <RoleRouteGuard allowedRoles={ALL_ROLES}><Settings /></RoleRouteGuard>
          } />
          
          <Route path="about-us" element={
            <RoleRouteGuard allowedRoles={['PATIENT', 'ADMIN']}><AboutUs /></RoleRouteGuard>
          } />
        </Route>
        
        {/* Wildcard catch-all path redirection boundary */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;