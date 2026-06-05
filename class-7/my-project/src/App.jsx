import React from 'react'
import { useState } from 'react'

const App = () => {



  const [tasks, setTasks] = useState([])


  const [inputValue, setInputValue] = useState('')




  const addTask = () => {
   setTasks([...tasks, inputValue])
  }








  const deleteTask = (index) => {
    const newTasks = [...tasks]
    newTasks.splice(index, 1)
    setTasks(newTasks)
  }


  return (
    <div className='h-screen  '>
      <div className=' bg-green-400 items-center  m-24 rounded-lg h-96 w-96 p-4 '>
        <h1 className='text-center text-2xl font-extrabold'>My To Do List</h1>

        <div className='grid grid-cols-4 gap-4 mt-4'>
          <input
            className='border-2 border-gray-300 rounded-lg p-2 w-full mt-4 col-span-3'
            type='text'
            placeholder='Add a new task...'
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button
            onClick={addTask}
           className='bg-blue-500 text-white rounded-lg p-2 mt-4 w-full col-span-1'>
            Add
          </button>
        </div>

        <div>




          <ul className='mt-4'>
            {tasks.map((task, index) => (
              <li key={index} className='flex justify-between items-center bg-white rounded-lg p-2 mb-2'>
                {task}
                <button
                  className='bg-red-500 text-white rounded-lg p-1'
                  onClick={() => deleteTask(index)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>



        </div>

      </div>
    </div>
  )
}

export default App