
import './App.css'
import {Routes, Route} from "react-router-dom"
import HomePage from './components/HomePage'
import Services from './components/Services'
import AddProviderForm from './components/CreateServiceProvider'
import RegisterForm from './components/UserRegister'
import LoginPage from './components/LoginPage'
import ServiceProviderDetail from './components/ProvidersList'
import ServiceProviderBooking from './components/SlotBooking'
import ConfirmPopup from './components/ConfirmPopup'
import ViewBookedSlots from './components/ViewBookedSlots'
import ProvidersPage from './components/ProvidersPage'
import UnavailableSlots from './components/UnavailableSlots'




const services = [
  "Electrician",
  "Carpenter", 
  "Plumber",
  "Car Washer",
  "AC Repair",
  "Lift Repair",
  "Painting",
  "Fridge Repair",
  "TV Repair",
  "Washing Machine",
  "Pest Control",
  "House Cleaning"
];





function App() {
  
  return (
    <Routes>
      <Route path="/" element={<HomePage services={services} />} />
      <Route path="/register" element={<RegisterForm />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/serviceprovider/register" element={<AddProviderForm services={services} />} />
      <Route path="/services" element={<Services services={services} />} />
      <Route path='/:servicename' element={<ServiceProviderDetail />} />
      <Route path='/serviceprovider/:category/:id' element={<ServiceProviderBooking />} />
      <Route path="/serviceprovider/:category/:id/confirmslot" element={<ConfirmPopup />} />
      <Route path='/viewbookings' element={<ViewBookedSlots />} />
      <Route path='/providers' element={<ProvidersPage />} />
      <Route path="/providers/unavailableslots" element={<UnavailableSlots />} />
    </Routes>
  
    

  )
}

export default App
