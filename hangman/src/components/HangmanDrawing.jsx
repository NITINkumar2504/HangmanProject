import React from 'react'

// to dynamically show the body based on user's guess
const HEAD = (
  <div style={{
    width : '70px',
    height : '70px',
    borderRadius : '50%',
    border : '10px solid black',
    position : 'absolute',
    top : '12%',
    right : '-30px'
   }}>
  </div>
) 

const BODY = (
  <div style={{
    width : '10px',
    height : '110px',
    backgroundColor : 'black',
    position : 'absolute',
    top : '28%',
    right : '0px',
    borderRadius: '10px'
   }}>
  </div>
) 

const RIGHT_ARM = (
  <div style={{
    width : '100px',
    height : '10px',
    position : 'absolute',
    backgroundColor : 'black',
    top : '40%',
    right : '-95px',
    transformOrigin : 'left bottom',
    rotate: '-30deg',
    borderRadius : '10px'
   }}>
  </div>
) 

const LEFT_ARM = (
  <div style={{
    width : '100px',
    height : '10px',
    position : 'absolute',
    backgroundColor : 'black',
    top : '40%',
    right : '5px',
    transformOrigin : 'right bottom',
    rotate: '30deg',
    borderRadius : '10px'
   }}>
  </div>
) 

const RIGHT_LEG = (
  <div style={{
    width : '100px',
    height : '10px',
    position : 'absolute',
    backgroundColor : 'black',
    top : '55%',
    right : '-100px',
    transformOrigin : 'left top ',
    rotate: '60deg',
    borderRadius : '10px'
   }}>
  </div>
) 

const LEFT_LEG = (
  <div style={{
    width : '100px',
    height : '10px',
    position : 'absolute',
    backgroundColor : 'black',
    top : '55%',
    right : '10px',
    transformOrigin : 'right top',
    rotate: '-60deg',
    borderRadius : '10px'
   }}>
  </div>
) 

const BODY_PARTS = [HEAD, BODY, RIGHT_ARM, LEFT_ARM, RIGHT_LEG, LEFT_LEG]
const HangmanDrawing = ({noOfGuesses}) => {
  return (
    <div className='relative m-2'>
        {BODY_PARTS.slice(0, noOfGuesses)}
        <div className='w-[200px] h-[10px] bg-black ml-[120px]'></div>
        <div className='h-[50px] w-[10px] bg-black absolute right-0 top-0'></div>
        <div className='w-[10px] ml-[120px] h-[360px] bg-black'></div>
        <div className='w-[250px] h-[10px] bg-black'></div>
        
    </div>
  )
}

export default HangmanDrawing
