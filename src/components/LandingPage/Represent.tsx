// import Features from '@/components/jobs/campusTix-features';
import client from "/client.webp";
import payment from "../../assets/payments.json";
import payout from "../../assets/payout.json";
import promote from "../../assets/promote.json";
import dashboard from "../../assets/dashboard.json";
import free from "../../assets/Free.json";
import engage from "../../assets/engage.json";
import Lottie from "lottie-react";
import DefaultWidth from "@/lib/DefaultWidth";

const Represent = () => {
  return (
    <>
      <section className="m.t-2 bg-primary-100 dark:bg-gray-800 py-14">
        <div className="flex items-center justify-center">
          <img
        src={client}
        alt="We help you create the best events"
        className="w-[69rem] md:h-[40rem] dark:filter dark:brightness-75"
          />
        </div>
      </section>

      <Features />
    </>
  );
};

export default Represent;

const Features = () => {
  const values = [
    {
      text: "Cashless Payment",
      content:
        "Enjoy <span class='font-bold text-primary-300'>seamless transactions</span> with zero hassle fast, secure, and always available!",
      lottie: payment,
    },
    {
      text: "Quick Payout",
      content:
        "Receive your cashout in less than <span class='font-bold text-primary-300'>5mins</span> or get a <span class='font-bold text-primary-300'>cashout double</span>",
      lottie: payout,
    },
    {
      text: "Promote Your Events",
      content:
        "Get your event in front of <span class='font-bold text-primary-300'>thousands instantly</span> or we'll <span class='font-bold text-primary-300'>boost it for free</span>!",
      lottie: promote,
    },
    {
      text: "Sales Dashboard",
      content:
        "Track your sales in <span class='font-bold text-primary-300'>real time</span> no delays, no guesswork, <span class='font-bold text-primary-300'>just results</span>!",
      lottie: dashboard,
    },
    {
      text: "Host events for free",
      content:
        "Set up and launch your event in <span class='font-bold text-primary-300'>minutes</span> <span class='font-bold text-primary-300'>zero fees</span>, zero stress!",
      lottie: free,
    },
    {
      text: "Engagement with attendees",
      content:
        "Connect with your audience <span class='font-bold text-primary-300'>instantly</span> or we’ll <span class='font-bold text-primary-300'>double your reach</span>!",
      lottie: engage,
    },
  ];



  return (
    <section className="bg-textcolor-1 dark:bg-gray-900 pb-14 pt-14">
      <DefaultWidth className="flex items-center justify-center">
      <div>
        <p className="text-center text-xl font-bold text-gray-900 dark:text-white">Why Use Campus Tix?</p>
        <p className="text-center text-gray-700 dark:text-gray-300">Campus Tix Features</p>
        <div className="grid gap-20 pt-14 md:grid-cols-3">
        {values.map((value) => {
          return (
          <div
            key={value.text}
            className="h-[300px] group relative flex flex-col items-center justify-center w-[270px] rounded-xl border bg-white dark:bg-gray-800 p-8 font-medium shadow-xl"
          >
            <div className="group-hover:opacity-0 space-y-3">
            <Lottie animationData={value.lottie} loop={true} />
            <p className="text-gray-900 dark:text-white">{value.text}</p>
            </div>
            <div className="opacity-0 w-[270px] rounded-xl bg-[#d9d9d9] dark:bg-gray-700 group-hover:h-[300px] h-0 duration-300 group-hover:opacity-100 absolute flex items-center p-.2">
            <p
              className="w-[250px] group-hover:translate-x-3 duration-700 text-gray-900 dark:text-white"
              dangerouslySetInnerHTML={{
              __html: value?.content || "",
              }}
            />
            </div>
          </div>
          );
        })}
        </div>
      </div>
      </DefaultWidth>
    </section>
  );
};
