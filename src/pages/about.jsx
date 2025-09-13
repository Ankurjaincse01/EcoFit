import React from 'react'
import Activism1iMG  from '../assets/images/activism1.jpg'
import Activism2iMG  from '../assets/images/activism2.webp'

const about = () => {
  return (
    <>
    <div className="px-4 sm:px-6 lg:px-40 flex flex-1 justify-center py-5">
  <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
    {/* About Me Hero Section */}
    <div className="flex flex-wrap justify-between gap-3 p-4">
      <div className="flex min-w-full lg:min-w-72 flex-col gap-3">
        <p className="text-[#121712] tracking-light text-2xl sm:text-3xl lg:text-[32px] font-bold leading-tight">About me</p>
        <p className="text-[#658665] text-sm sm:text-base font-normal leading-normal">
          Hi! I am Altab Hossain – a Muslim, Bengali, Vegan Activist. I believe in compassionate living. My path has been shaped by a belief – that our choices in food, thought, and action can become tools for healing. Not just for ourselves, but for the world around us. I'm deeply drawn to physical fitness, mental well-being, food, books, spirituality, and conscious living. These are the practices that ground and guide the way I live and serve.
        </p>
        <p className="text-[#658665] text-sm sm:text-base font-normal leading-normal">
          This space is an extension of that path – a space to learn, to grow, and to reconnect with what truly matters – within us and beyond us. Welcome to a journey of strength, stillness, and compassion.
        </p>
      </div>
    </div>
    {/* Early Influences Section */}
    <div className="px-4">
      <h2 className="text-[#121712] text-xl sm:text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">Early Influences</h2>
      <p className="text-[#121712] text-sm sm:text-base font-normal leading-normal pb-3 pt-1">
        My foundation was shaped by the timeless principles of Islam–values of righteousness, kindness, fairness, and a deep commitment to doing no harm.
        Over time, I also found inspiration in the Buddhist philosophy of non-violence.
        Together, these values continue to guide the way I live and serve.
      </p>
    </div>
    {/* Image Gallery - Responsive */}
    <div className="p-4">
      {/* Mobile: Single column stack */}
      <div className="grid grid-cols-1 gap-2 sm:hidden">
        <div className="w-full bg-top bg-no-repeat bg-cover aspect-video rounded-xl" style={{ 
        backgroundImage: `url(${Activism1iMG})`}} />
        <div className="w-full bg-top bg-no-repeat bg-cover aspect-video rounded-xl" style={{ 
        backgroundImage: `url(${Activism2iMG})`}} />
      </div>
      {/* Tablet and Desktop: Complex grid */}
      <div className="hidden sm:block">
        <div className="w-full gap-2 overflow-hidden bg-white aspect-[3/2] rounded-xl grid grid-cols-[2fr_1fr_1fr]">
          <div className="w-full bg-center bg-no-repeat bg-cover aspect-auto rounded-xl row-span-2" style={{ 
        backgroundImage: `url(${Activism1iMG})`}} />
          <div className="w-full bg-center bg-no-repeat bg-cover aspect-auto rounded-xl col-span-2 row-span-2" style={{ 
        backgroundImage: `url(${Activism2iMG})`}} />
        </div>
      </div>
    </div>
    {/* Activism Milestones Section */}
    <div className="px-4">
      <h2 className="text-[#121712] text-xl sm:text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">Activism Milestones</h2>
      <div className="grid grid-cols-[40px_1fr] gap-x-2">
        <div className="flex flex-col items-center gap-1 pt-3">
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-6" style={{backgroundImage: 'url("https://png.pngtree.com/png-clipart/20230508/original/pngtree-gem-flat-icon-png-image_9148247.png")'}} />
          <div className="w-[1.5px] bg-[#dce5dc] h-2 grow" />
        </div>
        <div className="flex flex-1 flex-col py-3">
          <p className="text-[#121712] text-sm sm:text-base font-medium leading-normal">First Protest</p>
          <p className="text-[#658665] text-sm sm:text-base font-normal leading-normal">2018</p>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="w-[1.5px] bg-[#dce5dc] h-2" />
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-6" style={{backgroundImage: 'url("https://png.pngtree.com/png-clipart/20230508/original/pngtree-gem-flat-icon-png-image_9148247.png")'}} />
          <div className="w-[1.5px] bg-[#dce5dc] h-2 grow" />
        </div>
        <div className="flex flex-1 flex-col py-3">
          <p className="text-[#121712] text-sm sm:text-base font-medium leading-normal">Published Article</p>
          <p className="text-[#658665] text-sm sm:text-base font-normal leading-normal">2020</p>
        </div>
        <div className="flex flex-col items-center gap-1 pb-3">
          <div className="w-[1.5px] bg-[#dce5dc] h-2" />
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-6" style={{backgroundImage: 'url("https://png.pngtree.com/png-clipart/20230508/original/pngtree-gem-flat-icon-png-image_9148247.png")'}} />
        </div>
        <div className="flex flex-1 flex-col py-3">
          <p className="text-[#121712] text-sm sm:text-base font-medium leading-normal">Community Event</p>
          <p className="text-[#658665] text-sm sm:text-base font-normal leading-normal">2022</p>
        </div>
      </div>
    </div>
    {/* Published Articles Section */}
    <div className="px-4">
      <h2 className="text-[#121712] text-xl sm:text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">Published Articles</h2>
    </div>
    {/* Articles Grid - Responsive */}
    <div className="px-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="flex flex-col gap-2 sm:gap-3 rounded-lg">
          <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg sm:rounded-xl" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80")'}} />
          <div>
            <p className="text-[#121712] text-xs sm:text-sm lg:text-base font-medium leading-normal">Vegan Life Magazine</p>
            <p className="text-[#658665] text-xs font-normal leading-normal">Article on sustainable eating</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:gap-3 rounded-lg">
          <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg sm:rounded-xl" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80")'}} />
          <div>
            <p className="text-[#121712] text-xs sm:text-sm lg:text-base font-medium leading-normal">Plant-Based Fitness</p>
            <p className="text-[#658665] text-xs font-normal leading-normal">Interview with a vegan fitness expert</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:gap-3 rounded-lg">
          <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg sm:rounded-xl" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80")'}} />
          <div>
            <p className="text-[#121712] text-xs sm:text-sm lg:text-base font-medium leading-normal">Vegan Life Magazine</p>
            <p className="text-[#658665] text-xs font-normal leading-normal">Article on sustainable eating</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:gap-3 rounded-lg">
          <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg sm:rounded-xl" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80")'}} />
          <div>
            <p className="text-[#121712] text-xs sm:text-sm lg:text-base font-medium leading-normal">Plant-Based Fitness</p>
            <p className="text-[#658665] text-xs font-normal leading-normal">Interview with a vegan fitness expert</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

    </>
  )
}

export default about