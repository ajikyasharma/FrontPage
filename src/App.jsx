import React, { useState } from "react";
import PricingSection from "./components/PricingSection";
import Testimonials from "./components/Testimonials";
import PlanComparison from "./components/PlanComparison";

function App() {
  const [billingCycle, setBillingCycle] = useState("annual");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <PricingSection billingCycle={billingCycle} setBillingCycle={setBillingCycle} />
        <Testimonials />
        <PlanComparison />
      </div>
    </div>
  );
}

export default App;
