import React, { useState } from 'react'
import { Children } from 'react'

const Button = ({children, setCategory, category}) => {

    const isSelected = (children.toLowerCase() === category.toLowerCase()) ;

    const baseStyle = 'rounded-3xl duration-200 text-white p-2 text-2xl';
    const activeStyle = 'bg-blue-900 ring-4 ring-white';
    const inactiveStyle = 'bg-blue-700 hover:bg-blue-600 ring-2 ring-blue-700 hover:ring-4';

  return (
    <div>
      <button 
      className = {`${baseStyle} ${isSelected ? activeStyle : inactiveStyle }`}
      onClick={() => {setCategory(children)}}
      >
        {children}
    </button>
    </div>
  )
}

export default Button
