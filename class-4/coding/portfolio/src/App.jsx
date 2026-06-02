import React from 'react'
import Navbar from './components/Navbar'
import ProjectCard from './components/ProjectCard'
import { useState } from 'react'

const App = () => {


  const [viewBlog, setViewBlog] = useState(false)

  const [blogTitle, setBlogTitle] = useState("My Blog")



  const appName = "My Portfolio"
  const myProjects=[
    {
      title:"E commerce Website",
      description:"Ecommerce website for selling products online."
    },
    {
      title:"Task Management App",
      description:"A simple task management application."
    },
    {
      title:"Weather App",
      description:"A weather application that shows current weather conditions."
    }

  ]

  return (
    <div>
      <Navbar appName={appName} />
    <div >
   <div className='flex justify-around'>
     {myProjects.map((project) => (
      <ProjectCard key={project.title} title={project.title} description={project.description} />
    ))}

   </div>



{viewBlog && <ProjectCard title={blogTitle} description="A blogging platform for sharing articles and posts." />}


    <button
    onClick={()=>setViewBlog(!viewBlog)}

     className='bg-green-500 text-white px-4 py-2 rounded'>
   {viewBlog ? "Hide Blog" : "View Blog"}
     </button>
</div>

    </div>
  )
}

export default App