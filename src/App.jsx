import React from 'react'
import Card from './Components/Card'

const App = () => {
  const arr = [
    {
      name: 'Lion',
      desc: 'The lion is known as the king of the jungle. It is a powerful wild animal with strong hunting skills and lives mostly in groups called prides.',
      img: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d'
    },
    {
      name: 'Tiger',
      desc: 'The tiger is a large and fierce animal famous for its orange coat with black stripes. It is a solitary hunter and very fast.',
      img: 'https://media.istockphoto.com/id/1420676204/photo/portrait-of-a-royal-bengal-tiger-alert-and-staring-at-the-camera-national-animal-of-bangladesh.jpg?s=612x612&w=0&k=20&c=0OCYv99Ktv3fJ-YYlg7SetHBJj3pIk58WY7GDy5VCtI='
    },
    {
      name: 'Dog',
      desc: 'Dogs are loyal and friendly animals. They are often called man’s best friend and are kept as pets all over the world.',
      img: 'https://images.squarespace-cdn.com/content/v1/54822a56e4b0b30bd821480c/45ed8ecf-0bb2-4e34-8fcf-624db47c43c8/Golden+Retrievers+dans+pet+care.jpeg'
    },
    {
      name: 'Elephant',
      desc: 'Elephants are the largest land animals. They are intelligent, social, and known for their long trunks and memory.',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm2nclwcOuadUeSzAUSGC-z-dP_OLhCd7-jg&s'
    },
    {
      name: 'Horse',
      desc: 'Horses are strong and fast animals used for riding and transportation. They have been close companions of humans for centuries.',
      img: 'https://static.vecteezy.com/system/resources/thumbnails/023/115/216/small/a-thoroughbred-black-horse-in-the-pasture-generative-ai-photo.jpg'
    },
    {
      name: 'Cat',
      desc: 'Cats are small, independent, and playful pets. They are known for their agility and love for climbing.',
      img: 'https://storage.googleapis.com/kaggle-datasets-images/4722249/8015245/737ab81969b3ce8dee6e4e578cfcb7f7/dataset-card.jpg?t=2024-04-21-09-20-50'
    }
  ];
  return (
    <div className='parent'>
      {arr.map((elem) => {

        return <Card na={elem.name} desc={elem.desc} img={elem.img} />

      })}
    </div>
  )
}

export default App
