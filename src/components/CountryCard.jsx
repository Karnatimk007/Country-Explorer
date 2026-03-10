import React from 'react'

function Countrycard({Countries,Query}) {
  const FilteredCountries = Query
      ? Countries.filter((country) =>
          country.name?.common?.toLowerCase().includes(Query.toLowerCase())
        )
      : Countries;
  return (
    <div className='flex flex-wrap gap-5 items-center ml-18 p-10 bg-orange-400'>
      {FilteredCountries.length===0 ? <p>No countries added yet</p> : FilteredCountries.map((Country,Index)=>{
       return (<div className='flex flex-col bg-white w-[200px] rounded overflow-hidden' key={Index}>
            <img src={Country.flags?.svg} className='w-[200px] h-[130px] object-cover' alt="country flag" />
            <h1 className='text-sm font-semibold p-2'>{Country.name?.common}</h1>
            <p>Capital-{Country.capital[0]}</p>
            <hr/>
        </div>
        )})}
    </div>
  )
}

export default Countrycard