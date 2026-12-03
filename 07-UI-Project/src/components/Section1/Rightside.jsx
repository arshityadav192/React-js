import React from 'react'
import RightContent from './RightContent'
import RightCardContent from './RightCardContent'

const Rightside = (props) => {
  return (
    <div id='Right' className='h-full w-2/3  p-4 flex flex-nowrap overflow-x-auto gap-10 rounded-4xl'>
   {props.users.map(function(elem,idx){
        return <RightContent key={idx} id={idx} img={elem.img} tag={elem.tag} />
   })}
     
       

    </div>
  )
}

export default Rightside
