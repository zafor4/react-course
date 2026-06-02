import React from 'react'

const ProjectCard = ({ title, description }) => {
  return (
    <div className='border p-4 m-4'>
      <h2 >{title}</h2>
      <p>{description}</p>
    </div>
  )
}

export default ProjectCard