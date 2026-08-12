import React from 'react'
import FinanceDetails from './sections/financeDetails';
import ScreenShot from './sections/screenShot'
const finance = () => {
    return (
        <div className="bg-white flex min-h-[574px] justify-center items-center border-b border-b-gray-400">

            <div className="flex flex-row  justify-center items-center gap-15 w-[1136px]">
                <FinanceDetails />
                <ScreenShot />
            </div>
        </div>
    )
}



export default finance