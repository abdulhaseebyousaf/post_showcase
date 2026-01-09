import React from 'react'
import { Link } from 'react-router-dom'
const Home = () => {
  return (
    <div>
      <div className='h-lvh flex  justify-center w-full  items-center'>
      <Link to={"/posts"}>
      <button className='cursor-pointer'>Posts</button>
      </Link>
      </div>
    </div>
  )
}

export default Home
