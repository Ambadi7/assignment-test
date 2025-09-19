import React, { useState } from 'react'
import { Data } from '../data/Data'
import { Link } from 'react-router-dom'

const Card = () => {
    const [products] = useState(Data)
  return (
    <div>
        <h1 className='text-black text-4xl font-semibold px-20 md:px-15 py-15'>Products</h1>
        <div className="grid grid-flow-row gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-20 md:px-15">
           
            {
                products.map((item) => {
                    return(
                        <div key={item.id} className="max-w-xs rounded-md shadow-md bg-gray-50 text-gray-800">
                            <img src={item.image} alt="" className="object-cover object-center w-full rounded-t-md h-72 bg-gray-500" />
                            <div className="flex flex-col justify-between p-6 space-y-8">
                                <div className="space-y-2">
                                    <h2 className="text-3xl font-semibold tracking-wide">{item.productName}</h2>
                                    <p className="text-gray-800">{item.price}</p>
                                </div>
                                <Link to={`/products/${item.id}`} type="button" className="flex items-center justify-center w-full p-3 font-semibold tracking-wide rounded-md bg-orange-600 text-gray-50">View Details</Link>
                            </div>
                        </div>
                    )
                })
            }
        </div>
    </div>
  )
}

export default Card