import { useWithdrawRequest } from "@/lib/react-query/query_mutation";
import ClipLoader from "react-spinners/ClipLoader";
import { ScrollArea } from "../ui/scroll-area";
import { Trash2 } from "lucide-react";

const WithdrawalRequest = () => {
  const { data: withdrawalRequests, isLoading, error } = useWithdrawRequest();

  const handleCancel = (id: string) => {
    // Add your cancel logic here
    console.log(`Cancel request with id: ${id}`);
  };

  return (
    <>
      <div className="p-4 ">
        <h2 className="text-2xl font-bold mb-4 dark:text-white">
          Withdrawal Requests
        </h2>
        <div className="overflow-x-auto"></div>
          <ScrollArea className="h-screen">
            <table className="min-w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-700">
                  <th className="px-6 py-3 border-b dark:border-gray-600 text-left dark:text-gray-200">
                    Account Number
                  </th>
                  <th className="px-6 py-3 border-b dark:border-gray-600 text-left dark:text-gray-200">
                    Amount
                  </th>
                  <th className="px-6 py-3 border-b dark:border-gray-600 text-left dark:text-gray-200">
                    Status
                  </th>
                  <th className="px-6 py-3 border-b dark:border-gray-600 text-left dark:text-gray-200">
                    Created At
                  </th>
                  <th className="px-6 py-3 border-b dark:border-gray-600 text-left dark:text-gray-200">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="text-center py-4">
                      <ClipLoader />
                    </td>
                  </tr>
                ) : !error ? (
                  withdrawalRequests.map((request) => (
                    <tr
                      key={request.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <td className="px-6 py-4 border-b dark:border-gray-600 dark:text-gray-200">
                        {request.accountNumber}
                      </td>
                      <td className="px-6 py-4 border-b dark:border-gray-600 dark:text-gray-200">
                        {request.amount}
                      </td>
                      <td className="px-6 py-4 border-b dark:border-gray-600">
                        <span
                          className={`px-2 py-1 rounded-full text-sm ${
                            request.status === "pending"
                              ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                              : request.status === "completed"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                          }`}
                        >
                          {request.status.charAt(0).toUpperCase() +
                            request.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 border-b dark:border-gray-600 dark:text-gray-200">
                        {new Date(request.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4  border-b dark:border-gray-600 dark:text-gray-200">
                        <button
                          onClick={() => handleCancel(request.id)}
                          className="text-red-500 hover:text-red-700"
                          aria-label="Cancel Request"
                        >
                          <Trash2 />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="text-center py-4">
                      <p className="text-red-500">Error fetching data</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </ScrollArea>
        {/* </div> */}
      </div>
    </>
  );
};

export default WithdrawalRequest;
