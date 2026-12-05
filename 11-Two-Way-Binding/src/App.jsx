import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const sumbmitted =(e)=>{
    e.preventDefault()

    console.log("form submitted by",title);

    setTitle('')
    
  }

  return (
    <div>
      <form onSubmit={(e)=>{
        sumbmitted(e)
        
      }}>
         <input type="text" placeholder='Enter your name'
         value={title}
         onChange={(e)=>{
          setTitle(e.target.value) 
         }}/>
    
      <button>Submit</button>
      </form>
    </div>
  )
}

export default App
