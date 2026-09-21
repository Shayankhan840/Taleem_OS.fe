import React from 'react'
import { NavLink } from 'react-router-dom';


const profile = () => {
  return (
    <div>
      <nav className="bg-amber-100 border border-indigo-400">
        <NavLink
          to="/update-profile"
          className={({ isActive }) =>
            `link-style ${isActive ? "block rounded-md bg-[#E8F3ED] px-3 py-2 font-semibold text-[#06231A]" : "text-[#5F6B65]"}`
          }
          onClick={() => setIsOpen(false)}
        >
          Update
        </NavLink>
      </nav>
    </div>
  )
}

export default profile