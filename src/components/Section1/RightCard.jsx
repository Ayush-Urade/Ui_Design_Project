import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div id="rightCard" className='h-full w-80 shrink-0 overflow-hidden relative bg-red-500 rounded-4xl'>
        <img className='h-full w-full object-cover object-center' src={props.img} alt=''/>
  <RightCardContent color={props.color} id={props.id} tag={props.tag} intro={props.intro} />
    </div>
  )
}

export default RightCard