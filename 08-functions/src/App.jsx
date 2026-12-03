import React from 'react'

const App = () => {
  function clicked(params) {
    console.log("User Details .....",params);
    
    
  }
  return (
    <div>
      <button onClick={()=>{
        console.log("Button is clicked");
        
      }}>Click Here</button>

      <div>
        <input onChange={(elem)=>{
          console.log(elem.target.value);
          
        }} type="text" placeholder='Enter your Name'/>
      </div>

      <div>
        <input onChange={(elem)=>{
          clicked(elem.target.value);
          

        }} type="text" placeholder='Enter your Detail' />
      </div>
    </div>
  )
}

export default App
