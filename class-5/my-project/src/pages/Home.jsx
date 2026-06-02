import React from 'react'
import HeroSectio from '../components/home/HeroSectio'
import Service from '../components/home/Service'
import Projects from '../components/home/Projects'
import About from '../components/home/About'

const Home = () => {
  return (
    <div>
      <HeroSectio/>
      <Service/>
      <Projects/>
      <About/>
    </div>
  )
}

export default Home