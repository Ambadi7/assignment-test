import React from 'react'
import Hero from './Hero'
import Form from './Form'
import Card from './Card'

const Body = () => {
  return (
    <>
        <div className='bg-gray-100'>
            <Hero/>
            <Card/>
            <Form/>
        </div>
        
    </>
  )
}

export default Body