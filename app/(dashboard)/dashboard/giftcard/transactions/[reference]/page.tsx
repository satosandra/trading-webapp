"use client";
import LoadingComponent from "@/components/loader";
import { useGiftcardTransactionDetails } from "@/hooks/api/transactions";
import { useParams } from "next/navigation";


export default function Page() {
  const params = useParams();
  const reference = params.reference as string;

  const { data, isPending } = useGiftcardTransactionDetails(reference);

  if (isPending) return <LoadingComponent />

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
     {/* Header Section */}
     <div className="max-w-4xl mx-auto">
       <div className="p-6">
         {/* Status Badge */}
         <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">Transaction Details</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                data?.data?.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                data?.data?.status === 'approved' ? 'bg-green-100 text-green-800' :
                'bg-red-100 text-red-800' 
            }`}>
             {data?.data?.status?.toUpperCase()}
            </span>
         </div>

         {/* Info Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Reference */}
          <div>
             <p className="text-sm text-gray-500 mb-1">Reference</p>
             <p>{data?.data?.reference}</p>
          </div>

          {/* Amount */}
          <div>
              <p className="text-sm text-gray-500 mb-1">Payable Amount</p>
               <p className="text-base font-medium text-gray-900">₦{data?.data?.payableAmount?.toLocaleString()}</p>
          </div>

           <div>
              <p className="text-sm text-gray-500 mb-1">Quantity</p>
               <p className="text-base font-medium text-gray-900">{data?.data?.quantity}</p>
          </div>

           <div>
              <p className="text-sm text-gray-500 mb-1">Service Charge</p>
               <p className="text-base font-medium text-gray-900">{data?.data?.serviceCharge}</p>
          </div>

           <div>
              <p className="text-sm text-gray-500 mb-1">Rate</p>
               <p className="text-base font-medium text-gray-900">{data?.data?.rate}</p>
          </div>

            <div>
              <p className="text-sm text-gray-500 mb-1">Balance Before</p>
               <p className="text-base font-medium text-gray-900">{data?.data?.balanceBefore}</p>
          </div>

           <div>
              <p className="text-sm text-gray-500 mb-1">Balance After</p>
               <p className="text-base font-medium text-gray-900">{data?.data?.balanceAfter}</p>
          </div>

           <div>
              <p className="text-sm text-gray-500 mb-1">Card Name</p>
               <p className="text-base font-medium text-gray-900">{data?.data?.meta?.giftCardName}</p>
          </div>

             <div>
              <p className="text-sm text-gray-500 mb-1">Currency</p>
               <p className="text-base font-medium text-gray-900">{data?.data?.meta?.giftCardCurrency}</p>
          </div>

          <div>
             <p className="text-sm text-gray-500 mb-1">Card Type</p>
             <p className="text-base capitalize text-gray-900">{data?.data?.cardType}</p>
          </div>

          {/* Add more fields following this patterns */}
         </div>

         {/* Card Image Section */}
         {data?.data?.cards?.[0] && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-3">Gift Card Image</p>
            <img 
              src={data.data.cards[0]} 
              alt="Gift card"
              className="rounded-lg border border-gray-200 max-w-md"
            />
          </div>
        )}
       </div>
     </div>
    </div>
  );
}