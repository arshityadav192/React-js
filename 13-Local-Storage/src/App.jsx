import React from 'react'

const App = () => {
  localStorage.setItem('user','Arshit')
  const user = localStorage.getItem('user')
  console.log(user);
  localStorage.setItem('age','18')
  const age = localStorage.getItem('age')
  console.log(age);
  

  localStorage.removeItem('age')


  const usera = {
    name:"Arshit",
    age : 18,
    branch :'cse'
  }
  
  localStorage.setItem('usera',JSON.stringify(usera))

  const customer = JSON.parse(localStorage.getItem('usera'))

  console.log(customer);





  
  localStorage.clear()
  
 
 
  


  
  return (
    <div>
      App
    </div>
  )
}

export default App

