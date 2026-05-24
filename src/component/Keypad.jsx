import React from 'react';
import Button from './Button';

function Keypad({ onKeyPress, activeOperator }) {
  const buttonLayout = [
    { label: 'AC', variant: 'light-gray' },
    { label: '±',  variant: 'light-gray' },
    { label: '%',  variant: 'light-gray' },
    { label: '÷',  variant: 'orange', isActiveOp: true },
    
    { label: '7',  variant: 'dark-gray' },
    { label: '8',  variant: 'dark-gray' },
    { label: '9',  variant: 'dark-gray' },
    { label: '×',  variant: 'orange', isActiveOp: true },
    
    { label: '4',  variant: 'dark-gray' },
    { label: '5',  variant: 'dark-gray' },
    { label: '6',  variant: 'dark-gray' },
    { label: '-',  variant: 'orange', isActiveOp: true },
    
    { label: '1',  variant: 'dark-gray' },
    { label: '2',  variant: 'dark-gray' },
    { label: '3',  variant: 'dark-gray' },
    { label: '+',  variant: 'orange', isActiveOp: true },
    
    { label: '0',  variant: 'dark-gray', isDouble: true },
    { label: '.',  variant: 'dark-gray' },
    { label: '=',  variant: 'orange' },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 w-full justify-items-center">
      {buttonLayout.map((btn, index) => {
        const currentVariant = btn.isActiveOp && activeOperator === btn.label 
          ? 'orange-active' 
          : btn.variant;

        return (
          <Button
            key={index}
            label={btn.label}
            variant={currentVariant}
            isDouble={btn.isDouble}
            onClick={onKeyPress}
          />
        );
      })}
    </div>
  );
}

export default Keypad;