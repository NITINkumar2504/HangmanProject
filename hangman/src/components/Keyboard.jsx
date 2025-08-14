import React from 'react'

const KEYS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']

const Keyboard = ({activeLetters, inactiveLetters, addGuessedLetters, disabled}) => {
  return (
    <div className='grid grid-cols-5 gap-2 m-2 lg:grid-cols-10 md:grid-cols-7'>
      {KEYS.map(key => {
        const isActive = activeLetters.includes(key)
        const isInactive = inactiveLetters.includes(key)

        return (
          <button  
          className={` flex justify-center items-center p-3 aspect-square ring-2 font-bold text-xl lg:text-3xl uppercase cursor-pointer hover:not-disabled:bg-[hsl(211,87%,70%)] focus:not-disabled:bg-[hsl(211,87%,70%)]
            ${isActive ? 'active:not-disabled:text-white' : ''}
            ${isInactive ? 'disabled:opacity-[0.3]' : ''}`} 
          key={key}
          onClick={() => addGuessedLetters(key)}
          disabled = {isActive || isInactive || disabled}
          >
            {key}
          </button>
      )})} 
    </div>
  )
}

export default Keyboard
