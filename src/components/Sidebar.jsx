import { Link } from "react-router-dom";


export default function Sidebar() {

  return (
    <div className="w-[250px] bg-blue-600 text-white p-5 min-h-screen">

      <h1 className="text-2xl font-bold mb-10">
        Hostel Panel
      </h1>

      <ul className="space-y-5 text-lg">
        <li>
  <Link to="/profile">
    Profile
  </Link>
</li>

        <li>
          <Link to="/dashboard">
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/rooms">
            Rooms
          </Link>
        </li>

        <li>
          <Link to="/laundry">
            Laundry
          </Link>
        </li>

        <li>
          <Link to="/complaints">
            Complaints
          </Link>
        </li>

        <li>
          <Link to="/fees">
            Fees
          </Link>
        </li>

      </ul>

    </div>
  );
}