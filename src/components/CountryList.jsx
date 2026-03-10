import React from 'react'
import CountryCard from './CountryCard'
import CountryTable from './CountryTable'
function CountryList({Countries,Query,viewType,setViewType}) {

  return (
    <div>
        <button 
          className={'border-2 border-white mt-20 p-2 me-4 rounded-xl bg-orange-400'}
          onClick={()=>setViewType("Grid")}
        >Grid View</button>
        <button 
          className={'border-2 border-white mt-20 p-2 rounded-xl bg-orange-400'}
          onClick={()=>setViewType("Table")}
        >Table View</button>
        
        {viewType==='Grid' ? (
          <div className='flex flex-wrap w-full h-full p-10 gap-10 justify-center'>
            <CountryCard Countries={Countries} Query={Query}/>
          </div>
        ) : (
          <CountryTable Countries={Countries} Query={Query}/>
        )}
    </div>
  )
}

export default CountryList