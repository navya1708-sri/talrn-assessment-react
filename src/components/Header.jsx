import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className="max-w-7xl mx-auto p-4 flex items-center justify-between">
      <Link to='/' className="text-2xl font-bold">Talrn</Link>
      <nav>
        <Link to='/join' className="px-4 py-2 rounded border">Join</Link>
      </nav>
    </header>
  )
}
