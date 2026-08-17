import React, { useState } from "react";

const Toggle = () => {
  const [isEnglish, setIsEnglish] = useState(true);

  return (
    <div className="flex items-center rounded-[8px] border border-[#d9e2dd] bg-[#f7f9f8] p-[2px]">
      <button
        onClick={() => setIsEnglish(true)}
        className={`min-w-54px] cursor-pointer rounded-[8px] px-[12px] py-[5px] text-[12px] font-semibold transition-all duration-200 ${isEnglish ? 'primary-btn' : 'bg-[#f7f9f8]'

          }`}
      >
        EN
      </button>

      <button
        onClick={() => setIsEnglish(false)}
        className={`min-w-[42px] cursor-pointer rounded-[8px] px-[5px] py-[5px] text-[12px] font-semibold transition-all duration-200 ${!isEnglish ? 'primary-btn' : 'bg-[#f7f9f8]'
          }`}
      >
        اردو
      </button>
    </div>
  );
};

export default Toggle;