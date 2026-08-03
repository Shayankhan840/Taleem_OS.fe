import React from 'react'

const button = ({ text }) => {
  return (
    <div>
      <button className="primary-btn px-3 py-2  font-medium text-xl text-center rounded-xl">
        {text}
      </button>
    </div>
  )
}

export default button;