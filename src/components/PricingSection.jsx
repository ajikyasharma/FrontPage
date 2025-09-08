import React from "react";
import PricingCard from "./PricingCard";
import ToggleBilling from "./ToggleBilling";

const plans = [
  {
    title: "Free",
    price: { annual: 0, monthly: 0 },
    users: "1,200 credits per user / year",
    button1: "Get started",
    features: ["2 Sequences", "Prospecting, Gmail & Salesforce Extension", "Basic Filters"],
  },
  {
    title: "Basic",
    price: { annual: 49, monthly: 59 },
    users: "30,000 credits per user / year",
    button1: "Buy now",
    button2: "Learn about add-on credit",
    features: [
      "2 Sequences",
      "Prospecting, Gmail & Salesforce Extension",
      "Advanced Filters",
      "CRM Integrations",
      "Schedule Meetings",
      "6 Intent Topics & Intent Filters",
      "Enrichment for data & CRM",
    ],
  },
  {
    title: "Professional",
    price: { annual: 79, monthly: 99 },
    users: "48,000 credits per user / year",
    button1: "Buy now",
    button2: "Learn about add-on credit",
    features: [
      "Unlimited Sequences",
      "Prospecting, Gmail & Salesforce Extension",
      "Advanced Filters",
      "CRM Integrations",
      "Unlimited Round Robin Meetings",
      "6 Intent Topics & Intent Filters",
      "Enrichment for data & CRM",
      "US Dialer",
      "5 Mailboxes per user",
      "Automated Workflows",
      "AI Research Intelligence",
      "Call Recordings & AI Insights (4,000 mins)",
      "Pre-built Advanced Reports & Dashboards",
    ],
    popular: true,
  },
  {
    title: "Organization",
    price: { annual: 119, monthly: 149 },
    users: "72,000 credits per user / year",
    button1: "Buy now",
    button2: "Talk to Sales",
    features: [
      "Unlimited Sequences",
      "Prospecting, Gmail & Salesforce Extension",
      "Advanced Filters",
      "CRM Integrations",
      "Unlimited Round Robin Meetings",
      "12 Intent Topics & Intent Filters",
      "Enrichment for data & CRM",
      "US Dialer & International Dialer",
      "15 Mailboxes per user",
      "Automated Workflows",
      "AI Research Intelligence",
      "Call Recordings & AI Insights (8,000 mins)",
      "Pre-built Advanced Reports & Dashboards",
      "Customizable Reports & Dashboards",
      "Advanced Security Configurations",
      "Single Sign-on (SSO)",
    ],
  },
];

function PricingSection({ billingCycle, setBillingCycle }) {
  return (
    <section>
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-8 gap-4">
        <h2 className="text-3xl font-bold leading-snug lg:w-3/4">
          Everything you need to grow <br />  your business
        </h2>
        
        <div className="flex flex-col items-start gap-3 lg:w-2/4">
          <p className="text-gray-600 text-sm sm:text-base">
            Build pipeline, close more deals, and enrich data with industry-leading B2B data and AI-powered tools.
          </p>
          <ToggleBilling billingCycle={billingCycle} setBillingCycle={setBillingCycle} />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-8">
        {plans.map((plan, index) => (
          <PricingCard key={index} plan={plan} billingCycle={billingCycle} />
        ))}
      </div>

      <div className="my-4"> 
        <p className="text-center text-sm text-gray-600 ">Prices exclude any applicable taxes.</p>
      </div>
    </section>
  );
}

export default PricingSection;
