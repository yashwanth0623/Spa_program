import { Routes, Route } from 'react-router-dom';
import HomePage from './Pages/Home';
import ContactPage from './Pages/Contact';
import AboutPage from './Pages/About';
import Navbarr from './Components/Navbar';
import UserPage from './Pages/User';
import Dboard from './Pages/Dashboard';
import Set from './Pages/Settingd';
import Pro from './Pages/Profiles';
function App() {
  return (
    <>
      <Navbarr />
      <Routes>
        <Route path="/" element={<h1>This is the base location</h1>} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/user/:name" element={<UserPage />} />
        <Route path="/dashboard/:namee" element={<Dboard />}>
          <Route path="settings" element={<Set/>} />
          <Route path="Profile" element={<Pro/>} />
        </Route>

        <Route path="*" element={<h1>404 Page Not Found</h1>} />
      </Routes>
    </>
  );
}

export default App;
