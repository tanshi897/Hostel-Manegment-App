import Sidebar from "../components/Sidebar";

export default function Fees() {

  return (
    <div className="min-h-screen bg-gray-100 flex">

      <Sidebar />

      <div className="flex-1 p-8">

        <h1 className="text-3xl font-bold text-blue-600 mb-8">
          Fee Dashboard
        </h1>

        {/* Cards */}

        <div className="grid grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-2xl shadow-md">

            <h2 className="text-xl font-semibold mb-3">
              Total Fee
            </h2>

            <p className="text-4xl font-bold text-blue-600">
              ₹50,000
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">

            <h2 className="text-xl font-semibold mb-3">
              Paid
            </h2>

            <p className="text-4xl font-bold text-green-600">
              ₹48,000
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">

            <h2 className="text-xl font-semibold mb-3">
              Pending
            </h2>

            <p className="text-4xl font-bold text-red-500">
              ₹2,000
            </p>

          </div>

        </div>

        {/* Payment History */}

        <div className="bg-white mt-10 rounded-2xl shadow-md p-6">

          <h2 className="text-2xl font-bold mb-5">
            Payment History
          </h2>

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="text-left p-3">
                  Date
                </th>

                <th className="text-left p-3">
                  Amount
                </th>

                <th className="text-left p-3">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              <tr className="border-b">

                <td className="p-3">
                  2 May 2026
                </td>

                <td className="p-3">
                  ₹20,000
                </td>

                <td className="p-3 text-green-600 font-semibold">
                  Paid
                </td>

              </tr>

              <tr className="border-b">

                <td className="p-3">
                  15 Jan 2026
                </td>

                <td className="p-3">
                  ₹28,000
                </td>

                <td className="p-3 text-green-600 font-semibold">
                  Paid
                </td>

              </tr>

              <tr>

                <td className="p-3">
                  Pending
                </td>

                <td className="p-3">
                  ₹2,000
                </td>

                <td className="p-3 text-red-500 font-semibold">
                  Due
                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}