import { Users, Target, Heart } from "lucide-react";
import { Card, CardBody } from "@heroui/react";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-indigo-50 to-white m-5 rounded-2xl">
      <main className="flex-1 pt-28 pb-20">
        <div className="container mx-auto px-6 max-w-5xl">
          {/* Heading */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1E3A8A] mb-3">
              About ClassBridge
            </h1>
            <p className="text-lg sm:text-xl text-gray-600">
              We bridge the gap between students and opportunities
            </p>
            <div className="mt-4 w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
          </div>

          {/* Intro paragraph */}
          <div className="bg-white rounded-2xl shadow-[0_10px_40px_rgba(59,130,246,0.15)] p-8 mb-16">
            <p className="text-gray-700 leading-relaxed text-lg">
              <span className="font-semibold text-[#1E3A8A]">ClassBridge Myanmar</span> was founded with a simple yet powerful vision: to connect every learner 
              in Myanmar with quality education that fits their needs and goals. We believe that education 
              should be accessible, affordable, and tailored to individual learning styles.
            </p>
          </div>

          {/* Value Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="     rounded-2xl
                bg-gradient-to-br from-white via-blue-50 to-indigo-50
          shadow-[0_20px_60px_rgba(59,130,246,0.3)] 
          hover:shadow-[0_30px_80px_rgba(37,99,235,0.4)] 
          transition-all duration-700 ease-in-out 
          hover:-translate-y-2 cursor-pointer">

              <CardBody className="pt-6 pb-8 text-center">
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-7 h-7 text-[#1E3A8A]" />
                </div>
                <h3 className="font-semibold text-lg text-[#1E3A8A] mb-2">Community First</h3>
                <p className="text-gray-600 text-sm">
                  Building a vibrant community of learners and educators across Myanmar.
                </p>
              </CardBody>
            </Card>

            <Card className="     rounded-2xl
                bg-gradient-to-br from-white via-blue-50 to-indigo-50
          shadow-[0_20px_60px_rgba(59,130,246,0.3)] 
          hover:shadow-[0_30px_80px_rgba(37,99,235,0.4)] 
          transition-all duration-700 ease-in-out 
          hover:-translate-y-2 cursor-pointer">
              <CardBody className="pt-6 pb-8 text-center">
                <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-7 h-7 text-yellow-500" />
                </div>
                <h3 className="font-semibold text-lg text-[#1E3A8A] mb-2">Goal Oriented</h3>
                <p className="text-gray-600 text-sm">
                  Helping students achieve their educational and career aspirations.
                </p>
              </CardBody>
            </Card>

          <Card className="     rounded-2xl
                bg-gradient-to-br from-white via-blue-50 to-indigo-50
          shadow-[0_20px_60px_rgba(59,130,246,0.3)] 
          hover:shadow-[0_30px_80px_rgba(37,99,235,0.4)] 
          transition-all duration-700 ease-in-out 
          hover:-translate-y-2 cursor-pointer">
                          <CardBody className="pt-6 pb-8 text-center">
                <div className="w-14 h-14 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-7 h-7 text-pink-500" />
                </div>
                <h3 className="font-semibold text-lg text-[#1E3A8A] mb-2">With Purpose</h3>
                <p className="text-gray-600 text-sm">
                  Driven by passion to make quality education accessible to all.
                </p>
              </CardBody>
            </Card>
          </div>

          {/* Mission */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-3xl shadow-lg p-10">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-blue-100 mb-4 leading-relaxed">
              To empower Myanmar's learners by creating a transparent, efficient marketplace where 
              students can discover and connect with schools and teachers that match their learning 
              preferences, budget, and goals.
            </p>
            <p className="text-blue-100 leading-relaxed">
              We're committed to supporting both students in their educational journey and schools 
              in reaching students who will benefit most from their expertise.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
