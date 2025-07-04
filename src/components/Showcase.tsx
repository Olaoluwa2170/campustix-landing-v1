import { Button } from "./ui/button";
import { Input } from "./ui/input";

const Showcase = () => {
  return (
    <div className="bg-gray-100 flex items-center justify-center p-4 sm:p-8 md:p-16">
      <div className="w-full max-w-7xl p-6 sm:p-10 bg-gradient-to-br from-blue-100/20 via-white to-green-100/20 rounded-2xl shadow-xl relative overflow-hidden">
        
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/50 rounded-full filter blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-green-200/50 rounded-full filter blur-3xl opacity-50 translate-x-1/2 translate-y-1/2"></div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center relative z-10">
          {/* Left Side */}
          <div className="space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
              Fast, Efficient and Productive
            </h1>
            <p className="text-gray-600 text-base sm:text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          {/* Right Side - Form Card */}
          <div className="bg-white/60 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-md border border-gray-200/80">
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">Forgot Password?</h2>
              <p className="text-sm text-gray-500">
                Enter your email to reset your password.
              </p>
            </div>
            <form className="mt-6 space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
                <Input id="email" type="email" className="bg-white/80" />
              </div>
              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">Submit</Button>
                <Button variant="outline" className="w-full bg-white hover:bg-gray-50">Cancel</Button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="relative z-10 mt-10 sm:mt-16 pt-6 border-t border-gray-200/60 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600 gap-4">
          <div className="flex items-center gap-2 cursor-pointer hover:text-black">
            <span role="img" aria-label="US Flag">🇺🇸</span>
            <span>English</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <a href="#" className="hover:text-black">Terms</a>
            <a href="#" className="hover:text-black">Plans</a>
            <a href="#" className="hover:text-black">Contact Us</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Showcase; 