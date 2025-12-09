import React, { useState } from "react";
import { assets } from "../assets/assets";

const Myprofile = () => {
  const [userData, setUserData] = useState({
    image: assets.profile_pic,
    name: "Your Name",
    email: "helo@gmail.com",
    phone: "5451353431",
    adress: {
      line1: "20 th a main road",
      line2: "madiwal road banglore",
    },
    gender: "male",
    dob: "2000-02-04",
  });

  const [isEdit, setIsEdit] = useState(false);

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-md mt-6 flex flex-col gap-4 text-sm">

      {/* Profile Image */}
      <div className="flex justify-center">
        <img className="w-32 h-32 rounded-full object-cover" src={userData.image} alt="profile" />
      </div>

      {/* Name */}
      {isEdit ? (
        <input
          className="bg-gray-100 text-2xl font-semibold p-2 rounded border w-full text-center"
          type="text"
          value={userData.name}
          onChange={(e) =>
            setUserData((prev) => ({ ...prev, name: e.target.value }))
          }
        />
      ) : (
        <p className="text-2xl font-semibold text-center">{userData.name}</p>
      )}

      <hr className="my-2" />

      {/* Contact Information */}
      <div className="space-y-2">
        <p className="font-semibold text-gray-700 mb-1">CONTACT INFORMATION</p>

        <div>
          <p className="font-medium">Email:</p>
          <p className="text-gray-700">{userData.email}</p>
        </div>

        <div>
          <p className="font-medium">Phone:</p>
          {isEdit ? (
            <input
              className="bg-gray-100 p-2 rounded border w-full"
              type="text"
              value={userData.phone}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, phone: e.target.value }))
              }
            />
          ) : (
            <p className="text-gray-700">{userData.phone}</p>
          )}
        </div>

        <div>
          <p className="font-medium">Address:</p>
          {isEdit ? (
            <div className="space-y-2">
              <input
                className="bg-gray-100 p-2 rounded border w-full"
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    adress: { ...prev.adress, line1: e.target.value },
                  }))
                }
                value={userData.adress.line1}
                type="text"
              />
              <input
                className="bg-gray-100 p-2 rounded border w-full"
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    adress: { ...prev.adress, line2: e.target.value },
                  }))
                }
                value={userData.adress.line2}
                type="text"
              />
            </div>
          ) : (
            <p className="text-gray-700">
              {userData.adress.line1} <br />
              {userData.adress.line2}
            </p>
          )}
        </div>
      </div>

      <hr className="my-2" />

      {/* Basic Information */}
      <div className="space-y-2">
        <p className="font-semibold text-gray-700 mb-1">BASIC INFORMATION</p>

        {/* Gender */}
        <div>
          <p className="font-medium">Gender:</p>
          {isEdit ? (
            <select
              className="bg-gray-100 p-2 rounded border w-full"
              value={userData.gender}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, gender: e.target.value }))
              }
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          ) : (
            <p className="text-gray-700">{userData.gender}</p>
          )}
        </div>

        {/* DOB */}
        <div>
          <p className="font-medium">Date of Birth:</p>
          {isEdit ? (
            <input
              className="bg-gray-100 p-2 rounded border w-full"
              type="date"
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, dob: e.target.value }))
              }
              value={userData.dob}
            />
          ) : (
            <p className="text-gray-700">{userData.dob}</p>
          )}
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-4">
        {isEdit ? (
          <button
            onClick={() => setIsEdit(false)}
            className="w-full bg-green-600 text-white p-3 rounded-lg shadow hover:bg-green-700 transition"
          >
            Save Information
          </button>
        ) : (
          <button
            onClick={() => setIsEdit(true)}
            className="w-full bg-blue-600 text-white p-3 rounded-lg shadow hover:bg-blue-700 transition"
          >
            Edit Profile
          </button>
        )}
      </div>
    </div>
  );
};

export default Myprofile;
