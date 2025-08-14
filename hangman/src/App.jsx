import { useCallback, useEffect, useState } from 'react'
import './App.css'
import words from './wordList.json'
import {HangmanDrawing, HangmanWord, Keyboard, Button} from './components/index'

const categoryList = ["easy", "animals", "countries", "medium",
    "professions", "fantasy", "hard", "household", "programming"];

function App() {
  const [category, setCategory] = useState('programming');
  const [wordToGuess, setWordToGuess] = useState("")
  const [guessedLetters, setGuessedLetters] = useState([])

  const incorrectLetters = guessedLetters.filter((letter) => !wordToGuess.includes(letter))

  const getrandomWord = (categoryName) => {
    const wordList = words[categoryName.toLowerCase()] ;
    const randomIndex = Math.floor(Math.random() * wordList.length);
    return wordList[randomIndex];  
  }

  // result
  const isLoser = incorrectLetters.length >= 6 // length of bodyParts array
  //if every iteration of loop return true, every returns true
  const isWinner = wordToGuess.split("").every(letter => guessedLetters.includes(letter))

  // to load word when category changes
  useEffect(()=> {
    setGuessedLetters([])
   const newWord = getrandomWord(category);
   setWordToGuess(newWord);
  }, [category])


  // to make change in guessedLetters array when a key is pressed
  const addGuessedLetters = useCallback((letter) => {
     if(guessedLetters.includes(letter) || isWinner || isLoser) return;

     setGuessedLetters(currentLetters => [...currentLetters, letter]);
  },[guessedLetters, isLoser, isWinner])

  // useEffect(() => {
  //   const handler  = (e) => {
  //     const key = e.key
  //     if(!key.match(/^[a-zA-Z]$/)) return

  //     e.preventDefault();
  //     addGuessedLetters(key);
  //   }

  //   document.addEventListener('keypress', handler)

  //   // remove eventlistener
  //   return () => {  
  //     document.removeEventListener('keypress', handler)
  //   }
  // }, [guessedLetters])


  return (
    <div className='bg-gray-300 w-full flex flex-col gap-2 items-center p-2 min-w-[475px]'>
      <div className='grid grid-cols-2 md:grid-cols-3 place-items-center lg:flex lg:flex-wrap gap-4 lg:justify-center lg:items-center m-3'>
        {categoryList.map(cat => (
          <Button key={cat} setCategory={setCategory} category={category}>{cat}</Button>
        ))}
      </div>

      <div className='text-xl m-2 lg:text-3xl '>
        {isWinner && 'Winner! - Refresh to try again'}
        {isLoser && 'Game Over - Refresh to try again'}
      </div>

      
      <HangmanDrawing noOfGuesses = {incorrectLetters.length} />
      <HangmanWord guessedLetters = {guessedLetters} wordToGuess = {wordToGuess} reveal = {isLoser} />
      <Keyboard 
      disabled = {isLoser || isWinner}
      activeLetters = {guessedLetters.filter(letter => wordToGuess.includes(letter))}
      inactiveLetters = {incorrectLetters}
      addGuessedLetters = {addGuessedLetters}  
      />
    </div>
  )
}

export default App
