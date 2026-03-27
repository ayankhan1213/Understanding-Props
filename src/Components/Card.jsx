import React from 'react'

const Card = (details) => {    
  return (
    <div className='card'>
        <img src={details.img} alt="" />
        <h2>{details.na}</h2>
        <p>{details.desc}</p>
        <button>View Profile</button>
    </div>
  )
}
export default Card
