import React from "react";

const features = [
  { name: "Email", free: "1", basic: "1", professional: "5", organization: "15" },
  { name: "Daily Email Sending Limit", free: "250", basic: "250", professional: "Unlimited", organization: "Unlimited" },
  { name: "Email Integration", free: "Gmail & Microsoft", basic: "All Email Providers", professional: "All Email Providers", organization: "All Email Providers" },
  { name: "Track Website Visitors", free: "10 New Visitors Daily", basic: "10 New Visitors Daily", professional: "250 New Visitors Daily", organization: "500 New Visitors Daily" },
  { name: "AI Email Composer", free: "5,000 / Month", basic: "250,000 / Month", professional: "800,000 / Month", organization: "1,000,000 / Month" },
  { name: "Chrome Extension", free: "✓", basic: "✓", professional: "✓", organization: "✓" },
  { name: "Meetings", free: "✓", basic: "✓", professional: "✓", organization: "✓" },
  { name: "Conversations", free: "✓", basic: "✓", professional: "✓", organization: "✓" },
  { name: "Deals", free: "✓", basic: "✓", professional: "✓", organization: "✓" },
  { name: "Sequences", free: "2", basic: "2", professional: "✓", organization: "✓" },
  { name: "Advanced Sequences", free: "-", basic: "-", professional: "✓", organization: "✓" },
  { name: "Automated Workflows", free: "2", basic: "2", professional: "500", organization: "500" },
  { name: "US Dialer", free: "-", basic: "-", professional: "✓", organization: "✓" },
];




function PlanComparison() {
  return (
    <section className="mt-12 overflow-x-auto bg-white rounded-lg shadow p-4">
      <h3 className="text-xl font-semibold mb-4 lg:mb-8 ">Compare plans</h3>
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 text-left">Execution</th>
            <th className="p-2 text-center">Free</th>
            <th className="p-2 text-center">Basic</th>
            <th className="p-2 text-center">Professional</th>
            <th className="p-2 text-center">Organization</th>
          </tr>
        </thead>
        <tbody>
          {features.map((feature, index) => (
            <tr
              key={index}
              className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
            >
              <td className="p-2">{feature.name}</td>
              <td className="p-2 text-center">{feature.free}</td>
              <td className="p-2 text-center">{feature.basic}</td>
              <td className="p-2 text-center">{feature.professional}</td>
              <td className="p-2 text-center">{feature.organization}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default PlanComparison;
