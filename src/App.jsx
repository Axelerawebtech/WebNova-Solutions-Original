import { Routes,Route } from "react-router-dom"
import Navbar from "./components/Navbar/Navbar"
import Home from "./pages/Home/Home"
import Footer from "./components/Footer/Footer"
import AboutUs from "./pages/AboutUs/AboutUs"
import Services from "./pages/Services/Services"
import Blogs from "./pages/Blogs/Blogs"
import BlogOne from "./pages/BlogOne/BlogOne"
import BlogTwo from "./pages/BlogTwo/BlogTwo"
import ContactUs from "./pages/ContactUs/ContactUs"
import GeneralTerms from "./pages/GeneralTerms/GeneralTerms"
import DataSecurity from "./pages/DataSecurity/DataSecurity"
import CookiePolicy from "./pages/CookiePolicy/CookiePolicy"
import TermsOfService from "./pages/TermsOfService/TermsOfService"
import PrivacyPolicy from "./pages/PrivacyPolicy/PrivacyPolicy"


import '@fortawesome/fontawesome-free/css/all.min.css';
 
function App() {
 

  return (
    <>
    <Navbar />
   <Routes>
    <Route path='/' element={<Home />} />
    <Route path='/about-us' element={<AboutUs />} />
    <Route path='/services' element={<Services />} />
    <Route path='/blogs' element={<Blogs />} />
    <Route path='/how-digital-marketing-can-help-a-business-succeed' element={<BlogOne />} />
    <Route path='/best-practices-to-optimize-your-site-for-mobile' element={<BlogTwo />} />
    <Route path='/contact-us' element={<ContactUs />} />
    <Route path='/general-terms' element={<GeneralTerms />} />
    <Route path='/data-security' element={<DataSecurity />} />
    <Route path='/cookie-policy' element={<CookiePolicy />} />
    <Route path='/terms-of-service' element={<TermsOfService />} />
    <Route path='/privacy-policy' element={<PrivacyPolicy />} />
    </Routes>
    <Footer />
    </>
  )
}

export default App
