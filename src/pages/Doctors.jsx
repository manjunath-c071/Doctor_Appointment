import React, { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctors = () => {
  const { speciality } = useParams();
  const { doctors } = useContext(AppContext);

  const [filterDoc, setFilterDoc] = useState([]);

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(
        doctors.filter(
          (doc) => doc.speciality.toLowerCase() === speciality.toLowerCase()
        )
      );
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    applyFilter();
  }, [speciality, doctors]);

  const specialities = [
    "General physician",
    "Gynecologist",
    "Dermatologist",
    "Pediatrician",
    "Neurologist",
    "Gastroenterologist",
  ];

  return (
    <div className="py-10">
      <p className="text-xl font-medium mb-6 text-center">
        Browse Trusted Specialists
      </p>

      <div className="flex gap-10">
        {/* LEFT SIDE FILTER MENU */}
        <div className="w-1/4 hidden sm:block border-r pr-4">
          <h3 className="font-semibold mb-3 text-gray-700">Specialities</h3>
          <div className="flex flex-col gap-3 text-gray-600">
            {specialities.map((item, index) => (
              <Link
                key={index}
                to={`/doctors/${item.toLowerCase()}`}
                className="hover:text-primary cursor-pointer"
              >
                {item}
              </Link>
            ))}

            {/* Show all */}
            <Link
              to="/doctors"
              className="mt-3 text-primary font-medium cursor-pointer"
            >
              Show All Doctors
            </Link>
          </div>
        </div>

        {/* RIGHT SIDE DOCTOR LIST */}
        <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {filterDoc.length > 0 ? (
            filterDoc.map((doc, index) => (
              <Link
                key={index}
                to={`/appointment/${doc._id}`}
                className="border rounded-lg p-3 shadow-sm hover:shadow-md transition"
              >
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-40 object-cover rounded-md mb-3"
                />
                <p className="font-medium">{doc.name}</p>
                <p className="text-sm text-gray-500">{doc.speciality}</p>
              </Link>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No doctors found for this speciality.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
