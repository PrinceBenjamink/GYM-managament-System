import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './components/Home.jsx';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Dashboard from './components/Dashboard.jsx';
import Profile from './components/Profile.jsx';
import Workout from './components/Workout.jsx';
import Plans from './components/Plans.jsx';
import Payment from './components/Payment.jsx';

import Members from './components/Members.jsx';
import UserManagement from './components/UserManagement.jsx';
import Attendance from './components/Attendance.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import AdminRegister from './components/AdminRegister.jsx';

const App = () => {
  const appStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--bg)',
    color: 'var(--text)',
    transition: 'background-color 0.3s ease, color 0.3s ease'
  };

  const mainStyle = {
    flex: 1,
    animation: 'fadeIn 0.5s ease-in'
  };

  return (
    <ThemeProvider>
      <Router>
        <div style={appStyle}>
          <Navbar />
          <main style={mainStyle}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/workout" element={<Workout />} />
              <Route path="/plans" element={<Plans />} />
              <Route path="/payment" element={<Payment />} />

              <Route path="/members" element={<Members />} />
              <Route path="/user-management" element={
                <ProtectedRoute adminOnly={true}>
                  <UserManagement />
                </ProtectedRoute>
              } />
              <Route path="/attendance" element={
                <ProtectedRoute adminOnly={true}>
                  <Attendance />
                </ProtectedRoute>
              } />

              <Route path="/admin-register" element={<AdminRegister />} />
            </Routes>
          </main>
          <Footer />
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </div>
      </Router>
    </ThemeProvider>
  );
};

export default App;

