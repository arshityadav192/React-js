import React from 'react'

const App = () => {
  const sumbitHandeler = (e)=>{
   e.preventDefault()
    console.log("form Submitted");
    
  }
  return (
    <div>
          <form onSubmit={(e)=>{
            sumbitHandeler(e)
          }
          }>
            <input type="text" placeholder='Enter your name' />
            <button>Submit</button>
          </form>
    </div>
  )
}

export default App
