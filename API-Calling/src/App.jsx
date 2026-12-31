import React, { useState } from 'react'
import axios from 'axios'

const App = () => {
  

  const [data,setData] = useState([]);

  /// fetch API

  
  // async function getdata(){
  //   const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')

  //   console.log(response);
    
  // }





  /// axios 



  const getdata = async()=>{
      const response = await axios.get('https://picsum.photos/v2/list')

     setData(response.data)
      

      
      
  }


  return (
    <div>
      <button onClick={getdata}>Get Data</button>

     <div>
    {data.map(function(elem,idx){
    

    return <h3>{elem.author} {idx}</h3>
    })}
     </div>
    </div>
  )
}

export default App
