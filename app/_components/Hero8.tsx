import LazyImage from "@/components/custom/LazyImage";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Facebook, Instagram, Share2, Twitter } from "lucide-react";
export default function Hero8() {
  return (
    <>
      <div className="bg-primary/10 h-140 bg-cover bg-center relative">
        <div className="container mx-auto px-4 py-12 flex flex-col gap-4 justify-center">
          <div className="flex justify-between">
            <div className="space-y-4">
              <p className="text-primary uppercase font-medium">team members</p>
              <h1 className="text-4xl font-bold mb-4">
                Our top skilled experts
              </h1>
            </div>
            <Button className="uppercase"> view all team</Button>
          </div>
          <Carousel className="w-full">
            <CarouselContent>
              {members.map((_, index) => (
                <CarouselItem className="sm:basis-1/3" key={index}>
                  <div
                    className={`h-80 bg-cover cursor-pointer bg-center shadow-md group relative`}
                  >
                    <LazyImage
                      src={_.image}
                      alt="Hero Image"
                      width={600}
                      height={600}
                      classNames={{
                        parent: "h-80",
                        image: "w-full h-full rounded-md object-cover",
                      }}
                    />
                    <div className="absolute top-4 right-4 space-y-2 transition-all duration-300">
                      <Button
                        variant={"outline"}
                        className="w-8 h-8 border rounded-full group-hover:bg-white bg-primary"
                      >
                        <Share2 className="text-white group-hover:text-primary " />
                      </Button>
                      <div className="opacity-0 transition-all duration-300 group-hover:opacity-100 flex flex-col gap-2">
                        <Button
                          variant={"outline"}
                          className="w-8 h-8 border rounded-full group-hover:bg-white bg-primary"
                        >
                          <Facebook className="text-white group-hover:text-primary " />
                        </Button>
                        <Button
                          variant={"outline"}
                          className="w-8 h-8 border rounded-full group-hover:bg-white bg-primary"
                        >
                          <Twitter className="text-white group-hover:text-primary " />
                        </Button>
                        <Button
                          variant={"outline"}
                          className="w-8 h-8 border rounded-full group-hover:bg-white bg-primary"
                        >
                          <Instagram className="text-white group-hover:text-primary " />
                        </Button>
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 rounded-md text-center bg-white group-hover:bg-primary mx-auto py-2 space-y-1">
                      <div className="font-bold text-lg group-hover:text-white">
                        {_.name}
                      </div>
                      <div className="text-primary group-hover:text-white">
                        {_.position}
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </>
  );
}
interface User {
  name: string;
  image: string;
  position: string;
}
const members: User[] = [
  {
    name: "Sebastian Turner",
    image: "/images/card.jpg",
    position: "Position 1",
  },
  {
    name: "Alica Bendor",
    image: "/images/card2.jpg",
    position: "Position 2",
  },
  {
    name: "Robert Williams",
    image: "/images/card3.jpg",
    position: "Position 3",
  },
  {
    name: "Alica Bendor",
    image: "/images/card.jpg",
    position: "Position 4",
  },
  {
    name: "Robert Williams",
    image: "/images/card2.jpg",
    position: "Position 5",
  },
];
