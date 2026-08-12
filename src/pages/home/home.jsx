import React from 'react'
import AcadmeyFinanceDetails from './sections/acadmeyFinanceDetails'
import HomeDetails from './sections/homeDetails'
const home = () => {

  const cubicBg = "repeating-linear-gradient(45deg, rgba(4, 106, 68, 0.05) 0px, rgba(4, 106, 68, 0.05) 1px, transparent 1px, transparent 22px), repeating-linear-gradient(-45deg, rgba(4, 106, 68, 0.05) 0px, rgba(4, 106, 68, 0.05) 1px, transparent 1px, transparent 22px) rgb(247, 249, 248)"

  return (
    <div className="bg-white flex min-h-screen justify-center items-center border-b border-b-gray-200" style={{ background: cubicBg }} >
      <div className="flex flex-row  justify-center items-center gap-20 mt-8 ">
        <HomeDetails />
        <AcadmeyFinanceDetails />
      </div>
    </div>
  )
}

export default home