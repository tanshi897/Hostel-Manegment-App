import { BrowserRouter, Routes, Route } from "react-router-dom";
import app from "./firebase/config";

import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Rooms from "./pages/Rooms.jsx";
import Laundry from "./pages/Laundry.jsx";
import Complaints from "./pages/Complaints.jsx";
import Fees from "./pages/Fees.jsx";
import Profile from "./pages/Profile";

function App() {

  return (
    <BrowserRouter>

      <Routes>
        <Route path="/profile" element={<Profile />} />

        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/rooms" element={<Rooms />} />

        <Route path="/laundry" element={<Laundry />} />

        <Route path="/complaints" element={<Complaints />} />

        <Route path="/fees" element={<Fees />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
