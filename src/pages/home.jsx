import React, { useState } from 'react';
import HeroImg from "../assets/images/home-hero-img.png";

const Home = () => {
  const [username, setusername] = useState("ansh")
  return (
    <>
    {/* <form action="#" onSubmit={(e) => {
      e.preventDefault;
    }
    }>
      <input value={username} onChange={(e) => {
        setusername(e.target.value)
      }
      }  className='bg-z[#f8f8f8] ' type="text"/>
      <input className='px-2 py-1 bg-green-200' type="submit" />
    </form> */}
    <div className="px-4 sm:px-6 lg:px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        
        {/* Hero section */}
        <div className="mb-8">
          <div className="p-4">
            <div
              className="flex min-h-[300px] sm:min-h-[400px] lg:min-h-[480px] flex-col gap-4 sm:gap-6 lg:gap-8 bg-cover bg-center bg-no-repeat rounded-xl items-center justify-center p-4 sm:p-6 lg:p-8"
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%), url(${HeroImg})`
              }}
            
            >
              <div className="flex flex-col gap-2 text-center max-w-4xl">
                <h1 className="text-white text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black leading-tight tracking-[-0.033em]">
                  Transform Your Life with Compassion, Strength & Purpose
                </h1>
                <h2 className="text-white text-sm sm:text-base font-normal leading-normal px-4">
                  Vegan Fitness | Mindful Living | Meaningful Activism
                </h2>
              </div>
              <a
                href="#"
                className="flex min-w-[120px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 sm:h-12 px-4 sm:px-6 bg-[#C8E6CA] text-[#121712] text-sm sm:text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#b8d6ba] transition-colors duration-200 no-underline"
              >
                <span className="truncate">Explore Courses</span>
              </a>
            </div>
          </div>
        </div>

        {/* About section */}
        <div className="px-4 mb-8">
          <h2 className="text-[#121712] text-xl sm:text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">About Me</h2>
          <p className="text-[#121712] text-base font-normal leading-normal pb-3 pt-1">
            Hi! I am Altab Hossain – a Muslim, Bengali, Vegan Activist. I believe in compassionate living. My path has been shaped by a belief – that our choices in food, thought, and action can become tools for healing. Not just for ourselves, but for the world around us. I'm deeply drawn...
          </p>
          <div className="flex py-3 justify-start">
            <a
              href="#"
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#C8E6CA] text-[#121712] text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#b8d6ba] transition-colors duration-200 no-underline"
            >
              <span className="truncate">Continue Reading</span>
            </a>
          </div>
        </div>

        {/* Featured Courses section */}
        <div className="px-4 mb-8">
          <h2 className="text-[#121712] text-xl sm:text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">Featured Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 mb-6">
            <a href="#" className="flex flex-col gap-4 rounded-lg hover:scale-105 transition-transform duration-200 no-underline">
              <div
                className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl flex flex-col"
                style={{
                  backgroundImage: 'url("https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")'
                }}
              />
              <div>
                <p className="text-[#121712] text-base font-medium leading-normal">Vegan Strength Training</p>
                <p className="text-[#658665] text-sm font-normal leading-normal">Build strength and endurance with plant-based nutrition.</p>
              </div>
            </a>
            <a href="#" className="flex flex-col gap-4 rounded-lg hover:scale-105 transition-transform duration-200 no-underline">
              <div
                className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl flex flex-col"
                style={{
                  backgroundImage: 'url("https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")'
                }}
              />
              <div>
                <p className="text-[#121712] text-base font-medium leading-normal">Mindful Eating for Athletes</p>
                <p className="text-[#658665] text-sm font-normal leading-normal">Optimize your performance with mindful eating practices.</p>
              </div>
            </a>
          </div>
          <div className="flex py-6 justify-center">
            <a
              href="#"
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#f0f4f0] text-[#121712] text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#e0e4e0] transition-colors duration-200 no-underline"
            >
              <span className="truncate">View All Courses</span>
            </a>
          </div>
        </div>

        {/* Testimonials section */}
        <div className="px-4 mb-8">
          <h2 className="text-[#121712] text-xl sm:text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">Testimonials</h2>
          <div
            className="bg-cover bg-center flex flex-col items-stretch justify-end rounded-xl pt-20 sm:pt-32 lg:pt-[132px]"
            style={{
              backgroundImage: 'linear-gradient(0deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 100%), url("https://images.pexels.com/photos/3823495/pexels-photo-3823495.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")'
            }}
          >
            <div className="flex w-full items-end justify-between gap-4 p-4 sm:p-6">
              <div className="flex max-w-[440px] flex-1 flex-col gap-1">
                <p className="text-white tracking-light text-lg sm:text-xl lg:text-2xl font-bold leading-tight">
                  "This program changed my life! I'm stronger, healthier, and more aligned with my values than ever before."
                </p>
                <p className="text-white text-sm sm:text-base font-medium leading-normal">- Alis, Student</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Home;