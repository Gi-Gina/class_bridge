import { Search, Filter, MessageCircle } from "lucide-react";
import { Card, CardBody } from "@heroui/react";

export default function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: "Search",
      description: "Browse through hundreds of classes from schools across Myanmar. Easily discover your next learning opportunity."
    },
    {
      icon: Filter,
      title: "Compare",
      description: "Filter by subject, level, budget, and learning mode to find the perfect match that fits your criteria."
    },
    {
      icon: MessageCircle,
      title: "Connect",
      description: "Contact schools directly, ask questions, and enroll in the classes that seamlessly fit your educational goals."
    }
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background with subtle wave/blob effect for a dynamic feel */}
      <div className="absolute inset-0 bg-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100/50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
      </div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight drop-shadow-sm">
            Find Your Class in <span className="text-indigo-600">3 Simple Steps</span>
          </h2>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-normal">
            Your ideal learning journey is just a few clicks away. Here is how ClassBridge connects you to top schools.
          </p>
          <div className="mt-6 w-32 h-1 bg-indigo-500 mx-auto rounded-full"></div>
        </div>

        {/* Steps Container */}
        <div className="relative">
          {/* Connector Line (Desktop Only) */}
          <div className="hidden md:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4/5 h-px bg-gray-300 pointer-events-none">
            {/* Dots along the connector line */}
            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-indigo-500 rounded-full" />
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-indigo-500 rounded-full" />
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-indigo-500 rounded-full" />
          </div>
            <div className="grid md:grid-cols-3 gap-10">
            {steps.map((step, index) => (
              <Card
                key={index}
                className="relative overflow-hidden rounded-3xl bg-white border border-gray-200
                shadow-xl
                hover:shadow-[0_30px_80px_rgba(37,99,235,0.4)] 
                transition-all duration-500 ease-out hover:-translate-y-3"
              >
                {/* Subtle, focused glow overlay on the card */}
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 via-transparent to-blue-500/5 
                blur-xl opacity-70 pointer-events-none" />

                <CardBody className="relative z-10 pt-16 pb-12 text-center">
                  {/* Step number and Icon Block */}
                  <div className="absolute -mt-12 left-1/2 -translate-x-1/2">
                    <div className="w-14 h-14 bg-white border-4 border-white
                        text-indigo-600 font-extrabold text-2xl
                        flex items-center justify-center rounded-full shadow-lg shadow-indigo-200/50">
                      {index + 1}
                    </div>
                  </div>

                  {/* Icon with refined styling */}
                  <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6 mt-6 ">
                    <step.icon className="w-8 h-8 text-indigo-600" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">{step.title}</h3>

                  {/* Description */}
                  <p className="text-gray-500 leading-relaxed text-base px-4">{step.description}</p>
                </CardBody>
              </Card>
            ))}
          </div>
          
        </div>
        
        {/* Bottom Call to Action (CTA) */}
       <div className="mt-24 bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-3xl shadow-lg p-10 text-center">
          <h3 className="text-2xl font-bold mb-3">Ready to Begin?</h3>
          <p className="text-blue-100 mb-6">
            Start your journey today — find the right course and build your future with ClassBridge.
          </p>
          <button className="cursor-pointer bg-white text-blue-700 font-semibold py-3 px-8 rounded-lg 
          shadow-lg hover:shadow-blue-400/40 hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300">
            Browse Courses
          </button>
        </div>

      </div>
    </section>
  );
}

// NOTE: For the 'animate-blob' and 'animation-delay-2000' classes to work, you will need to configure custom utilities or keyframes in your Tailwind CSS config file.
// Example for tailwind.config.js:
/*
module.exports = {
  theme: {
    extend: {
      animation: {
        blob: "blob 7s infinite",
      },
      keyframes: {
        blob: {
          "0%, 100%": {
            transform: "translate(0px, 0px) scale(1)",
          },
          "33%": {
            transform: "translate(30px, -50px) scale(1.1)",
          },
          "66%": {
            transform: "translate(-20px, 20px) scale(0.9)",
          },
        },
      },
    },
  },
};
*/