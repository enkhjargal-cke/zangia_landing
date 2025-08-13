"use client";
import { Digital } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useState } from "react";
interface ServiceData {
  title: string;
  description: string;
  moreInfo: string;
}
export default function Hero3() {
  const [selectItem, setSelectItem] = useState<{
    isOpen: boolean;
    data: ServiceData | null;
  }>({
    isOpen: false,
    data: null,
  });
  return (
    <div className="bg-[#e6eefd]">
      <div className="container px-4 py-12 mx-auto pt-[250px]">
        <div className="flex flex-col gap-4 justify-center">
          <p className="text-primary uppercase font-medium">Our services</p>
          <h1 className="text-4xl font-bold mb-8">
            Explore Our Best Digital <br /> Agency Service
          </h1>
        </div>

        <Carousel className="w-full">
          <CarouselContent>
            {services.map((_, index) => (
              <CarouselItem className="md:basis-1/2 lg:basis-1/3" key={index}>
                <div className="bg-white space-y-4 p-6 rounded-lg shadow-md relative group">
                  <div className="w-20 h-20 relative">
                    <div
                      className={cn(
                        "absolute inset-0 bg-[#e6eefd] rotate-45 z-2",
                        "group-hover:bg-primary"
                      )}
                      style={{ clipPath: "ellipse(40% 50% at 50% 50%)" }}
                    />
                    <div
                      className={cn(
                        "absolute inset-0 bg-primary -rotate-45 z-1",
                        "group-hover:bg-[#e6eefd]"
                      )}
                      style={{ clipPath: "ellipse(40% 50% at 50% 50%)" }}
                    />
                    <Digital
                      className={cn(
                        "w-8 h-8 z-11 absolute top-6 right-6 -rotate-30 text-black",
                        "group-hover:text-white"
                      )}
                    />
                  </div>
                  <h2 className="text-xl font-semibold">{_.title}</h2>
                  <p className="text-gray-600 mb-4">{_.description}</p>
                  <Button
                    className="mt-6 uppercase w-max group-hover:bg-black hover:bg-black group-hover:text-white"
                    onClick={() => setSelectItem({ isOpen: true, data: _ })}
                  >
                    Read more
                  </Button>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
      <Dialog
        open={selectItem.isOpen}
        onOpenChange={() => setSelectItem({ isOpen: false, data: null })}
      >
        <DialogContent>
          <DialogTitle className={""}>{selectItem?.data?.title}</DialogTitle>
          <DialogDescription>{selectItem.data?.description}</DialogDescription>
          <p className="text-gray-700">{selectItem.data?.moreInfo}</p>
        </DialogContent>
      </Dialog>
    </div>
  );
}

const services: ServiceData[] = [
  {
    title: "Digital Marketing",
    description:
      "We design professional looking yet simple websites.g-black  websites.g-black yet simple websites.g-black yet simple websites.g-black",
    moreInfo:
      "Full description about Digital Marketing service...Full description about Digital Marketing service...Full description about Digital Marketing service...Full description about Digital Marketing service...",
  },
  {
    title: "Digital Marketing 2",
    description:
      "We design professional looking yet simple websites.g-black websites.g-black  yet simple websites.g-black yet simple websites.g-black",
    moreInfo:
      "Full description about Digital Marketing service...Full description about Digital Marketing service...Full description about Digital Marketing service...Full description about Digital Marketing service...",
  },
  {
    title: "Social Media Marketing",
    description:
      "Engage your audience with creative campaigns.  yet simple websites.g-black yet simple websites.g-black yet simple websites.g-black",
    moreInfo:
      "Full description about Social Media Marketing... Full description about Social Media Marketing...Full description about Social Media Marketing...",
  },
  {
    title: "Media Marketing Social ",
    description:
      "Engage your audience with creative campaigns.  yet simple websites.g-black yet simple websites.g-black yet simple websites.g-black",
    moreInfo:
      "Full description about Social Media Marketing... Full description about Social Media Marketing...Full description about Social Media Marketing...",
  },
  {
    title: "Business Analysis",
    description:
      "Analyze your business growth effectively.  yet simple websites.g-black yet simple websites.g-black yet simple websites.g-black",
    moreInfo:
      "Full description about Business Analysis...Full description about Business Analysis...Full description about Business Analysis...Full description about Business Analysis...",
  },
];
