"use client";
import LazyImage from "@/components/custom/LazyImage";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useInView } from "@/lib/hook/IntersectionObserver";
import { request } from "@/lib/request";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";

interface User {
  id: number;
  postId: string;
  name: string;
  email: string;
  body: string;
}

export default function Hero9() {
  const { isInView, ref } = useInView();
  const [api, setApi] = useState<CarouselApi>();

  const { data = [] } = useQuery<User[]>({
    enabled: isInView,
    queryKey: ["testimonials"],
    queryFn: () =>
      request<User[]>({
        url: "/comments",
        method: "GET",
      }),
  });
  return (
    <div
      ref={ref}
      className="bg-white container my-8 px-4 py-3 mx-auto relative grid grid-cols-1 sm:grid-cols-2 gap-6 items-center"
    >
      <LazyImage
        src="/images/member.jpg"
        alt="Hero Image"
        width={500}
        height={500}
        classNames={{
          image:
            "w-50 h-50 sm:w-80 sm:h-80 xl:w-120 xl:h-120 object-cover rounded-full mx-auto",
        }}
      />
      <div className="flex flex-col gap-4 justify-center">
        <p className="text-primary uppercase font-medium">Testomonals</p>
        <h1 className="text-4xl font-bold mb-4">
          What Happy Clients Says About Us?{" "}
        </h1>
        <LazyImage
          src="/images/testIcon.svg"
          alt="Hero Image"
          width={100}
          height={100}
          classNames={{
            image: "w-12 h-12 rotate-180 object-contain",
          }}
        />
        <Carousel
          className="w-full"
          opts={{
            align: "start",
            loop: true,
          }}
          setApi={setApi}
        >
          <CarouselContent>
            {data.map((_, index) => (
              <CarouselItem key={index}>
                <div className={`space-y-8`}>
                  <div className="text-gray-600">{_.body}</div>
                  <div className="border bg-gray-600 w-full"></div>
                  <div className="flex justify-between items-center">
                    <div className="flex gap-4">
                      <LazyImage
                        src="/images/member.jpg"
                        alt="Hero Image"
                        width={100}
                        height={100}
                        classNames={{
                          parent: "w-15 h-15 shrink-0",
                          image: "w-full h-full rounded-full object-cover",
                        }}
                      />
                      <div className="flex flex-col">
                        <span className="text-lg font-semibold">{_.email}</span>
                        <span className="text-sm">{_.name}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        className="bg-black"
                        onClick={() => api?.scrollPrev()}
                      >
                        <ArrowLeft className="text-white" />
                      </Button>
                      <Button
                        className="bg-black"
                        onClick={() => api?.scrollNext()}
                      >
                        <ArrowRight className="text-white" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
}
