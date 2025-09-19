import React from 'react'
import { useParams } from 'react-router-dom'
import { Data } from '../data/Data'

const SingleProduct = () => {
    const {id} = useParams()
    const product = Data.find((item) => Number(item.id) === Number(id))
  return (
    <div>
        <h1 className='text-black text-4xl font-semibold px-10 pt-10'>{product.productName}</h1>
    <div className='w-full flex justify-center items-center p-6'>
    
        <div key={product.id} className="max-w-xs rounded-md shadow-md bg-gray-50 text-gray-800">
                            <img src={product.image} alt="" className="object-cover object-center w-full rounded-t-md h-72 bg-gray-500" />
                            <div className="flex flex-col justify-between p-6 space-y-8">
                                <div className="space-y-2">
                                    <h2 className="text-3xl font-semibold tracking-wide">{product.productName}</h2>
                                    <p className="text-gray-800">{product.price}</p>
                                    <p className="text-gray-800">{product.description}</p>
                                </div>
                                <button  type="button" className="flex items-center justify-center w-full p-3 font-semibold tracking-wide rounded-md bg-orange-600 text-gray-50">buy now</button>
                            </div>
                        </div>
    </div>
    </div>
  )
}

export default SingleProduct