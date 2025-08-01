import React from 'react'
import About from './components/About.jsx';
import './index.css';
import Header from './components/Header.jsx';
import Projects from './components/Projects.jsx';
import Testimonial from './components/Testimonials.jsx';
import ContactForm from './components/ContactForm.jsx';
import Footer from './components/Footer.jsx';
const App = () => {
  return (
    <div className='w-full overflow-hidden'>
        
        <Header/>
        <About/>
        <Projects/>
        <Testimonial/>
        <ContactForm/>
        <Footer/>
    </div>
  )
}

export default App