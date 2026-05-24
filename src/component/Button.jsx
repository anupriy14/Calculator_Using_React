import React from 'react';

function Button({ label, onClick, variant = 'dark-gray', isDouble = false }) {
  const baseStyle = "h-14 font-sans text-2xl rounded-full flex items-center justify-center active:scale-90 transition-transform select-none cursor-pointer";
  
  const variants = {
    'dark-gray': 'bg-neutral-800 text-white hover:bg-neutral-700',
    'light-gray': 'bg-neutral-400 text-black hover:bg-neutral-300 font-medium',
    'orange': 'bg-orange-500 text-white hover:bg-orange-400 text-3xl font-medium',
    'orange-active': 'bg-white text-orange-500 text-3xl font-semibold',
  };

  const widthStyle = isDouble ? 'col-span-2 px-6 justify-start w-full' : 'w-14';

  return (
    <button 
      onClick={() => onClick(label)} 
      className={`${baseStyle} ${variants[variant]} ${widthStyle}`}
    >
      {label}
    </button>
  );
}

export default Button;