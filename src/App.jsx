import './App.css';
import SearchBar from './components/SearchBar';
import CountryList from './components/CountryList';
import { useState,useEffect } from 'react';
function App(){
  //state (optional)
  let [Countries,setCountries] = useState([]);
  let [loading,setLoading] = useState(false);
  let [error,setError] = useState(null);
  let [viewType,setViewType]=useState("Grid")
  let [Query,setQuery] = useState("");
  console.log("side effect component rendered");
  useEffect(()=>{
    async function CountryData(){
        setLoading(true)
      try{
        let res=await fetch("https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags")
        if(res.status!==200){
          throw new Error("Failed to fetch")
        }
        let countryData=await res.json()
        setCountries(countryData)
      }catch(err){
        setError(err.message)
      }finally{
        setLoading(false)
      }
    }
    CountryData();
  },[])

  if(loading){
    return <p className="text-red-500 text-4xl w-full text-center">Loading...</p>
  }
  if(error){
    return <p className="text-red-500 text-4xl w-full text-center">Error: {error}</p>
  }
  // return a react element
  return (
    <div className="text-center border-2 border-blue-600  bg-blue-400 h-full ">
      {/* countries
          loading
          error
          query
          viewType 
          // grid or table */}
    <SearchBar setQuery={setQuery}/>
   <CountryList Countries={Countries} Query={Query} viewType={viewType} setViewType={setViewType}/>
    </div>
  )
}

export default App;