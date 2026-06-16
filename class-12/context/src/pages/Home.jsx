import React from 'react'
import HeroSection from '../components/Home/HeroSection'

const Home = (props) => {




  return (
    <div>
        <HeroSection username={props.username} />
    </div>
  )
}

export default Home