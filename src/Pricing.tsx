import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
// import { CreateEventButton } from "./components/LandingPage/MainNav";

const Pricing = () => {
  return (
    <div className="md:h-screen event-bg">
      <div className="max-w-[71.25rem] mx-auto pt-[4.375rem]">
        <div className="text-center">
          <h1
            style={{
              textShadow: "0px 4px 4px rgba(0, 0, 0, 0.5)",
            }}
            className="text-[2.25rem] leading-[3rem] mb-[1.875rem] font-bold text-primary-300"
          >
            Campus Tix Pricing
          </h1>
          <p className="md:text-[1.5rem] md:font-normal font-semibold md:leading-[2.125rem] text-white">
            The Event platform built by - and for - students
          </p>
        </div>
        <div className="md:flex-row flex-col flex w-full justify-center mt-10 gap-2 pb-10">
          <Card className="px-5 md:mx-0 mx-auto py-10">
            <CardHeader>
              <CardTitle>Jumbo</CardTitle>
              <CardDescription className="text-bold">
                For Tickets &lt; 50 in number{" "}
              </CardDescription>
              <CardDescription>Included Benefits</CardDescription>
            </CardHeader>
            <CardContent className="w-full">
              <div className="font-rajdhani font-semibold text-slate-700">
                <li>Free up to 10 tickets</li>
                <li>5% + NGN 199.99</li>
              </div>
            </CardContent>
            <CardFooter>
              {/* <CreateEventButton /> */}
            </CardFooter>
          </Card>
          <Card className="md:mx-0 mx-auto px-5 py-10">
            <CardHeader>
              <CardTitle>Flex</CardTitle>
              <CardDescription className="text-bold">
                For Tickets &gt; 50 in number{" "}
              </CardDescription>
              <CardDescription>Included Benefits</CardDescription>
            </CardHeader>
            <CardContent className="w-full">
              <div className="font-rajdhani font-semibold text-slate-700">
                <li>Free up to 20 tickets</li>
                <li>8% + NGN 150.99</li>
              </div>
            </CardContent>
            <CardFooter>
              {/* <CreateEventButton /> */}
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
