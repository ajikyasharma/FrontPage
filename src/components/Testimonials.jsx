import React from "react";
import { StarIcon } from "@heroicons/react/20/solid";
import  Badge from '../images/Badge.png'

function TestimonialSection() {
  return (
    <section className="bg-gray-100 py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="md:w-2/3 text-center md:text-left">
          <h2 className="text-2xl font-bold mb-2">
            The most Loved sales <br /> platform on the planet
          </h2>
          <div className="flex justify-center md:justify-start items-center space-x-1 mb-2">
            {[...Array(5)].map((_, idx) => (
              <StarIcon key={idx} className="h-3 w-3 text-purple-600" />
            ))}
          </div>
          <p className="text-gray-700 text-sm">4.7/5 base on 9,015 reviews | GDPR Compliant</p>
        </div>

        <div className="md:w-1/3 flex justify-center md:justify-end items-center ">
          <img src={Badge} alt="Badge 1" className="h-25" />
          <img src={Badge} alt="Badge 2" className="h-25" />
          <img src={Badge} alt="Badge 3" className="h-25" />
          <img src={Badge} alt="Badge 4" className="h-25" />
          <img src={Badge} alt="Badge 5" className="h-25" />
        </div>
      </div>
    </section>
  );
}

export default TestimonialSection;
