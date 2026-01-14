import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const DashboardLayout = () => {
  return (
    <div className='w-screen h-screen flex' >
        <div className='w-[200px] h-full flex flex-col items-center gap-5 bg-blue-500 p-5' >
            <img src="/public/vite.svg" alt="logo vite" width={40} height={40} />
            <div className='w-full flex flex-col items-center gap-5 mt-5' >
                <Link to={'/'} className='w-full border py-2 rounded-md text-center bg-white' >Home</Link>
                <Link to={'/product'} className='w-full border py-2 rounded-md text-center bg-white' >Product</Link>
            </div>
        </div>
        <div className='flex-1 h-full flex flex-col' >
            <div className='w-full py-6 border border-gray-400 bg-gray-200 px-5' >
                <h1>Hallo, Adam Ramadhan</h1>
            </div>
            <Outlet/>
        </div>
    </div>
  )
}

export default DashboardLayout