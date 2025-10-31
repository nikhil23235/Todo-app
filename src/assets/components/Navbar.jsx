import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between  bg-violet-950  text-white py-2'>
      <div className='logo'>
            <span className='font-bold text-white mx-8 '>iTask</span>
      </div>
      <ul className='mx-9 flex gap-8'>
        <li className='cursor-pointer hover:font-bold'>Home</li>
        <li className='cursor-pointer hover:font-bold'>Your Tasks</li>
      </ul>
    </nav>
  )
}

export default Navbar
