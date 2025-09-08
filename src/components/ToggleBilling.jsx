import React from "react";

function ToggleBilling({ billingCycle, setBillingCycle }) {
  return (
    <div className="relative inline-flex items-center bg-gray-200 rounded-full p-1 text-sm font-medium text-gray-700">
      <button
        onClick={() => setBillingCycle("annual")}
        className={`px-4 py-1 rounded-full transition ${
          billingCycle === "annual" ? "bg-black text-white" : "bg-gray-200 text-gray-700"
        }`}
      >
        Annual billing
      </button>
      <button
        onClick={() => setBillingCycle("monthly")}
        className={`px-4 py-1 rounded-full transition ${
          billingCycle === "monthly" ? "bg-black text-white" : "bg-gray-200 text-gray-700"
        }`}
      >
        Monthly billing
      </button>



      <div className="absolute left-10 top-6 transform -translate-x-1/4 bg-yellow-400 text-black text-xs font-bold px-2 py-0.5 rounded-full shadow-sm">
        Save 20%
      </div>
    </div>
  );
}

export default ToggleBilling;
