import { Search, Filter, MessageCircle,School,Globe,TrendingUp } from "lucide-react";
import { Card, CardBody } from "@heroui/react";

export default function HowItWorks() {
  const stepsforStudents = [
    {
      icon: Search,
      title: "Search",
      description:
        "Browse through hundreds of classes from schools across Myanmar. Easily discover your next learning opportunity.",
    },
    {
      icon: Filter,
      title: "Compare",
      description:
        "Filter by subject, level, budget, and learning mode to find the perfect match that fits your criteria.",
    },
    {
      icon: MessageCircle,
      title: "Connect",
      description:
        "Contact schools directly, ask questions, and enroll in the classes that seamlessly fit your educational goals.",
    }
  ];
    const stepsforSchools = [
    {
    icon: School,
    title: "List Your School",
    description: "Showcase your programs and teaching methods to a targeted audience of motivated students."
  },
  {
    icon: Globe,
    title: "Reach Students",
    description: "Get discovered by thousands of language learners actively searching for courses in your region."
  },
  {
    icon: TrendingUp,
    title: "Grow Enrollment",
    description: "Connect directly with students who fit your program criteria and maximize your class capacity."
  }
  ]

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center py-20 px-6 overflow-hidden bg-white m-5 rounded-2xl">
      {/* Decorative blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl opacity-30 animate-blob" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl opacity-30 animate-blob animation-delay-2000" />
      </div>

      {/* Main content */}
      <div className="container mx-auto max-w-6xl relative z-10 flex flex-col items-center text-center">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Find Your Class in{" "}<br></br>
            <span className="text-indigo-600">3 Simple Steps</span>
          </h2>
          <p className="text-gray-500 max-w-3xl mx-auto leading-normal">
            Your ideal learning journey is just a few clicks away. Here’s how
            ClassBridge connects you to top schools.
          </p>
          <div className="mt-6 w-32 h-1 bg-indigo-500 mx-auto rounded-full"></div>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-10 w-full">
          {stepsforStudents.map((step, index) => (
            <Card
              key={index}
              className="relative overflow-hidden rounded-3xl bg-white border border-gray-200 hover:bg-gray-50 hover:border-blue-600
              py-6 px-6 transition-all transform hover:scale-105 shadow-sm duration-300 ease-out hover:shadow-[0_15px_30px_rgba(8,_112,_184,_0.9)] "
            >
              <CardBody className="relative z-10 text-center flex flex-col items-center">
                {/* Step number */}
                <div className="w-14 h-14 bg-white border-4 border-white text-indigo-600 font-extrabold text-2xl flex items-center justify-center rounded-full shadow-md mb-4">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-5">
                  <step.icon className="w-8 h-8 text-indigo-600" />
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-500 leading-relaxed text-base">
                  {step.description}
                </p>
              </CardBody>
            </Card>
          ))}
        </div>
          <div className="mb-10">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Expand Your Enrollment in<br></br>
            <span className="text-indigo-600"> 3 Simple Steps</span>
          </h2>
          <p className="text-gray-500 max-w-3xl mx-auto leading-normal">
            Connect with thousands of motivated learners and simplify your admissions process. 
            Here's how ClassBridge powers your institutional growth.
          </p>
          <div className="mt-6 w-32 h-1 bg-indigo-500 mx-auto rounded-full"></div>
        </div>

       {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-10 w-ful">
          {stepsforSchools.map((step, index) => (
            <Card
              key={index}
              className="relative overflow-hidden rounded-3xl bg-white border border-gray-200 hover:bg-gray-50 hover:border-blue-600
              py-6 px-6 transition-all transform hover:scale-105 shadow-sm duration-300 ease-out hover:shadow-[0_15px_30px_rgba(8,_112,_184,_0.9)] "
            >
              <CardBody className="relative z-10 text-center flex flex-col items-center">
                {/* Step number */}
                <div className="w-14 h-14 bg-white border-4 border-white text-indigo-600 font-extrabold text-2xl flex items-center justify-center rounded-full shadow-md mb-4">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-5">
                  <step.icon className="w-8 h-8 text-indigo-600" />
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-500 leading-relaxed text-base">
                  {step.description}
                </p>
              </CardBody>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-col md:flex-row gap-6">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-3xl shadow-lg p-10 w-full max-w-3xl">
            <h3 className="text-2xl font-bold mb-3">Ready to Begin?</h3>
            <p className="text-blue-100 mb-6">
              Start your journey today — find the right course and build your
              future with ClassBridge.
            </p>
            <button className="cursor-pointer bg-white border border-gray-300 text-gray-700 
      hover:bg-gray-50 hover:border-gray-600 font-semibold py-3 px-8 rounded-lg 
      transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-200 shadow-sm hover:shadow-md">
              Browse Courses
            </button>
          </div>
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-3xl shadow-lg p-10 w-full max-w-3xl">
            <h3 className="text-2xl font-bold mb-3">Ready to Begin?</h3>
            <p className="text-emerald-100 mb-6">
              Join our platform and connect your classes with students across Myanmar today.
            </p>
            <button className="cursor-pointer bg-white border border-gray-300 text-gray-700 
             hover:bg-gray-50 hover:border-gray-600 font-semibold py-3 px-8 rounded-lg 
              transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-200 shadow-sm hover:shadow-md"> 
              List Your School &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
