import React from 'react'
import { useForm  } from 'react-hook-form'
function SearchBar({setQuery}) {
    let {register,handleSubmit,reset} = useForm()
    
    const onSubmit=(data)=>{
        setQuery(data.query)
        reset()
    }
  return (
    <form onSubmit={(e) => handleSubmit(onSubmit)(e)}>
        <input type="text" {...register("query",{required:true})}  placeholder="Enter to search"className='border-2 border-white rounded w-[500px] p-3 m-3 h-10' />
        <button  className='border-2 border-white  bg-orange-400 mt-20  p-2 rounded-xl h-10' >Search</button>
    </form>
  )
}

export default SearchBar    