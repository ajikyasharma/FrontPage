import React from "react";
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/24/solid";

function PricingCard({ plan, billingCycle }) {
    return (
        <div className={`border relative rounded-lg shadow-sm p-6 flex flex-col ${plan.popular ? "border-black bg-white" : "border-gray-200 bg-white"}`}>
      {plan.popular && (
        <div className="absolute top-0 right-0 text-center bg-black text-white text-xs font-bold px-2 py-0.5 rounded w-full">
          Most Popular
        </div>
      )}
            <h3 className="text-xl font-semibold mb-4 text-center">{plan.title}</h3>
            <div className="text-3xl font-bold mb-2 text-center">${plan.price[billingCycle]}</div>
            <div className="text-sm text-gray-500 mb-4 text-center">{plan.users}</div>
            <button className={`w-full py-2 mb-4 rounded ${plan.popular ? "bg-black text-white hover:bg-gray-800" : "bg-yellow-400 text-black hover:bg-yellow-300"}`}>
                {plan.button1}
            </button>
            {
                plan.button2 && (<button className={`w-full py-2 mb-4 rounded bg-white text-black border-1 hover:bg-gray-800"`}>
                    {plan.button2}
                </button>)
            }
            
            <ul className="space-y-2 text-sm text-gray-600 flex-1">
                {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                        <CheckIcon className="w-5 h-5 text-black mt-0.5" />
                        {feature}
                    </li>
                ))}
            </ul>
            
        <div className="flex justify-center items-center text-sm text-gray-600 cursor-pointer hover:text-black mt-4">
          <span>Show plan comparison</span>
          <ChevronDownIcon className="h-4 w-4 ml-1" />
        </div>
        </div>
    );
}

export default PricingCard;





