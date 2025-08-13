import LazyImage from "@/components/custom/LazyImage";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
export default function Hero11() {
  return (
    <>
      <div className="bg-white bg-cover bg-center relative">
        <div className="container mx-auto px-4 py-12 flex flex-col gap-4 justify-center">
          <div className="flex justify-between">
            <div className="space-y-4">
              <p className="text-primary uppercase font-medium">latest blog</p>
              <h1 className="text-4xl font-bold mb-4">
                Recent blog posts and <br></br> news insights
              </h1>
            </div>
            <Button className="uppercase"> view all team</Button>
          </div>
          <Carousel className="w-full">
            <CarouselContent>
              {members.map((_, index) => (
                <CarouselItem className="sm:basis-1/3 space-y-2" key={index}>
                  <div className="relative">
                    <LazyImage
                      src={_.image}
                      alt="Hero Image"
                      width={500}
                      height={500}
                      classNames={{
                        parent: "w-full h-80",
                        image: "w-full h-full object-cover rounded-lg",
                      }}
                    />
                    <div className="bg-primary p-2 rounded-md text-white absolute bottom-2 right-2 space-y-2 transition-all duration-300">
                      {_.feuture}
                    </div>
                  </div>
                  <div className="text-sm font-medium text-gray-600">
                    {_.date}
                  </div>
                  <div className="font-bold">{_.name}</div>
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
  date: string;
  feuture: string;
}
const members: User[] = [
  {
    name: "Sebastian Turner",
    image: "/images/card.jpg",
    date: "January 1, 2023",
    feuture: "Digital Agency",
  },
  {
    name: "Alica Bendor",
    image: "/images/card2.jpg",
    date: "January 2, 2023",
    feuture: "Digital Business",
  },
  {
    name: "Robert Williams",
    image: "/images/card3.jpg",
    date: "January 3, 2023",
    feuture: "Digital Marketing",
  },
  {
    name: "Alica Bendor",
    image: "/images/card.jpg",
    date: "January 4, 2023",
    feuture: "Business Marketing",
  },
  {
    name: "Robert Williams",
    image: "/images/card2.jpg",
    date: "January 5, 2023",
    feuture: "Digital Marketing",
  },
];
