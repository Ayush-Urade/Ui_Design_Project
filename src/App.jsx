import React from 'react'
import Section1 from './components/Section1/Section1.jsx'


const App = () => {
  const users = [
    {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=688',
      intro:'A loyal customer who frequently engages with our platform and provides positive feedback on new features.',
      color:'royalblue',
      tag:'Satisfied'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661777467209-d1fb895cd266?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500',
      intro:'A user who feels their needs are partially met but seeks better personalization and faster support.',
      color:'lightseagreen',
      tag:'UnderServed'
    },
    {
      img:'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=688',
      intro:'An individual with limited access to financial tools who is exploring digital banking solutions for the first time.',
      color:'orange',
      tag:'Underbanked'
    },
    {
      img:'https://images.unsplash.com/photo-1600275669439-14e40452d20b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
      intro:'A potential user interested in modern financial products but not yet familiar with our platform.',
      color:'purple',
      tag:'Unaware'
    },
        {
      img:'https://plus.unsplash.com/premium_photo-1669592892196-0cd0d8d2f189?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764',
      intro:'A disengaged user who has stopped using our services and needs reactivation or retention strategies.',
      color:'black',
      tag:'Inactive'
    }
  ]
  return (
    <div>
      <Section1 users={users}/>
      
    </div>
  )
}

export default App