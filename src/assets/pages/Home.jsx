import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Header from '../component/Header'
import Hero from '../component/Hero'
import About from '../component/About'
import Skill from '../component/Skill'
import Education from '../component/Education'
import Footer from '../component/Footer'
import Projects from '../component/Projects'
import Card from '../component/Card'
import Work from '../component/Work'

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      once: true,
      offset: 100,
      delay: 100,
    });
  }, []);

  return (
    <>
      <Header/>
      <Hero/>
      <About/>
      <Skill/>
      <Education/>
      <Projects/>
      <Work/>
      <Card/>
      <Footer/>
    </>
  )
}

export default Home
