import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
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

function MainMenu() {
  const navigate = useNavigate();

  return (
    <section id="next-steps">
      <div id="center">
        <h2>Welcome to ProgMed!</h2>
        <p>Don't have an account? <button onClick={() => navigate('/register-patient')} style={btnStyle}>Register</button></p>
        
        <p>Welcome back! <button onClick={() => navigate('/login')} style={btnStyle}>Login</button></p>

        <hr style={{ margin: '20px 0' }} />
        <p></p>

        <button onClick={() => navigate('/progmed/home')} style={btnStyle}>Start your journey with us</button>
      </div>
    </section>
  );
}

const btnStyle = { padding: '0.5rem 1rem', fontSize: '1rem', cursor: 'pointer', margin: '5px' };

function App() {
  return (
    <Router>
      <Routes>
        {/* --- STANDALONE ROUTES --- */}
        {/* These pages take up the whole screen without the bottom navigation bar */}
        <Route path="/" element={<MainMenu />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register-patient" element={<RegisterPatient />} />

        <Route path="/progmed" element={<Navigation />}>
          <Route path="register-doctor" element={<RegisterDoctor />} />
          
          <Route path="home" element={<Home />} />
          <Route path="calendar" element={<Calendar />} />

          <Route path="new-appointment" element={<NewAppointment />} />
          <Route path="edit-appointment" element={<EditAppointment />} />

          <Route path="payment" element={<Payment />} />
          <Route path="confirmation" element={<Confirmation />} />

          <Route path="patient-profile" element={<PatientProfile />} />
          <Route path="doctor-profile" element={<DoctorProfile />} />
          
          <Route path="search-doctors" element={<SearchDoctors />} />
          <Route path="search-patients" element={<SearchPatients />} />

          <Route path="settings" element={<Settings />} />
          <Route path="about-us" element={<AboutUs />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;