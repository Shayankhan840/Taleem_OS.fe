import React from 'react'

const heading = () => {
    return (
        <div className="flex flex-col justify-center items-center gap-3">
            <span>
                <h2 className="font-extrabold text-[35px]">
                    Simple monthly pricing, in rupees
                </h2>
            </span>
            <span className="w-[620px]">
                <p className="text-[#4f5f57] text-center">
                    No setup fee. Cancel any time. Your data stays yours.
                </p>
            </span>
        </div>
    )
}

export default heading