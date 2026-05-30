import Sidebar from "../components/Sidebar";

export default function Profile() {

  return (
    <div className="min-h-screen bg-gray-100 flex">

      <Sidebar />

      <div className="flex-1 p-8">

        <h1 className="text-3xl font-bold text-blue-600 mb-8">
          Student Profile
        </h1>

        <div className="bg-white p-8 rounded-2xl shadow-md max-w-xl">

          <div className="space-y-4">

            <p>
              <strong>Name:</strong> Sneha Kumari
            </p>

            <p>
              <strong>Email:</strong> student@gmail.com
            </p>

            <p>
              <strong>Branch:</strong> CSE
            </p>

            <p>
              <strong>Semester:</strong> 8th
            </p>

            <p>
              <strong>Room No:</strong> 203
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}