

const Form = () => {
  return (
    <>
        <div className="px-20 md:px-15 py-15">
            <h1 className='text-black text-4xl font-semibold'>Contact Us</h1>
            <form className="w-3/6 py-15">
                <div className='flex flex-col gap-2 pb-3 '>
                    <h6>Name</h6>
                    <input type="text" name='name' required className='w-full h-10 outline-none bg-transparent  rounded-xl px-2 border' />
                </div>

                <div className='flex flex-col gap-2 pb-3 '>
                    <h6>Email </h6>
                    <input type="email" name='email' required className='w-full h-10 outline-none bg-transparent  rounded-xl px-2 border' />
                </div>
                <div className='flex flex-col gap-2 pb-3 '>
                    <h6>Message</h6>
                    <input type="text" name='name' required className='w-full h-10 outline-none bg-transparent  rounded-xl px-2 border' />
                </div>
                <button className="px-6 py-2 bg-orange-600 rounded-md ">
                    Submit
                </button>
            </form>
        </div>
        
    </>
  )
}

export default Form