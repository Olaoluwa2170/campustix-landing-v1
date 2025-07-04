import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, ChevronRight, HelpCircle, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const RoleSelectionPage = () => {
  const navigate = useNavigate()
  const handleRoleSelect = (role: string) => {
    if (role === "user") {
      navigate("/discover")
    } else if (role === "host") {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      <div className="container mx-auto px-4 py-12">
        {/* Welcome Message */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3 animate-in fade-in duration-500">
            Welcome to Campus Tix 🎟️
          </h1>
          <p className="text-lg text-gray-600 animate-in fade-in duration-500 delay-300">
            Choose how you'd like to get started with campus events
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {/* User Card */}
          <Card className="h-full border-2 border-transparent hover:border-blue-200 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl transform hover:-translate-y-2 animate-in slide-in-from-left duration-500">
            <CardContent className="p-8">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Attendee
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Browse upcoming campus events, discover exciting activities, and
                purchase tickets hassle-free. Be part of your campus community's
                vibrant event scene.
              </p>
              <Button
                onClick={() => handleRoleSelect("user")}
                className="w-full group bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Select
                <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          {/* Host Card */}
          <Card className="h-full border-2 border-transparent hover:border-indigo-200 transition-all cursor-pointer shadow-lg hover:shadow-xl transform hover:-translate-y-2 animate-in slide-in-from-right duration-500 delay-200">
            <CardContent className="p-8">
              <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                <Calendar className="w-8 h-8 text-indigo-600" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Event Host
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Create and manage campus events, sell tickets, and track
                attendance. Perfect for student organizations, clubs, and campus
                departments looking to organize memorable events.
              </p>
              <Button
                onClick={() => handleRoleSelect("host")}
                className="w-full group bg-indigo-600 hover:bg-indigo-700 transition-colors"
              >
                Select
                <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Help Link */}
        <div className="mt-12 text-center animate-in fade-in slide-in-from-bottom duration-500 delay-700">
          <a
            href="/help"
            className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <HelpCircle className="w-4 h-4 mr-2" />
            Not sure which to choose? Get help deciding
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-auto py-6 text-center text-sm text-gray-500">
        <p>
          &copy; {new Date().getFullYear()} Campus Tix. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default RoleSelectionPage;
