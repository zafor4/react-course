import React from 'react'
import Home from './pages/Home'
import Navbar from './components/Navbar'

const App = () => {

  const username = "Zafor Iqbal"



  return (
    <div>
      <Navbar username={username} />
      <Home username={username} />
    </div>
  )
}

export default App