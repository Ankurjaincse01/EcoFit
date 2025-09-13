import React from 'react'
import Iglogo from '../../assets/svg-icons/IG.svg'
import ytlogo from '../../assets/svg-icons/yt.svg'
import twlogo from '../../assets/svg-icons/tw.svg'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <>
     <footer className="bg-green-50 flex justify-center">
  <div className="flex max-w-[960px] flex-1 flex-col">
    <footer className="flex flex-col gap-6 px-4 sm:px-5 py-6 sm:py-10 text-center @container">
      <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 @[480px]:justify-around">
        <a className="text-[#6d7875] text-sm sm:text-base font-normal leading-normal min-w-40 hover:text-[#121712] transition-colors duration-200" href="#newsletter">Newsletter Signup</a>
        <a className="text-[#6d7875] text-sm sm:text-base font-normal leading-normal min-w-40 hover:text-[#121712] transition-colors duration-200" href="#terms">Terms and Conditions</a>
        <a className="text-[#6d7875] text-sm sm:text-base font-normal leading-normal min-w-40 hover:text-[#121712] transition-colors duration-200" href="#privacy">Privacy Policy</a>
        <a className="text-[#6d7875] text-sm sm:text-base font-normal leading-normal min-w-40 hover:text-[#121712] transition-colors duration-200" href="#refund">Refund Policy</a>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        <Link target='blank' to="https://www.instagram.com/veganprophecy2030/" className="p-2 hover:scale-110 transition-transform duration-200">
          <div className="text-[#6d7875] hover:text-[#121712] transition-colors duration-200" data-icon="InstagramLogo" data-size="24px" data-weight="regular">
            <img src={Iglogo}  />
          </div>
        </Link>
        <a href="#" className="p-2 hover:scale-110 transition-transform duration-200">
          <div className="text-[#6d7875] hover:text-[#121712] transition-colors duration-200" data-icon="YoutubeLogo" data-size="24px" data-weight="regular">
            <img src={ytlogo}  />
          </div>
        </a>
        <a href="#" className="p-2 hover:scale-110 transition-transform duration-200">
          <div className="text-[#6d7875] hover:text-[#121712] transition-colors duration-200" data-icon="TwitterLogo" data-size="24px" data-weight="regular">
            <img src={twlogo}  />
          </div>
        </a>
      </div>
      <p className="text-[#6d7875] text-sm sm:text-base font-normal leading-normal">© 2025 Vegan Fitness Activist | Based in India</p>
    </footer>
  </div>
</footer>

    </>
  )
}

export default Footer