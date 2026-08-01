import React from 'react'

const button = ({text}) => {
  return (
    <div>
        <button className = "bg-[#046A44] px-4 py-2 text-[#ffff] rounded-xl font-medium text-xl text-center">
          {text}
        </button>
    </div>
  )
}

export default button;