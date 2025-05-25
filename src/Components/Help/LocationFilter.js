// import React, { useState, useEffect } from "react";

// const LocationFilter = () => {
//   const [location, setLocation] = useState(null);
//   const [pincode, setPincode] = useState("");
//   const [filteredJobs, setFilteredJobs] = useState([]);

//   useEffect(() => {
//     if (pincode) {
//       // Preserve existing query parameters
//       const params = new URLSearchParams(window.location.search);
//       params.set("pincode", pincode);
//       window.history.replaceState(null, "", `?${params.toString()}`);
//     }
//   }, [pincode]); // Runs whenever pincode changes

//   const handleLocationToggle = (event) => {
//     if (event.target.checked) {
//       if (navigator.geolocation) {
//         navigator.geolocation.getCurrentPosition(async (position) => {
//           const { latitude, longitude } = position.coords;
//           setLocation({ latitude, longitude });

//           try {
//             const response = await fetch(
//               `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
//             );
//             const data = await response.json();
//             if (data.address && data.address.postcode) {
//               setPincode(data.address.postcode); // Updates query params automatically
//             }
//           } catch (error) {
//             console.error("Error fetching pincode:", error);
//           }
//         });
//       } else {
//         alert("Geolocation is not supported by this browser.");
//       }
//     } else {
//       setLocation(null);
//       setPincode("");

//       // Remove only the pincode parameter, keep others
//       const params = new URLSearchParams(window.location.search);
//       params.delete("pincode");
//       window.history.replaceState(null, "", `?${params.toString()}`);
//     }
//   };

//   return (
//     <div className="p-4 bg-white rounded-lg shadow-md mb-2 border">
//       <label className="flex items-center space-x-2 cursor-pointer">
//         <input type="checkbox" onChange={handleLocationToggle} className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring focus:ring-blue-200" />
//         <span className="text-gray-800 font-medium">Use My Location</span>
//       </label>
//       {location && (
//         <p className="mt-2 text-sm text-gray-600 bg-gray-100 p-2 rounded-md">
//           Pincode: <span className="font-semibold text-gray-700">{pincode}</span>
//         </p>
//       )}
//     </div>

//   );
// };

// export default LocationFilter;










import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const LocationFilter = ({ onPincodeChange }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [location, setLocation] = useState(null);
  const [pincode, setPincode] = useState(searchParams.get("pincode") || "");

  useEffect(() => {
    if (pincode) {
      searchParams.set("pincode", pincode);
      setSearchParams(searchParams, { replace: true });
      onPincodeChange(pincode); // 🔥 Notify parent that pincode changed
    }
  }, [pincode]);

  const handleLocationToggle = async (event) => {
    if (event.target.checked) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ latitude, longitude });

          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
            );
            const data = await response.json();
            if (data.address && data.address.postcode) {
              setPincode(data.address.postcode); // 🔥 This now updates parent
            }
          } catch (error) {
            console.error("Error fetching pincode:", error);
          }
        });
      } else {
        alert("Geolocation is not supported by this browser.");
      }
    } else {
      setLocation(null);
      setPincode("");

      searchParams.delete("pincode");
      setSearchParams(searchParams, { replace: true });
      onPincodeChange(""); // 🔥 Notify parent to remove filter
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md mb-2 border">
      <label className="flex items-center space-x-2 cursor-pointer">
        <input type="checkbox" onChange={handleLocationToggle} className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring focus:ring-blue-200" />
        <span className="text-gray-800 font-medium">Use My Location</span>
      </label>
      {location && (
        <p className="mt-2 text-sm text-gray-600 bg-gray-100 p-2 rounded-md">
          Pincode: <span className="font-semibold text-gray-700">{pincode}</span>
        </p>
      )}
    </div>
  );
};

export default LocationFilter;
