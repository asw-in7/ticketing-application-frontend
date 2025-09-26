// import React, { useState } from "react";
// import axios from "axios";
// import { axiosInstance } from "../axios";


// const RecordForm = () => {
//   const [formData, setFormData] = useState({
//     sno: "",
//     description: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//   e.preventDefault();
//   try {
//     const res = await axiosInstance.post("/records/create", formData);
//     console.log("Saved Record:", res.data); // <-- check this in browser console
//   } catch (error) {
//     console.error("Error saving record:", error);
//   }
// };

//   return (
//     <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow">
//       <h2 className="text-2xl font-bold mb-6 text-center">📂 Add Record</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block mb-1 font-medium">S.No</label>
//           <input
//             type="text"
//             name="sno"
//             value={formData.sno}
//             onChange={handleChange}
//             className="w-full border px-3 py-2 rounded-lg focus:ring focus:ring-blue-300"
//             placeholder="Enter serial number"
//             required
//           />
//         </div>

//         <div>
//           <label className="block mb-1 font-medium">Issue Description</label>
//           <textarea
//             name="description"
//             value={formData.description}
//             onChange={handleChange}
//             className="w-full border px-3 py-2 rounded-lg focus:ring focus:ring-blue-300"
//             rows="4"
//             placeholder="Describe the issue"
//             required
//           ></textarea>
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
//         >
//           Save Record
//         </button>
//       </form>
//     </div>
//   );
// };

// export default RecordForm;
