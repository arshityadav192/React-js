import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {

  const user = [
    {
      img: "https://tse3.mm.bing.net/th/id/OIP.Kv4k67Ok4LqkVeOS-KXWvAHaHa?r=0&w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3",
      intro: '',
      tag:'Satisfied'


    },
    {
      img: "https://media.istockphoto.com/id/1454225393/photo/beautiful-asian-woman-lawyer-working-and-gavel-tablet-laptop-in-front-advice-justice-and-law.jpg?s=170667a&w=0&k=20&c=yZGuzKh6SP4UH5CEkeJTpgAm0Y6VLwgQx-iec-o810M=",
      intro: '',
      tag: 'Underserved'
    },
    {
      img: "https://sincelastweek.com/wp-content/uploads/2024/01/LinkedIn-Professional-Etiquette-1.jpg",
      intro: '',
      tag: 'UnderBanked'
    },
    {
      img:'https://static.vecteezy.com/system/resources/thumbnails/026/843/728/small_2x/close-up-of-a-professional-business-woman-portrait-on-blur-background-business-manager-concept-ai-generated-free-photo.jpeg',
      intro:'',
      tag:'Prepostic'
    }
  ]
  return (

    <div>
      <Section1 users={user}/>
      <Section2 />

    </div>
  )
}

export default App
