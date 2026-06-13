import React from 'react'
import { useState } from 'react'

const Login = () => {
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const [emailError, setEmailError] = useState("");
    const [passError,setPassError]=useState("")


    const handleSubmit =(e)=>{
         e.preventDefault();


       setEmailError("")
       setPassError("")


 if (email === "") {
     setEmailError("Email is required");
     return;
   }

      if (password === "") {
     setPassError("Password required");
     return;
   }

      if (password.length < 6) {
     setPassError("Password too short");
     return;
   }
 

    }

  return (

    <div className=' p-16 '>

      <form onSubmit={handleSubmit}

       className='flex flex-col gap-2 '>
    <input
     placeholder='Type email' type='email' value={email} onChange={(e)=>setEmail(e.target.value)}  className='border p-2'/>

{emailError && <p>{emailError}</p>}
 <input
       type="password"
       placeholder="Enter Password"
       value={password}
       onChange={(e) => setPassword(e.target.value)}
     />
{passError && <p>{passError}</p>}
     <button type='submit' className='bg-red-500 text-white font-bold text-lg p-2'>Login </button>
    

      </form>

    </div>



  )
}

export default Login
