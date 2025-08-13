import React, { useState } from 'react'
import Card from "./Card"

const Cards = (props) => {
  let courses = props.courses;
  let allCourses = [];
  let category = props.category;
  const [likedCourses, setLikedCourses] = useState([]);

  const getCourses = () => {
    if(category === "All"){
      Object.values(courses).forEach((courseCategory) => {
      courseCategory.forEach((courseData) => {
        allCourses.push(courseData);
        });
      });

      return allCourses;
    }
    else{
      return courses[category];
    }
    
  };
  
  return (
    <div className='flex flex-wrap justify-center gap-4 mb-4'>
      {
        getCourses().map( (courseData) => (          
          <Card key={courseData.id} course={courseData} likedCourses={likedCourses} setLikedCourses={setLikedCourses}/>
        ))
      }
    </div>
  )
}

export default Cards
