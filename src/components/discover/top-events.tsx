import {
    CarouselTop5,
    CarouselContent,
    CarouselItem,
    type CarouselApi
} from "@/components/ui/carouselTop5";
import { cn } from "@/lib/utils";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useState } from "react";

const TopEvents = () => {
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
    <ul className="flex py-1 items-center gap-5 px-4 rounded-xl bg-gray-200">
      {boxes?.map((box) => {
        return (
          <li key={box}>
            <div
              onClick={() => api?.scrollTo(box - 1)}
              className={cn("rounded-full bg-white w-2 h-2 cursor-pointer", {
                "bg-black": box === current,
              })}
            />
          </li>
        );
      })}
    </ul>
  );
  return (
    <div className="flex flex-col items-center justify-center gap-5">
      <CarouselTop5
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[Autoplay({ delay: 4000 })]}
        setApi={setApi}
      >
        <CarouselContent className="shadow-xl">
          <CarouselItem>
            <img
              src="/hot4.webp"
              alt=""
              className="w-full md:h-[50vh] h-[40vh] md:object-cover object-cover rounded-xl"
            />
          </CarouselItem>
          <CarouselItem>
            <img
              src="/hot3.webp"
              alt=""
              className="w-full md:h-[50vh] h-[40vh] md:object-cover object-cover rounded-xl"
            />
          </CarouselItem>
          <CarouselItem>
            <img
              src="/hot5.webp"
              alt=""
              className="w-full md:h-[50vh] h-[40vh] md:object-cover object-cover rounded-xl"
            />
          </CarouselItem>
        </CarouselContent>
      </CarouselTop5>
      {BoxSpread}
    </div>
  );
};

export default TopEvents;
