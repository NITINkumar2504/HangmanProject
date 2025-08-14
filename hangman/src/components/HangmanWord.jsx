import React from 'react'

const HangmanWord = ({wordToGuess, guessedLetters, reveal = false}) => {

  return (
    <div className='flex gap-2 text-6xl lg:text-8xl font-bold uppercase font-mono m-2'>
      {wordToGuess.split('').map((letter, index) => (
        <span className='border-b-8' key={index}>
          {/* by default hidden  */}
          <span className = {`${guessedLetters.includes(letter) || reveal ? 'visible' : 'invisible'} ${!guessedLetters.includes(letter) && reveal ? ' text-red-700' : 'text-black'} `}>{letter}</span>
        </span>
      ))}
    </div>
  )
}

export default HangmanWord
