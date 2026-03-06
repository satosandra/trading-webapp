"use client";
import LoadingComponent from "@/components/loader";
import { useGetTransactionDetails } from "@/hooks/api/transactions";
import { useParams } from "next/navigation";

export default function Page() {
  const params = useParams();
  const reference = params.reference as string;

  const { data, isPending } = useGetTransactionDetails(reference);
  const tx = data?.data;

  if (isPending) return <LoadingComponent />;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">Transaction Details</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              tx?.status === "success" ? "bg-green-100 text-green-800" :
              tx?.status === "pending" || tx?.status === "processing" ? "bg-yellow-100 text-yellow-800" :
              "bg-red-100 text-red-800"
            }`}>
              {tx?.status?.toUpperCase()}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Reference</p>
              <p className="text-base font-medium text-gray-900">{tx?.reference}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Type</p>
              <p className="text-base font-medium text-gray-900 capitalize">{tx?.type}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Amount</p>
              <p className={`text-base font-medium ${tx?.direction === "CREDIT" ? "text-green-600" : "text-red-600"}`}>
                {tx?.direction === "CREDIT" ? "+" : "-"}₦{tx?.amount?.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Direction</p>
              <p className="text-base font-medium text-gray-900">{tx?.direction}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Purpose</p>
              <p className="text-base font-medium text-gray-900">{tx?.purpose}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Provider</p>
              <p className="text-base font-medium text-gray-900 capitalize">{tx?.provider}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Description</p>
              <p className="text-base font-medium text-gray-900">{tx?.description}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Balance Before</p>
              <p className="text-base font-medium text-gray-900">₦{tx?.balanceBefore?.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Balance After</p>
              <p className="text-base font-medium text-gray-900">₦{tx?.balanceAfter?.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Date</p>
              <p className="text-base font-medium text-gray-900">
                {tx?.createdAt ? new Date(tx.createdAt).toLocaleString() : "N/A"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}