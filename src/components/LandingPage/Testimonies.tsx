import {
  CarouselContent,
  CarouselItem,
  Carousel,
  CarouselNext,
  CarouselPrevious,
  CarouselApi,
} from "../ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useState } from "react";

const Testimonies = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [count, setCount] = useState(0);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);
  const dommies = [
    {
      name: "Daniel elechi",
      title: "Director of socials Fut minna",
      testimony:
        "“Campus Tix has made parting in campus so seamlessly easy and enjoyable,I’m Just Speechless on how this quality tech has brought a lot of revenues to Students Creator because of how quick and easy it is to host parties”",
      profilePhoto: "",
    },
    {
      name: "Daniel Keechi",
      title: "Director of socials Fut minna",
      testimony:
        "“Campus Tix has made parting in campus so seamlessly easy and enjoyable,I’m Just Speechless on how this quality tech has brought a lot of revenues to Students Creator because of how quick and easy it is to host parties”",
      profilePhoto: "",
    },
    {
      name: "Daniel Kelech",
      title: "Director of socials Fut minna",
      testimony:
        "“Campus Tix has made parting in campus so seamlessly easy and enjoyable,I’m Just Speechless on how this quality tech has brought a lot of revenues to Students Creator because of how quick and easy it is to host parties”",
      profilePhoto: "",
    },
  ];

  return (
    <Carousel
      plugins={[Autoplay()]}
      setApi={setApi}
      opts={{
        align: "start",
        loop: true,
      }}
    >
      <section className="mt-14 dark:mt-0 flex h-max w-full bg-primary-100 dark:bg-gray-800 py-14 pl-10 md:justify-center md:rounded-es-full md:pl-52">
        <div className="w-full space-y-3">
          <p className="mb-10 w-full text-start text-xl font-bold text-primary-300 dark:text-white md:text-6xl">
        Testimonies
          </p>
          <CarouselContent>
        {dommies.map((dommy) => {
          return (
            <CarouselItem key={dommy.name} className="space-y-10">
          <p className="w-[85%] text-pretty font-medium dark:text-gray-300">
            {dommy.testimony}
          </p>
          <div className="items-center gap-8 text-primary-300 dark:text-gray-400 md:flex">
            <div className="mb-5 h-14 w-14 rounded-full bg-black dark:bg-gray-600 md:mb-0"></div>
            <p>
              {dommy.name} - {dommy.title}
            </p>
          </div>
            </CarouselItem>
          );
        })}
          </CarouselContent>
          <p
        className={`rajdhani mr-10 flex justify-center font-bold text-primary-300 dark:text-white`}
          >
        Testimony {current} of {count}
          </p>
          <div className="mr-10 hidden justify-center gap-5 md:flex">
        <CarouselPrevious />
        <CarouselNext />
          </div>
        </div>
      </section>
    </Carousel>
  );
};

export default Testimonies;
