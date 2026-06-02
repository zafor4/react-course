import React from 'react'

const Navbar = ({ appName }) => {
  return (
    <div className='bg-blue-600 p-4'>
        <h1>{appName}</h1>
    </div>
  )
}

export default Navbar