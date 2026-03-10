import React from 'react'

function CountryTable({Countries,Query}) {
  const FilteredCountries = Query
      ? Countries.filter((country) =>
          country.name?.common?.toLowerCase().includes(Query.toLowerCase())
        )
      : Countries;
  return (
    <div className='p-10'>
      {FilteredCountries.length===0 ? <p>No countries found</p> : (
        <table className='w-full bg-white rounded overflow-hidden '>
          <thead>
            <tr className='bg-orange-500 text-white'>
              <th className='p-3 text-left'>Flag</th>
              <th className='p-3 text-left'>Country Name</th>
              <th className='p-3 text-left'>Capital</th>
            </tr>
          </thead>
          <tbody>
            {FilteredCountries.map((Country,Index)=>(
              <tr key={Index} className='border-b-2 border-gray-200 hover:bg-orange-50'>
                <td className='p-3'>
                  <img src={Country.flags?.svg} className='w-[50px] h-[30px] object-cover rounded' alt="country flag" />
                </td>
                <td className='p-3 font-semibold '>{Country.name?.common}</td>
                <td className='p-3'>{Country.capital?.[0]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default CountryTable
