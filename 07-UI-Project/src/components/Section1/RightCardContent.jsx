import React from 'react'

const RightCardContent = (props) => {
  return (
      <div className='absolute top-0 left-0 h-full w-[80] p-5  flex flex-col justify-between shrink-0'>
                <h2 className='bg-white rounded-full h-10 w-10 flex justify-center items-center text-2xl font-semibold'>{props.id + 1}</h2>
                <div>
                    <p className=' mb-5 text-white text-lg '>Lorem ipsum dolor sit amet consectetur adipisicing elit.quos quia saepe modi dolore.</p>

                    <div className='flex justify-between'>
                        <button className='bg-blue-600 text-white font-medium px-4 py-2 rounded-full '>{props.tag}</button>
                        <button className='bg-blue-600 text-white font-medium px-3 py-2 rounded-full '><i className="ri-arrow-right-line"></i></button>
                    </div>


                </div>

            </div>
  )
}

export default RightCardContent
