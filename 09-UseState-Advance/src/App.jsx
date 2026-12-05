import React, { useState } from 'react'

const App = () => {
 
 const [Num, setNum] = useState({user:'arshit',age:20})

//  const btnclicked = ()=>{
//  const newNum = {...Num};
//  newNum.user = 'Aman'

//  newNum.age = 25
//   setNum(newNum)

const btnclicked = ()=>{
  setNum(ProgressEvent => ({...ProgressEvent,age:40}))
}
 
  

//  }
  return (
    <div>
      <h1>{Num.user},{Num.age}</h1>
      <button onClick={btnclicked}>click</button>
    </div>
  )
}

export default App
