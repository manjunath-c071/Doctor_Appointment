import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const MyAppointment = () => {

  // ✅ Get doctors from Context
  const { doctors } = useContext(AppContext)

  return (
    <div>
      <p className='pb-3 mt-12 font-medium text-zinc-700 border'>
        My appointment
      </p>

      {/* Check if doctors exist */}
      {doctors && doctors.slice(0, 2).map((item, index) => (
        <div
          key={index}
          className="grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b"
        >

          {/* Doctor Image */}
          <div>
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 rounded-md"
            />
          </div>

          {/* Doctor Info */}
          <div>
            <p className='font-medium'>{item.name}</p>
            <p className='text-sm text-zinc-600'>{item.speciality}</p>

            <p className='font-medium mt-2'>Address:</p>
            <p>{item.adress.line1}</p>
            <p>{item.adress.line2}</p>

            <p className='mt-2'>
              <span className='font-medium'>Date & Time:</span>  
              25 July 2024 | 8:30 PM
            </p>
          </div>

          {/* Buttons */}
          <div className='flex flex-col gap-2 ml-auto'>
            <button className='bg-green-500 text-white px-3 py-1 rounded'>
              Pay Online
            </button>
            <button className='bg-red-500 text-white px-3 py-1 rounded'>
              Cancel Appointment
            </button>
          </div>

        </div>
      ))}
    </div>
  )
}

export default MyAppointment
