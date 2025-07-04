import { Facebook, Instagram, LucideIcon, Twitter } from "lucide-react";
import DefaultWidth from "@/lib/DefaultWidth";
import { Link } from "react-router-dom";

type Content = {
  content: Array<{
    Header: string;
    Lists: Array<{
      text: string;
      href: string;
      img?: LucideIcon;
    }>;
  }>;
};

const Footer = () => {
  const contents: Content["content"] = [
    {
      Header: "Company",
      Lists: [
        {
          text: "About Us",
          href: "/about-us",
        },
        {
          text: "FAQ",
          href: "/faq",
        },
        {
          text: "Meet Us",
          href: "/meet-us",
        },
      ],
    },
    {
      Header: "Helpful Links",
      Lists: [
        {
          text: "Create Events",
          href: "/create-events",
        },
        // {
        //   text: "Redeem Tickets",
        //   href: "/redeem-Tickets",
        // },
        {
          text: "Find Events",
          href: "/discover",
        },
      ],
    },
    {
      Header: "Contact Us",
      Lists: [
        {
          text: "Facebook",
          href: "/facebooklink",
          img: Facebook,
        },
        {
          text: "X formally know as Twitter",
          href: "/about-us",
          img: Twitter,
        },
        {
          text: "Instagram",
          href: "/about-us",
          img: Instagram,
        },
      ],
    },
  ];
  return (
    <footer className="mt-14 dark:mt-0 bg-primary-100 dark:bg-gray-800">
      <DefaultWidth className="py-20 md:h-[20rem]">
        <div className="gap-10 space-y-8 text-gray-600 md:grid md:grid-cols-4 md:space-y-0">
          <div className="space-y-5">
            <p className={`font-jolly_lodger text-3xl font-bold text-primary-300`}>Campus Tix</p>
            <p className="text-sm">
              Unleash the fun - GetLit: The Easiest way to discover and attend
              unforgettable events on campus
            </p>
          </div>
          {contents.map((content) => {
            return (
              <div className="space-y-5" key={content.Header}>
                <p className="font-bold text-black dark:text-white">{content.Header}</p>
                <ul className="">
                  {content.Lists.map((list) => {
                    return (
                      <Link to={list.href} key={list.text} className="">
                        <li className="flex gap-4">
                          {list.img ? (
                            <list.img className="text-black" />
                          ) : null}
                          {list.text}
                        </li>
                      </Link>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </DefaultWidth>
    </footer>
  );
};

export default Footer;
