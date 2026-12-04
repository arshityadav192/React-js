import React, { use, useState } from 'react'


const App = () => {
const [num, setnum] = useState(0)

function increase(){
 console.log("increase");
 setnum(num+1)
 
}

function decrease(){
  console.log('decrease');
  setnum(num-1)
  
}

function jump5(){
  console.log('jump by 5');
  setnum(num+5)
  
}
  return (
   
    <div>
      <h1>{num}</h1>
      <button onClick={increase}>increase</button>
      <button onClick={decrease}>decrease</button>
      <button onClick={jump5}>jump by 5</button>
    </div>
  )
}

export default App
