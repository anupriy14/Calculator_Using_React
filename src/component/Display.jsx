import React from 'react';

function Display({ value }) {
  return (
    <div className="w-full text-right px-4 pt-16 pb-4 flex flex-col justify-end min-h-[140px] h-[140px] overflow-hidden">
      <h1 className="text-6xl font-light text-white font-sans tracking-tight truncate block w-full">
        {value || '0'}
      </h1>
    </div>
  );
}

export default Display;