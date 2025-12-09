import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className="md:mx-10">
      <div className="grid sm:grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        
        {/* -------- Left Section -------- */}
        <div>
          <img src={assets.logo} alt="logo" className="w-40 mb-5" />
          <p className="w-full md:w-2/3 text-gray-600 leading-6">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            It has been the industry's standard dummy text ever since the 1500s.
          </p>
        </div>

        {/* -------- Center Section -------- */}
        <div>
          <p className="font-medium text-xl mb-5">COMPANY</p>
          <ul className="flex flex-col gap-2 text-gray-600 cursor-pointer">
            <li className="hover:text-blue-600 transition">Home</li>
            <li className="hover:text-blue-600 transition">About Us</li>
            <li className="hover:text-blue-600 transition">Delivery</li>
            <li className="hover:text-blue-600 transition">Privacy Policy</li>
          </ul>
        </div>

        {/* -------- Right Section -------- */}
        <div>
          <p className="font-medium text-xl mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>📞 +91 894877837</li>
            <li>📧 ismailnadaf@gmail.com</li>
          </ul>
        </div>
      </div>

      {/* -------- Copyright -------- */}
      <div className="border-t border-gray-300 mt-10 pt-5 text-center text-xs text-gray-500">
        <p>© 2025 Ismail Nadaf — All Rights Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
