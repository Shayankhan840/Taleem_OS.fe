import React, { useState } from 'react';

const Toogler = () => {
  const [isEnglish, setIsEnglish] = useState(true);

  return (
    <div className="bg-[#ffff]">
      <button
        className={`w-10 h-7 text-center ${isEnglish ? 'primary-btn' : 'bg-[#f7f9f8]'} font-bold`}
        onClick={() => setIsEnglish(true)}
      >
        EN
      </button>
      <button
        className={`w-10 h-7 text-center ${!isEnglish ? 'primary-btn' : 'bg-[#f7f9f8]'} font-bold`}
        onClick={() => setIsEnglish(false)}
      >
        اردو
      </button>
    </div>
  );
};

export default Toogler;