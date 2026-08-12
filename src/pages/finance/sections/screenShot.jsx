import React from 'react'
import { useRef, useState } from 'react';
const screenShot = () => {
    const [image, setImage] = useState(null);
    const fileUploading = useRef(null);
    const handleDivClick = () => {
        fileUploading.current.click();
    }

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(URL.createObjectURL(file));
        }
    }

    return (
        <div className="flex justify-center items-center min-w-[500px] h-[375px] bg-[#efe9e1] border border-dotted rounded-xl p-[12px] cursor-pointer" onClick={handleDivClick}>

            {image ? <img src={image} alt="img" className="min-w-[500px] h-[375px] object-cover" /> : <div className="flex flex-col items-center gap-1" >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5 "></circle><path d="m21 15-5-5L5 21"></path></svg>
                <p className="text-sm">Financial Dashoboard screenShot</p>
            </div>
            }
            <input
                type="file"
                accept="image/*"
                ref={fileUploading}
                style={{ display: "none" }}
                onChange={handleImageChange}
            />
        </div>
    )
}

export default screenShot