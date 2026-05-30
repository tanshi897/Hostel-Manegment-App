import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { db } from "../firebase/firestore";

import {
  collection,
  addDoc,
  getDocs,
} from "firebase/firestore";

export default function Complaints() {

  const [complaint, setComplaint] = useState("");
  const [complaints, setComplaints] = useState([]);

  const fetchComplaints = async () => {

    const querySnapshot = await getDocs(
      collection(db, "complaints")
    );

    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setComplaints(data);
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleSubmit = async () => {

    if (complaint === "") {
      alert("Please enter complaint");
      return;
    }

    try {

      await addDoc(
        collection(db, "complaints"),
        {
          text: complaint,
          status: "Pending",
          createdAt: new Date(),
        }
      );

      alert("Complaint Submitted 😄");

      setComplaint("");

      fetchComplaints();

    } catch (error) {

      alert(error.message);

    }

  };

  return (
    <div className="min-h-screen bg-gray-100 flex">

      <Sidebar />

      <div className="flex-1 p-8">

        <h1 className="text-3xl font-bold mb-8 text-blue-600">
          Complaint Section
        </h1>

        <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-xl">

          <textarea
            placeholder="Write your complaint..."
            value={complaint}
            onChange={(e) => setComplaint(e.target.value)}
            className="w-full border p-4 rounded-xl h-32 outline-none"
          />

          <button
            onClick={handleSubmit}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
          >
            Submit Complaint
          </button>

        </div>

        <div className="mt-8">

          <h2 className="text-2xl font-bold mb-4">
            Complaint History
          </h2>

          {complaints.map((item) => (

            <div
              key={item.id}
              className="bg-white p-4 rounded-xl shadow mb-3"
            >
              <p>{item.text}</p>

              <span className="text-yellow-600 font-semibold">
                {item.status}
              </span>
            </div>

          ))}

        </div>

      </div>

    </div>
  );
}