import React from 'react'
import { title, users, product } from './data/list'

function Service() {
    


  return (
    <div>
      <div className='result'></div>
      Service
      {
        product.map((item,index)=>(
            <div key={index}>{item}</div>
        ))
      }
      {
        users.map((items)=> (
          <div className='content' key={items.id}>
            <h2>{items.name}</h2>
            <h2>{items.age}</h2>
            <h2>{items.city}</h2>
          </div>
        ))
      }
      <h3>{title}</h3>
    </div>
  )
}

export default Service