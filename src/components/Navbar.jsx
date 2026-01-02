import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='flex p-4 bg-neutral-950 text-white items-center justify-between'>
        <div className="logo text-2xl font-bold hover:scale-105 transition-all p-2 mx-12"><h1>NewsMonk</h1></div>
        <ul className='flex items-center p-2 gap-5 mx-12'>
            <Link to="/"><li className='hover:scale-105 transition-all font-semibold'>General</li></Link>
            <Link to="/Health"><li className='hover:scale-105 transition-all font-semibold'>Health</li></Link>
            <Link to="/Science"><li className='hover:scale-105 transition-all font-semibold'>Science</li></Link>
            <Link to="/Sports"><li className='hover:scale-105 transition-all font-semibold'>Sports</li></Link>
        </ul>
    </nav>
  )
}

export default Navbar