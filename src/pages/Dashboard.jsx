import { signOut } from "firebase/auth";
import { auth } from "../firebase/auth";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

import {
  FaBed,
  FaMoneyBill,
  FaExclamationCircle,
  FaTshirt,
} from "react-icons/fa";

export default function Dashboard() {
  const navigate = useNavigate();

const handleLogout = async () => {
  try {
    await signOut(auth);

    alert("Logout Successful 😄");

    navigate("/");
  } catch (error) {
    alert(error.message);
  }
};

  return (
    
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}

     <Sidebar />

      {/* Main Content */}

      <div className="flex-1 p-8">

        <div className="flex justify-between items-center mb-8">

  <h1 className="text-3xl font-bold">
    Welcome Student 👋
  </h1>

  <button
    onClick={handleLogout}
    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl"
  >
    Logout
  </button>

</div>

        <div className="grid grid-cols-2 gap-6">

          <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
            <FaBed className="text-3xl text-blue-600" />

            <div>
              <h2 className="text-xl font-semibold">
                Room No
              </h2>

              <p>203</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
            <FaMoneyBill className="text-3xl text-green-600" />

            <div>
              <h2 className="text-xl font-semibold">
                Pending Fee
              </h2>

              <p>₹2000</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
            <FaTshirt className="text-3xl text-pink-600" />

            <div>
              <h2 className="text-xl font-semibold">
                Laundry
              </h2>

              <p>3 Pending</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
            <FaExclamationCircle className="text-3xl text-red-600" />

            <div>
              <h2 className="text-xl font-semibold">
                Complaints
              </h2>

              <p>1 Active</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}