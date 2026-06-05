import React from 'react'
import { useState } from 'react';

const App = () => {

  const [isLogedin,setIsLogedin]=useState(false)


  const users = [
 { id: 1, name: "Rahim",age:23 },
 { id: 2, name: "Karim",age:24 }
];


  return (
    <div>

<h1>Hello World</h1>


{isLogedin===true ?<h2>Authenticated user</h2>:<h2>Unauthorized user</h2>}


      <div>
        {users.map(user => (

  <h2 key={user.id} > {user.name} {user.age} </h2>

))}
      </div>

</div>
  )

}

export default App