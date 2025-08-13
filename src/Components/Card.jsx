import React, { useState } from 'react'
import { FcLike, FcLikePlaceholder } from 'react-icons/fc';
import { toast } from 'react-toastify';

const Card = (props) => {
  let course = props.course;
  let likedCourses = props.likedCourses;
  let setLikedCourses = props.setLikedCourses;

  function clickHandler(){

    if(likedCourses.includes(course.id)){
      setLikedCourses((prev) => prev.filter(cid => cid !== course.id));
      toast.warning("like removed");
    }
    else{
      // if current course is not included and likedCourses is also empty
      if(likedCourses.length === 0){
        setLikedCourses([course.id]);
      }
      else{
        // non - emtpy
        setLikedCourses(prev => [...prev, course.id]);
      }
      toast.success("liked successfully")
    }
  }
    
  return (
    <div className='bg-bgDark/80 w-[300px] rounded-md overflow-hidden'>
      <div className='relative'>
        <img src={course.image.url} alt="" />

        <div className='w-[40px] h-[40px] bg-white rounded-full absolute right-2 bottom-[-12px] grid place-items-center'>
          <button className='cursor-pointer' onClick={clickHandler}>
            {
              likedCourses.includes(course.id)?<FcLike fontSize="1.75rem"/>: <FcLikePlaceholder fontSize="1.75rem"/>
            }
            
          </button>
        </div>
      </div>

      <div className='p-4'>
        <p className='text-white text-lg font-semibold leading-6'>{course.title}</p>
        <p className='mt-2 text-white'>
          {course.description.length>100? (course.description.substr(0, 100)) +"...": (course.description)}
        </p>
      </div>

    </div>
  )
}

export default Card
