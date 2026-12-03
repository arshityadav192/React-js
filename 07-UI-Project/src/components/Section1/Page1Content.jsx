import React from 'react'
import Leftside from './Leftside'
import Rightside from './Rightside'

const Page1Content = (props) => {
  return (
    <div className=' h-[80vh] w-full px-10 py-5 flex gap-5 items-center '>
      <Leftside />
      <Rightside users={props.users}/>
    </div>
  )
}

export default Page1Content
