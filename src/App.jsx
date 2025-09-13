import React, { useContext, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/others/Navbar'
import Footer from './Components/others/Footer'
import Home from './pages/home';
import About from './pages/about'
import Articles from './pages/articles'
import Courses from './pages/courses'
import Community from './pages/community'
import Login from './pages/login';
import Register from './pages/register';
import { getcoursesData, setcoursesData } from './utils/localStorage';
import {CourseContext} from './Context/courseProvider';
import Coursedescp from './pages/coursedescp';
import CoursedescpDynamic from './pages/coursedescpDynamic.jsx';
import OtpVerification from './pages/otpVerification';
import SetPassword from './pages/setPassword';
import Dashboard from './pages/dashboard';

const App = () => {
  
  
  
  
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/articles' element={<Articles/>}/>
      <Route path='/courses' element={<Courses/>}/>
      <Route path='/community' element={<Community/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/otp' element={<OtpVerification/>}/>
      <Route path='/pwd' element={<SetPassword/>}/>
       <Route path="/dashboard" element={<Dashboard />} />
      <Route path='/coursedescp' element={<CoursedescpDynamic/>}/>
      {/* Hash-based id: /coursedescp#<id> will render the same page; optional explicit route for clarity */}
      <Route path='/coursedescp/dynamic' element={<CoursedescpDynamic/>}/>
    </Routes>
     <Footer/>
    
    </>
  )
}

export default App









// import { useForm } from 'react-hook-form';

// function App() {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();

//   return (
//     <form onSubmit={handleSubmit((data) => console.log(data))}>
//       <input {...register('firstName')} />
//       <input {...register('lastName', { required: true })} />
//       {errors.lastName && <p>Last name is required.</p>}
//       <input {...register('age', { pattern: /\d+/ })} />
//       {errors.age && <p>Please enter number for age.</p>}
//       <input type="submit" />
//     </form>
//   );
// }
// export default App;