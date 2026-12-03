import React from 'react'
import RightCardContent from './RightCardContent'

const RightContent = (props) => {
    return (
        <div className='h-full w-1/3 relative rounded-4xl overflow-hidden shrink-0 '>
            <img className='h-full w-full object-cover' src={props.img} alt="" />

            <RightCardContent tag={props.tag} id={props.id} />
           
         

        </div>
    )
}

export default RightContent
