import React, { useEffect, useState } from 'react'
import { filterData, apiUrl } from "./data.js";
import NavBar from './Components/NavBar'
import Filter from './Components/Filter'
import Cards from './Components/Cards.jsx';
import Spinner from './Components/Spinner.jsx';
import { toast } from 'react-toastify'


const App = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(filterData[0].title);

  async function fetchData() {
    setLoading(true);
      try {
        let res = await fetch(apiUrl);
        let output = await res.json();

        setCourses(output.data);
      } catch {
        toast.error("something went wrong with API");
      }
    setLoading(false);
    }
    
    useEffect( () => {
      fetchData();
    }, []);

  return (
    <div className='flex flex-col min-h-screen bg-bgDark2'>
      <NavBar />

      <div>
        <Filter filterData={filterData} category={category} setCategory={setCategory}/>

        <div className='w-11/12 max-w-[1200px] mx-auto flex flex-wrap justify-center items-center min-h-[50vh]'>
          {
            loading? <Spinner/> : <Cards courses={courses} category={category}/>
          }
        </div>
      </div>
    </div>
  )
}

export default App
