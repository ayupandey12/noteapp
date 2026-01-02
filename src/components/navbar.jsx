import React from 'react'

function Navbar() {
  return (
    <div  className=" h-16 font-bold ">
      <nav className="mx-auto flex justify-between items-center h-full w-11/12">
        <div>
            <h1>Todo list</h1>
        </div>
        <div className="flex items-center">
        <ul className="flex gap-8">
            <li>Home</li>
            <li>About</li>
            <li>contacts</li>
        </ul>
        </div>
       
      </nav>
    </div>
  )
}

export default Navbar
