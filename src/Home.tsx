import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import * as z from "zod";
import { Button } from "./components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./components/ui/form";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import DefaultWidth from "./lib/DefaultWidth";
import { ROUTE_PATHS } from "./lib/routes";


const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
});

const Home = () => {
  const features = [
    {
      title: "Lowest Fee",
      description:
        "Enjoy one of the lowest transaction fees in the industry just 8.5% + 100 so you keep more of your revenue and grow your events faster.",
      image: "/piggybank.png",
    },
    {
      title: "Free to Start",
      description:
        "No upfront costs or setup fees. Start organizing and selling tickets instantly without breaking the bank.",
      image: "/freecard.png",
    },
    {
      title: "Unlimited Tickets",
      description:
        "Sell as many tickets as your event needs—no limits, no extra charges, just endless possibilities.",
      image: "/ticket.png",
    },
    {
      title: "Event Calendars",
      description:
        "Keep your audience informed with smart, easy-to-manage event calendars that sync seamlessly across your platform.",
      image: "/calender.png",
    },
    {
      title: "Attendees",
      description:
        "Manage attendee data efficiently with real-time insights and engagement tools built right into your dashboard.",
      image: "/attendees.png",
    },
    {
      title: "Robust Ecommerce",
      description:
        "Powerful tools to manage payments, track sales, and deliver a smooth checkout experience that converts.",
      image: "/ecommerce.png",
    },
    {
      title: "Revenue Control",
      description:
        "Full transparency and control over your earnings, with tools to monitor payouts, track growth, and optimize profits.",
      image: "/revenue.png",
    },
    {
      title: "Boost Your Event",
      description:
        "Get your event in front of thousands instantly or we'll boost it for free!",
      image: "/boost.png",
    },
  ];

  const testimony = [
    {
      name: "Queen Agatha",
      title: "Event Organizer",
      image: "/agatha.png",
      text: "Campus Tix completely transformed the way we organize and manage events on campus. From ticketing to entry validation, everything just works seamlessly. ",
    },
  ];

  const navigate = useNavigate();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    // Handle form submission here
  }

  return (
    <div className="bg-[#f1f5f9] overflow-x-hidden">
      <div className="min-h-[80vh] flex flex-col justify-center py-10 md:py-0 relative">
        <img
          src="/orangeblob.png"
          className="absolute top-0 -right-24 h-auto hidden md:block z-[0]"
          alt=""
        />
        <img
          src="/Circle.png"
          alt="circle"
          className="absolute left-20 top-64 w-[60px] h-[60px] rotate-90"
        />
        <img
          src="/purple.png"
          className="absolute top-0 left-8 h-auto hidden md:block z-[0]"
          alt=""
        />
        <img
          src="/orange.png"
          className="absolute bottom-0 left-20 h-auto hidden md:block z-[0]"
          alt=""
        />
        <DefaultWidth className="">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-12 relative">
            <img
              src="/HeroDoddle.png"
              className="absolute -top-28 -left-28 w-[65%] hidden md:block z-[0]"
              alt=""
            />
            <div className="text-center md:text-left w-full md:w-1/2 z-[1] px-4 md:px-0">
              <div className="space-y-4">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold font-sansation" aria-label="CampusTix">
                  Campus Events
                </h1>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-primary-300 font-sansation">
                  Made Simple.
                </h1>
              </div>
              <p className="text-sm md:text-lg text-gray-500 mt-4 md:mt-10 font-poppins">
                Create tickets for your events{" "}
                <br className="hidden md:block" /> in less than 5 minutes.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-6 md:mt-10 justify-center md:justify-start">
                <Button
                  onClick={() => navigate(ROUTE_PATHS.CREATOR_ONBOARDING)}
                  variant="outline"
                  size="lg"
                  className="rounded-full bg-primary-300 text-white w-full sm:w-auto"
                >
                  Create Event
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full bg-transparent w-full sm:w-auto"
                >
                  Why Us ?
                </Button>
              </div>
            </div>
            <div className="w-full md:w-1/2 px-4 md:px-0">
              <img
                src="/HeroImage.webp"
                alt="Campus Tix"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </DefaultWidth>
      </div>

      <div className="relative min-h-[80vh] flex flex-col justify-center py-10 md:py-0">
        <DefaultWidth className="">
          <div className="flex flex-col items-center justify-center px-4">
            <img
              src="/purpleblob.png"
              className="absolute top-20 -left-24 h-auto hidden md:block z-[0]"
              alt=""
            />
            <img
              src="/purple.png"
              className="absolute top-0 right-8 h-auto hidden md:block z-[0]"
              alt=""
            />
            <img
              src="/orange.png"
              className="absolute bottom-0 left-20 h-auto hidden md:block z-[0]"
              alt=""
            />
            <h1 className="text-2xl md:text-4xl font-bold text-center font-sansation">
              Packed with tools and{" "}
              <span className="text-primary-300">functionality.</span>
            </h1>
            <p className="text-center text-gray-500 mt-4 text-sm md:text-base font-poppins">
              We've got you covered with all the tools you need to create and
              manage your events.
            </p>
          </div>

          <div className="grid md:grid-cols-4 grid-cols-1 gap-4 mt-10 px-4 md:px-0 relative">
            {features.map((feature, index) => (
              <div
                key={index}
                className="shadow-xl p-5 rounded-lg bg-white space-y-5 z-[2]"
              >
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-12 h-12 mb-2"
                />
                <h2 className="text-sm font-bold">{feature.title}</h2>
                <p className="text-gray-500 mt-2 text-xs">
                  {feature.description}
                </p>
              </div>
            ))}
            <img
              src="/Arrow.png"
              alt="arrow"
              className="absolute -left-32 bottom-20 w-[70px] h-[100px] rotate-90"
            />
            <img
              src="/Circle.png"
              alt="circle"
              className="absolute -right-32 top-20 w-[60px] h-[60px] rotate-90"
            />
            <img
              src="/purpleblob.png"
              alt=""
              className="absolute top-0 right-0 h-auto hidden md:block z-[0]"
            />
            <img
              src="/purple.png"
              alt=""
              className="absolute top-0 right-0 h-auto hidden md:block z-[0]"
            />
            <img
              src="/orange.png"
              alt=""
              className="absolute bottom-0 left-0 h-auto hidden md:block z-[0]"
            />
          </div>
        </DefaultWidth>
      </div>

      <div className="min-h-[80vh] md:min-h-[70vh] flex flex-col justify-center relative py-10 md:py-0">
        <img
          src="/orangeblob.png"
          className="absolute top-0 -right-24 h-auto hidden md:block z-[0]"
          alt=""
        />
        <img
          src="/purple.png"
          className="absolute top-0 right-8 h-auto hidden md:block z-[0]"
          alt=""
        />
        <img
          src="/orange.png"
          className="absolute bottom-0 left-20 h-auto hidden md:block z-[0]"
          alt=""
        />
        <DefaultWidth className="flex flex-col md:flex-row items-center justify-between gap-10 px-4 md:px-0 ">
          <div className="w-full md:w-[40%] text-center md:text-left">
            <h1 className="text-2xl md:text-4xl font-bold font-sansation">
              Make more money and{" "}
              <span className="text-primary-300">grow your events faster.</span>
            </h1>
            <p className="text-gray-500 mt-4 md:mt-5 text-sm md:text-base font-poppins">
              From ticketing to payouts, everything is optimized to help you
              earn more and expand your reach effortlessly.
            </p>
          </div>
          <div className="w-full md:w-[60%]">
            <img
              src="/Growth.webp"
              alt="Growth illustration"
              className="w-full md:h-auto"
            />
          </div>
        </DefaultWidth>
      </div>
      {/* <CallToAction /> */}
      <div className="min-h-[80vh] md:min-h-[70vh] flex flex-col justify-center relative py-10 md:py-0">
        <img
          src="/purpleblob.png"
          className="absolute top-20 -left-24 h-auto hidden md:block z-[0]"
          alt=""
        />
        <img
          src="/purple.png"
          className="absolute top-0 right-8 h-auto hidden md:block z-[0]"
          alt=""
        />
        <img
          src="/orange.png"
          className="absolute bottom-0 left-20 h-auto hidden md:block z-[0]"
          alt=""
        />
        <DefaultWidth className="flex items-center justify-between gap-10 md:flex-row flex-col ">
          <img
            src="customize-ticket.webp"
            alt="customize-ticket"
            className="md:w-[40%] w-[80%]"
          />
          <div className="flex flex-col md:gap-4 w-full md:w-[50%] items-center md:items-start">
            <p className="text-2xl md:text-4xl font-bold font-sansation">
              Powerful and flexible{" "}
              <span className="text-primary-300">ticketing solution.</span>
            </p>
            <p className="text-gray-500 mt-4 text-sm md:text-base font-poppins">
              Add your logo, colors, and fonts to make your tickets look
              professional and unique.
            </p>
            <p className="text-gray-500 mt-4 text-sm md:text-base font-poppins">
              Customize your tickets to match your brand and style.
            </p>
            <div className="mt-10">
              <Button>Start Creating</Button>
            </div>
          </div>
        </DefaultWidth>
      </div>
      <div className="min-h-[80vh] md:min-h-[70vh] flex flex-col justify-center relative py-10 md:py-0">
        <img
          src="/orangeblob.png"
          className="absolute top-0 -right-24 h-auto hidden md:block z-[0]"
          alt=""
        />
        <img
          src="/purple.png"
          className="absolute top-0 right-8 h-auto hidden md:block z-[0]"
          alt=""
        />
        <img
          src="/orange.png"
          className="absolute bottom-0 left-20 h-auto hidden md:block z-[0]"
          alt=""
        />
        <DefaultWidth className="flex md:flex-row flex-col-reverse items-center justify-between gap-10 ">
          <div className="flex flex-col gap-5 w-full md:w-[50%]">
            {/* <h1 className="text-2xl md:text-4xl font-bold font-sansation">
              Trusted by thousands of event organizers
            </h1> */}
            <img src="/quote.png" alt="" className="w-20 h-20" />
            <>
              {testimony.map((testimony, index) => (
                <div key={index}>
                  <p className="text-gray-500 mt-4 text-sm md:text-base font-poppins">
                    {testimony.text}
                  </p>
                  <div className="mt-4">
                    <img
                      src={testimony.image}
                      alt={testimony.name}
                      className="w-16 "
                    />
                    <div>
                      <h2 className="text-lg font-bold">{testimony.name}</h2>
                      <p className="text-gray-500 mt-2 text-sm md:text-base font-poppins">
                        {testimony.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </>
          </div>
          <img
            src="/testimony.webp"
            alt="testimonial"
            className="md:w-[40%] w-[80%]"
          />
        </DefaultWidth>
      </div>
      <div className="min-h-[80vh] md:min-h-[70vh] flex flex-col justify-end relative py-10 md:pb-10 items-center md:py-0">
        <img
          src="/purpleblob.png"
          className="absolute top-20 -left-24 h-auto hidden md:block z-[0]"
          alt=""
        />
        <img
          src="/purple.png"
          alt=""
          className="absolute top-0 right-8 h-auto hidden md:block z-[0]"
        />
        <DefaultWidth className="relative ">
          <img
            src="/orange.png"
            alt=""
            className="absolute -bottom-10 left-20 h-auto hidden md:block z-[0]"
          />
          <img
            src="StipCircle.png"
            alt="stipcircle"
            className="absolute -right-24 top-20 w-[60px] h-[60px] z-[0]"
          />
          <img
            src="Triangle.png"
            alt="Triangle"
            className="absolute -left-24 top-20 z-[0]"
          />

          <img
            src="/Arrow.png"
            alt="Arrow"
            className="absolute right-[500px] -top-56 z-[0] w-[70px] h-[100px] rotate-90"
          />
          <div className="absolute bottom-0 right-4 w-[90%] md:w-[40%] rounded-t-xl h-[500px] bg-white shadow-t-xl border border-b-0">
            <div className="p-6 h-full flex flex-col">
              <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="gap-4 flex flex-col h-full"
                >
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Enter your message"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full mt-auto">
                    Submit
                  </Button>
                </form>
              </Form>
            </div>
          </div>
          <div className="bg-[url('/askew.png')] shadow-xl bg-cover bg-center bg-no-repeat h-[300px] rounded-xl flex justify-start items-center px-10">
            <div className="md:flex hidden flex-col gap-2">
              <p className="text-2xl font-bold text-white">Contact Us</p>
              <p className="text-sm text-white">
                We're here to help you with any questions or concerns you may
                have.
              </p>
            </div>
          </div>
        </DefaultWidth>
      </div>

      {/* Footer Section */}
      <footer className="text-gray-900 .text-white py-12 min-h-[50vh] flex flex-col justify-end">
        <DefaultWidth className="md:max-w-[90vw] ">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <Link
                className="min-w-[100px] relative flex items-center justify-center"
                to={"/"}
              >
                <img
                  src="/Campus tix.png"
                  alt="Campus Tix Logo"
                  className="h-24 xl:h-32 object-contain"
                  style={{
                    width: "auto",
                    maxWidth: "100%",
                    objectPosition: "center",
                  }}
                />
              </Link>
              <p className="text-gray-700 text-sm">
                Making campus events simple and accessible for everyone.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold">Quick Links</h4>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Events
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold">Resources</h4>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold">Connect With Us</h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-gray-700 hover:text-white transition-colors"
                >
                  <FaFacebook className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="text-gray-700 hover:text-white transition-colors"
                >
                  <FaTwitter className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="text-gray-700 hover:text-white transition-colors"
                >
                  <FaInstagram className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-700 text-sm">
            <p className="text-xs">
              &copy; {new Date().getFullYear()} Campus Tix. All rights reserved.
            </p>
          </div>
        </DefaultWidth>
      </footer>
      {/* <Showcase /> */}
    </div>
  );
};

export default Home;

