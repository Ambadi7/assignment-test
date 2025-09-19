import React from 'react'

const Hero = () => {
  return (
    <>
        <section className="bg-gray-100 text-gray-800">
            <div className="container flex flex-col items-center justify-center p-6 mx-auto sm:py-12 lg:py-24 lg:flex-row lg:justify-between">
                <div className="flex items-center justify-center p-6 mt-8 lg:mt-0 h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128">
                    <img src="/images/watch.jpg" alt="watch-image"  className="object-contain h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128" />
                </div>
                <div className="flex w-3/4  flex-col  justify-center p-6 text-center rounded-sm lg:max-w-md xl:max-w-lg lg:text-left">
                    <h1 className="flex text-5xl font-bold leading-none sm:text-6xl justify-center">
                        <span className="text-orange-600">Watch</span>
                    </h1>
                    <p className=" flex mt-6 mb-8 text-lg sm:mb-12 justify-center">Future on Your Wrist
                    </p>
                    <div className="flex flex-col items-center justify-center space-y-4 sm:items-center sm:justify-center sm:flex-row sm:space-y-0 sm:space-x-4 ">
                        <a rel="noopener noreferrer" href="#" className=" px-8 py-3 text-lg font-semibold rounded bg-black hover:bg-orange-600 text-gray-50">Buy Now</a>
                        
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}

export default Hero