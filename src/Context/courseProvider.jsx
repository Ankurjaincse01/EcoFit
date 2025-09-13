import React, { createContext, useEffect, useState } from 'react'
import { getcoursesData } from '../utils/localStorage'
export const CourseContext = createContext()

 const courseProvider = ({children}) => {
      const [CourseData, setCourseData] = useState("")
     useEffect(() => {
       const CourseData = getcoursesData()
       setCourseData(CourseData)
     }, [])
     
      
      
  return (
  
    <>
    <CourseContext.Provider value={CourseData}>
      {children}
    </CourseContext.Provider>

    </>
    
  )
  
}

export default courseProvider