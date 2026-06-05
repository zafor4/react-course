import React from 'react'
import { useState } from 'react'

const App = () => {

  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [email,setEmail]=useState('')
  
  const handleClick=()=>{
    console.log(userName,email,password)
  }

  const handleChange=(e)=>{
    setUserName(e.target.value)
  }

  return (
    <div className='h-screen flex items-center justify-center'>
<div className='bg-mist-500 p-4'>

        <h1>Welcome to my Site</h1>


<div className='flex flex-col gap-2 w-full'>
        <input 
        type="text" 
        placeholder='Type your username...' 
        className='p-2 rounded-md border' 
        value={userName}
       onChange={(e)=>handleChange(e)}
      />
      <input
      type='text'
      placeholder='email'
       className='p-2 rounded-md border' 
       value={email}
       onChange={(e)=>{
setEmail(e.target.value)
       }}
      />
      <input 
        type="password" 
        placeholder='Type your password...' 
        className='p-2 rounded-md border mx-2' 
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
</div>

      <button onClick={handleClick} className='bg-blue-500 text-white p-2 rounded-md'>Login</button>
</div>
    </div>
  )
}

export default App