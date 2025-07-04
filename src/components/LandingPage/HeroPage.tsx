import DefaultWidth from "@/lib/DefaultWidth";
import { Button } from "../ui/button";
import {
  Carousel,
  CarouselNext,
  CarouselPrevious,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const HeroPage = () => {
  return (
    <>
      <section className="hero-bg md:hidden dark:bg-gray-800">
        <HeroContent />
      </section>
      <section className="hidden bg-textcolor-1 pt-8 md:block dark:bg-gray-900">
        <HeroContent />
      </section>
    </>
  );
};

export default HeroPage;

const HeroContent = () => {
  const HeroText = {
    // mainText: "We Create Unweavering Event's Experiences for Student",
    mainText:
      "Don't Just Attend Events, Own Them! Create, Host, and Rock Your Campus.",
    buttonText: "Find Events Now !!!",
  };
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [boxes, setBoxes] = useState<Array<number>>();
  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api?.scrollSnapList().length);
    setCurrent(api?.selectedScrollSnap() + 1);
    api?.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  useEffect(() => {
    const Array = [];
    for (let i = 1; i < count + 1; i++) {
      Array.push(i);
    }

    // #161c28

    setBoxes(Array);
  }, [count]);

  const BoxSpread = (
    <ul className="flex h-2 items-center gap-5">
      {boxes?.map((box) => {
      return (
        <li key={box}>
        <div
          className={cn(
          "border rounded-full ring-1 bg-white p-[2px] md:bg-slate-500 dark:bg-gray-700",
          {
            "bg-black p-1 md:bg-primary-300 dark:bg-primary-500": box === current,
          },
          )}
        />
        </li>
      );
      })}
    </ul>
  );
  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      plugins={[Autoplay({ delay: 4000 })]}
      setApi={setApi}
    >
      <DefaultWidth>
        <div className="pb-5 md:relative">
          <div
        className="flex w-full items-center pt-14 md:hidden"
        id="for-mobile"
          >
        <div className="space-y-8 md:w-[70%]">
          <h1
            className={`text-4xl font-bold text-textcolor-1 dark:text-white md:text-wrap`}
          >
            {HeroText.mainText}
          </h1>
          <Link to='/discover'>
            <Button className="rounded-xl py-5 font-bold text-white shadow-2xl">
              {HeroText.buttonText}
            </Button>
          </Link>
        </div>
          </div>
          <div
        className="hero-bg hidden h-[30rem] w-[80%] items-center pl-20 md:flex"
        id="for-desktop"
          >
        <div className="space-y-8 md:w-[50%]">
          <h1
            className={`text-[30px] leading-[35px] font-bold text-textcolor-1 dark:text-white`}
          >
            {HeroText.mainText}
          </h1>
            <Button className="rounded-xl py-5 font-bold text-white shadow-2xl">
          <Link to={'/discover'}>
              {HeroText.buttonText}
          </Link>
            </Button>
        </div>
          </div>
          <div>
        <div className="right-0 h-min rounded-lg bg-transparent shadow-xl md:absolute md:top-8 md:w-[35%] md:bg-primary-300 dark:md:bg-gray-700">
          <div className="py-8 text-textcolor-1 dark:text-white md:space-y-8 md:px-6">
            <p className="hidden font-bold md:block">Campus Tix</p>
            <div
          className={`mt-8 hidden h-[6rem] w-[2px] bg-black dark:bg-white md:block`}
            />
            <div className="">
          <CarouselText />
            </div>
            <div className="mb:mt-0 mt-10 flex items-center justify-between">
          <p className={`font-rajdhani text-lg font-light`}>
            Why Use Campus Tix ?
          </p>
          <div className="relative flex cursor-pointer">
            <div
              className={` absolute -left-6 bottom-[17px] mt-8 h-[1px] w-[2rem] bg-white dark:bg-gray-700`}
            />
            <div className="flex items-center justify-center rounded-full border bg-white p-2 md:border-black md:bg-transparent dark:md:border-white">
              {" "}
              <div className="flex items-center justify-center rounded-full bg-primary-200 p-2 dark:bg-primary-500"></div>
            </div>
          </div>
            </div>
          </div>
        </div>
          </div>
          <div className="mt-5 flex w-[80%] justify-center">
        <div className="">{BoxSpread}</div>
          </div>
          <div className="absolute bottom-5 right-5 hidden space-x-10 md:block">
        <CarouselPrevious className="border-primary-300 dark:border-primary-500" />
        <CarouselNext className="border-primary-300 dark:border-primary-500" />
          </div>
        </div>
      </DefaultWidth>
    </Carousel>
  );
};

const contents = [
  {
    text: "Get seamless payments for your events by implementing Online ticket sales",
  },
  { text: "Your One-Stop Shop for Epic Campus Experience" },
  {
    text: `Unleash the fun <span class = 'font-bold'>(GetLit !!!)</span>: <br/> The Easiest way to Discover and attend Unforgettable Events`,
  },
  {
    text: "We Create Unweavering Event's Experiences for Student",
    // text: "Don't Just Attend Events, Own Them! Create, Host, and Rock Your Campus.",
  },
];

const CarouselText = () => {
  return (
    <CarouselContent>
      {contents.map((content) => {
        return (
          <CarouselItem key={content.text}>
            <p
              dangerouslySetInnerHTML={{ __html: content.text }}
              className={`font-rajdhani w-[80%] text-xl`}
            />
          </CarouselItem>
        );
      })}
    </CarouselContent>
  );
};
