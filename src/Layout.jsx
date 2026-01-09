import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'


export default function Layout({children}) {
const location = useLocation();
if(location.pathname === "/") {
  return (
    <Navigate to="/posts"  />
  )
}
  return (
    <div className=' min-h-screen '>
        <main className='flex-1' >{children}</main>
        
    </div>
  )
}
