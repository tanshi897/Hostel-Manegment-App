import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { db } from "../firebase/firestore";

import {
  collection,
  addDoc,
  getDocs,
} from "firebase/firestore";

export default function Laundry() {

  const [cloth, setCloth] = useState("");
  const [laundryList, setLaundryList] = useState([]);

  const fetchLaundry = async () => {

    const querySnapshot = await getDocs(
      collection(db, "laundry")
    );

    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setLaundryList(data);
  };

  useEffect(() => {
    fetchLaundry();
  }, []);

  const handleAddLaundry = async () => {

    if (cloth === "") {
      alert("Enter cloth name");
      return;
    }

    try {

      await addDoc(
        collection(db, "laundry"),
        {
          cloth,
          status: "Pending",
          createdAt: new Date(),
        }
      );

      alert("Laundry Added 😄");

      setCloth("");

      fetchLaundry();

    } catch (error) {

      alert(error.message);

    }

  };

  return (
    <div className="min-h-screen bg-gray-100 flex">

      <Sidebar />

      <div className="flex-1 p-8">

        <h1 className="text-3xl font-bold text-blue-600 mb-8">
          Laundry Management
        </h1>

        <div className="bg-white p-6 rounded-2xl shadow-md max-w-xl">

          <input
            type="text"
            placeholder="Enter Cloth Name"
            value={cloth}
            onChange={(e) => setCloth(e.target.value)}
            className="w-full border p-3 rounded-xl mb-4"
          />

          <button
            onClick={handleAddLaundry}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
          >
            Add Laundry
          </button>

        </div>

        <div className="mt-8">

          <h2 className="text-2xl font-bold mb-4">
            Laundry History
          </h2>

          {laundryList.length === 0 ? (
            <p>No laundry requests found.</p>
          ) : (
            laundryList.map((item) => (

              <div
                key={item.id}
                className="bg-white p-4 rounded-xl shadow mb-3"
              >
                <p>
                  <strong>Cloth:</strong> {item.cloth}
                </p>

                <p>
                  <strong>Status:</strong> {item.status}
                </p>

              </div>

            ))
          )}

        </div>

      </div>

    </div>
  );
}