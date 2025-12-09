import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import RealtedDoctors from "../components/RealtedDoctors";

const Appointment = () => {
  const { docId } = useParams();
  const { doctors, currencySymbol } = useContext(AppContext);

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlot, setDocSlot] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  const fetchDocInfo = () => {
    const info = doctors.find((doc) => doc._id === docId);
    setDocInfo(info);
  };

  // FIXED SLOT GENERATOR
  const getAvailableSlots = () => {
    if (!docInfo) return;

    let today = new Date();
    let slots = [];

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let endTime = new Date(currentDate);
      endTime.setHours(21, 0, 0, 0);

      // First day (today) logic
      if (i === 0) {
        let hour = currentDate.getHours();
        let minute = currentDate.getMinutes();

        if (hour < 10) hour = 10;
        if (minute > 30) minute = 30;

        currentDate.setHours(hour);
        currentDate.setMinutes(minute);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }

      let timeSlots = [];

      while (currentDate < endTime) {
        timeSlots.push({
          datetime: new Date(currentDate),
          time: currentDate.toLocaleString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        });

        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      slots.push(timeSlots);
    }

    setDocSlot(slots);
  };

  useEffect(() => {
    fetchDocInfo();
  }, [doctors, docId]);

  useEffect(() => {
    getAvailableSlots();
  }, [docInfo]);

  return (
    docInfo && (
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-start gap-10 bg-white p-6 rounded-2xl shadow-lg">
          
          {/* Doctor Image */}
          <div className="md:w-1/3 w-full flex justify-center">
            <div className="relative group w-64 h-64 rounded-xl overflow-hidden shadow-xl bg-blue-500 p-2 flex items-center justify-center">
              <img
                src={docInfo.image}
                alt={docInfo.name}
                className="w-full h-full object-cover rounded-lg transition-all duration-500 group-hover:opacity-0"
              />
              <img
                src={docInfo.hoverImage || docInfo.image}
                alt="hover"
                className="absolute inset-0 w-full h-full object-cover rounded-lg opacity-0 transition-all duration-500 group-hover:opacity-100"
              />
            </div>
          </div>

          {/* Doctor Info */}
          <div className="flex-1 space-y-5">
            <p className="text-3xl font-bold flex items-center gap-2">
              {docInfo.name}
              <img src={assets.verified_icon} alt="verified" className="w-6 h-6" />
            </p>

            <div className="flex items-center gap-4">
              <p className="text-lg text-gray-700">
                {docInfo.degree} — {docInfo.speciality}
              </p>
              <span className="px-4 py-1 bg-blue-100 text-blue-600 rounded-full">
                {docInfo.experience}
              </span>
            </div>

            <div className="bg-gray-50 p-5 rounded-xl border-2 border-gray-300 shadow-sm">
              <p className="text-xl font-semibold flex items-center gap-2 mb-2">
                About <img src={assets.info_icon} alt="info" className="w-5 h-5" />
              </p>
              <p className="text-gray-600 leading-relaxed">{docInfo.about}</p>
            </div>

            <p className="text-gray-500">
              Appointment fee:
              <span className="text-gray-700">
                {" "}
                {currencySymbol}
                {docInfo.fees}
              </span>
            </p>
          </div>
        </div>

        {/* Booking Slots */}
        <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700">
          <p>Booking Slots</p>

          <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
            {docSlot.length > 0 &&
              docSlot.map((item, index) => (
                <div
                  key={index}
                  onClick={() => setSlotIndex(index)}
                  className={`text-center py-6 min-w-16 rounded-full cursor-pointer 
                  ${
                    slotIndex === index
                      ? "bg-primary text-white"
                      : "border border-gray-500"
                  }`}
                >
                  <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                  <p>{item[0] && item[0].datetime.getDate()}</p>
                </div>
              ))}
          </div>
        </div>

        {/* Time Slots */}
        <div className="flex items-center gap-3 w-full overflow-x-scroll mt-4">
          {docSlot.length > 0 &&
            docSlot[slotIndex].map((item, index) => (
              <p
                key={index}
                onClick={() => setSlotTime(item.time)}
                className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer border 
                ${
                  item.time === slotTime
                    ? "bg-primary text-white"
                    : "text-gray-600 border-gray-400"
                }`}
              >
                {item.time.toLowerCase()}
              </p>
            ))}
        </div>
        <div>
          <button className="bg-primary text-white text-sm font-light px-14 py-3 rounded-full"> Book an Appointment</button>
        </div>
        {/* list Related Doctors */}

        <RealtedDoctors docId={docId} speciality={docInfo.speciality}/>
      </div>
    )
  );
};

export default Appointment;
