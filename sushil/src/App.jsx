import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './components/Home/Medicare'
import Doctors from './components/Pages/Doctors'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Services1 from './components/Pages/Services1'
import Creators from './components/Pages/Creators'
import Booking from './components/Pages/Booking'
import Medicare from './components/Home/Medicare'
import Patients from './components/Pages/Patients'
import Staffs from './components/Pages/Staffs'
import Report from './components/Pages/Report'
import Home from './components/Pages/Home'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Medicare />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/creators" element={<Creators />} />
        <Route path="/services" element={<Services1 />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/patients" element={<Patients />} />
        <Route path="/staffs" element={<Staffs />} />
        <Route path="/report" element={<Report/>} />
         <Route path="/home" element={<Home/>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};
export default App;