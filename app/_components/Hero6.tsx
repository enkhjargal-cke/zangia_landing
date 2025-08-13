"use client";
import LazyImage from "@/components/custom/LazyImage";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
export default function Hero6() {
  const [api, setApi] = useState<CarouselApi>();
  return (
    <div className="relative px-4 py-8 -mt-45 md:-mt-65">
      <div className="flex flex-col gap-4 justify-center">
        <p className="text-primary text-center uppercase font-medium">
          Our Projects
        </p>
        <h1 className="text-4xl text-center font-bold mb-4 text-white">
          Explore Latest Case Studies
        </h1>
        <Carousel className="w-full" setApi={setApi}>
          <CarouselContent>
            {services.map((_, index) => (
              <CarouselItem className="sm:basis-1/3 lg:basis-1/4" key={index}>
                <div
                  className={`h-60 bg-cover cursor-pointer bg-center space-y-4 shadow-md group relative`}
                >
                  <LazyImage
                    src={_.image}
                    alt="Hero Image"
                    width={600}
                    height={600}
                    classNames={{
                      image: "w-full h-60 object-cover rounded-md",
                    }}
                  />
                  <div className="absolute w-full h-0 top-0 left-0 transition-all duration-300 group-hover:h-full group-hover:bg-primary/60">
                    <div className="p-6 text-white space-y-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <p className="text-lg font-bold">Web Development</p>
                      <p className="text-sm">Business marketing</p>
                      <Button
                        variant={"outline"}
                        className="w-8 h-8 border mt-4 rounded-full"
                        onClick={() => api?.scrollNext()}
                      >
                        <ArrowRight className="text-primary" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {/* <CarouselPrevious />
        <CarouselNext /> */}
        </Carousel>
      </div>
    </div>
  );
}
interface ServiceData {
  title: string;
  description: string;
  image: string;
}
const services: ServiceData[] = [
  {
    title: "Digital Marketing",
    description: "Lorem insup Lorem insup Lorem insup Lorem insup",
    image: "/images/card.jpg",
  },
  {
    title: "Digital Marketing 2",
    description: "Lorem insup Lorem insup Lorem insup Lorem insup",
    image: "/images/card2.jpg",
  },
  {
    title: "Social Media Marketing",
    description: "Lorem insup Lorem insup Lorem insup Lorem insup",
    image: "/images/card3.jpg",
  },
  {
    title: "Media Marketing Social ",
    description: "Lorem insup Lorem insup Lorem insup Lorem insup",
    image: "/images/card.jpg",
  },
  {
    title: "Business Analysis",
    description: "Lorem insup Lorem insup Lorem insup Lorem insup",
    image: "/images/card.jpg",
  },
];
