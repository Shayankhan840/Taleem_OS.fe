import React from 'react'

const heading = () => {
    return (
        <div className="flex flex-col justify-center items-center gap-3">
            <span>
                <h2 className="font-extrabold text-[35px]">
                    Everything your academy runs on
                </h2>
            </span>
            <span className="w-[620px]">
                <p className="text-[#4f5f57] text-center">
                    Built around how academies in DG Khan actually work — paper registers, partial payments, and parents on WhatsApp.
                </p>
            </span>
        </div>
    )
}

export default heading