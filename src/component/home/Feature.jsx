import React from "react";
import {
  FaTruck,
  FaShieldAlt,
  FaHeadset,
  FaUndo,
} from "react-icons/fa";

function Feature() {
  const features = [
    {
      id: 1,
      icon: <FaTruck />,
      title: "Free Shipping",
      description: "Free shipping on orders over $50",
    },
    {
      id: 2,
      icon: <FaShieldAlt />,
      title: "Secure Payment",
      description: "100% secure and protected payment",
    },
    {
      id: 3,
      icon: <FaHeadset />,
      title: "24/7 Support",
      description: "Our support team is always here for you",
    },
    {
      id: 4,
      icon: <FaUndo />,
      title: "Easy Returns",
      description: "Easy and hassle-free product returns",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 ">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {features.map((feature) => (
          <div
            key={feature.id}
            className="flex items-center gap-4 p-6 rounded-2xl
                       bg-white shadow-sm border-0 shadow-amber-500
                       hover:shadow-lg transition-all duration-300"
          >
            {/* Icon */}
            <div
              className="flex-shrink-0 w-14 h-14 flex items-center
                         justify-center rounded-full shadow-sm shadow-orange-400
                         bg-orange-600 text-white text-xl"
            >
              {feature.icon}
            </div>

            {/* Text */}
            <div>
              <h3 className="font-bold text-lg text-gray-900">
                {feature.title}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                {feature.description}
              </p>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Feature;