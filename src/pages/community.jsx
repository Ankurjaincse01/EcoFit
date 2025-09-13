import React from 'react'

const community = () => {
  return (
  <div className="layout-content-container flex flex-col flex-1 px-4 sm:px-6 lg:px-40">
  {/* Page Title */}
  <div className="flex flex-wrap justify-between gap-3 p-4">
    <p className="text-[#121712] tracking-light text-2xl sm:text-3xl lg:text-[32px] font-bold leading-tight min-w-0 lg:min-w-72">Community</p>
  </div>
  {/* Tab Navigation */}
  <div className="pb-3">
    <div className="flex border-b border-[#dde4dd] px-4 gap-4 sm:gap-8 overflow-x-auto">
      <a className="flex flex-col items-center justify-center border-b-[3px] border-b-[#121712] text-[#121712] pb-[13px] pt-4 whitespace-nowrap" href="#">
        <p className="text-[#121712] text-sm font-bold leading-normal tracking-[0.015em]">Forums</p>
      </a>
      <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#678367] pb-[13px] pt-4 whitespace-nowrap" href="#">
        <p className="text-[#678367] text-sm font-bold leading-normal tracking-[0.015em]">Groups</p>
      </a>
    </div>
  </div>
  {/* Search Bar */}
  <div className="px-4 py-3">
    <label className="flex flex-col min-w-40 h-12 w-full">
      <div className="flex w-full flex-1 items-stretch rounded-xl h-full">
        <div className="text-[#678367] flex border-none bg-[#f1f4f1] items-center justify-center pl-4 rounded-l-xl border-r-0" data-icon="MagnifyingGlass" data-size="24px" data-weight="regular">
          <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
            <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
          </svg>
        </div>
        <input placeholder="Search forums" className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#121712] focus:outline-0 focus:ring-0 border-none bg-[#f1f4f1] focus:border-none h-full placeholder:text-[#678367] px-4 rounded-l-none border-l-0 pl-2 text-sm sm:text-base font-normal leading-normal" defaultValue />
      </div>
    </label>
  </div>
  {/* Featured Discussions Section */}
  <h3 className="text-[#121712] text-lg sm:text-xl font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Featured Discussions</h3>
  {/* Discussion Cards */}
  <div className="p-2 sm:p-4 mb-4 sm:mb-6">
    <div className="flex flex-col sm:flex-row items-stretch justify-between gap-4 rounded-xl">
      <div className="flex flex-col gap-2 sm:gap-3 flex-[2_2_0px] order-2 sm:order-1">
        <p className="text-[#121712] text-sm sm:text-base font-bold leading-tight">Vegan Athletes Unite!</p>
        <p className="text-[#678367] text-xs sm:text-sm font-normal leading-normal">A space for vegan athletes to share tips, training plans, and support each other.</p>
        <ul className="list-disc pl-4 sm:pl-5 text-[#678367] text-xs sm:text-sm font-normal leading-normal space-y-1">
          <li>Share your favorite plant-based protein sources</li>
          <li>Discuss recovery strategies and supplements</li>
          <li className="hidden sm:list-item">Connect with local vegan sports groups</li>
          <li className="hidden sm:list-item">Post your workout routines and results</li>
        </ul>
        {/* Show more/less toggle for mobile */}
        <button className="sm:hidden text-[#06402a] text-xs font-medium text-left" onclick="toggleDetails(this)">
          Show more...
        </button>
        <ul className="hidden list-disc pl-4 text-[#678367] text-xs font-normal leading-normal space-y-1">
          <li>Connect with local vegan sports groups</li>
          <li>Post your workout routines and results</li>
        </ul>
      </div>
      <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg sm:rounded-xl flex-1 order-1 sm:order-2 min-h-[200px] sm:min-h-0" style={{backgroundImage: 'url("assets/course thumbnail.avif")'}} />
    </div>
  </div>
  <div className="p-2 sm:p-4 mb-4 sm:mb-6">
    <div className="flex flex-col sm:flex-row items-stretch justify-between gap-4 rounded-xl">
      <div className="flex flex-col gap-2 sm:gap-3 flex-[2_2_0px] order-2 sm:order-1">
        <p className="text-[#121712] text-sm sm:text-base font-bold leading-tight">Plant-Based Nutrition</p>
        <p className="text-[#678367] text-xs sm:text-sm font-normal leading-normal">Discuss the best plant-based diets for optimal health and fitness.</p>
        <ul className="list-disc pl-4 sm:pl-5 text-[#678367] text-xs sm:text-sm font-normal leading-normal space-y-1">
          <li>Share your favorite vegan recipes and meal plans</li>
          <li>Ask questions about nutrition and supplements</li>
          <li className="hidden sm:list-item">Debunk common myths about plant-based eating</li>
          <li className="hidden sm:list-item">Post research articles and resources</li>
        </ul>
        {/* Show more/less toggle for mobile */}
        <button className="sm:hidden text-[#06402a] text-xs font-medium text-left" onclick="toggleDetails(this)">
          Show more...
        </button>
        <ul className="hidden list-disc pl-4 text-[#678367] text-xs font-normal leading-normal space-y-1">
          <li>Debunk common myths about plant-based eating</li>
          <li>Post research articles and resources</li>
        </ul>
      </div>
      <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg sm:rounded-xl flex-1 order-1 sm:order-2 min-h-[200px] sm:min-h-0" style={{backgroundImage: 'url("assets/community-discussion.jpg")'}} />
    </div>
  </div>
</div>

  )
}

export default community