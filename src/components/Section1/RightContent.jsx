import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-full p-6 w-2/3 flex rounded-4xl overflow-x-auto flex-nowrap gap-[10px]'>
      {props.users.map(function(elem,idx){
         return <RightCard key={idx} color={elem.color}  intro={elem.intro} id={idx} img={elem.img} tag={elem.tag}/>
      })}
      
    </div>
  )
}

export default RightContent