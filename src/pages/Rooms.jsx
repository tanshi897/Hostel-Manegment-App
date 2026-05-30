import Sidebar from "../components/Sidebar";

export default function Rooms() {

  const rooms = [
    {
      roomNo: 203,
      capacity: 2,
      status: "Allocated"
    },
    {
      roomNo: 204,
      capacity: 2,
      status: "Available"
    },
    {
      roomNo: 205,
      capacity: 3,
      status: "Available"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">

      <Sidebar />

      <div className="flex-1 p-8">

        <h1 className="text-3xl font-bold text-blue-600 mb-8">
          Room Allocation
        </h1>

        <div className="bg-white rounded-2xl shadow-md p-6">

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="text-left p-3">
                  Room No
                </th>

                <th className="text-left p-3">
                  Capacity
                </th>

                <th className="text-left p-3">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {rooms.map((room, index) => (

                <tr
                  key={index}
                  className="border-b"
                >

                  <td className="p-3">
                    {room.roomNo}
                  </td>

                  <td className="p-3">
                    {room.capacity}
                  </td>

                  <td className="p-3">

                    <span
                      className={
                        room.status === "Allocated"
                          ? "text-red-500 font-semibold"
                          : "text-green-600 font-semibold"
                      }
                    >
                      {room.status}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}