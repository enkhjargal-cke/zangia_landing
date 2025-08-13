import LazyImage from "@/components/custom/LazyImage";
import { Button } from "@/components/ui/button";
export default function Hero1() {
  return (
    <div className="bg-[#e6eefd]">
      <div className="container px-4 py-6 md:py-12 m-auto grid grid-cols-2 gap-6">
        <div className="flex flex-col gap-4 justify-center">
          <p className="text-primary uppercase font-medium">
            Best Agency Service
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            We World Ranking Digital IT Agency
          </h1>
          <p className="text-gray-600 mb-6">
            Bastech provides endless possibilities and unique solutions, for
            simple and streamlined digital process.
          </p>
          <div className="flex gap-4">
            <Button className="uppercase">Read more</Button>
            <Button variant={"outline"} className="uppercase">
              Contact us
            </Button>
          </div>
        </div>
        <div className="flex justify-center items-center">
          <LazyImage
            src="/images/hero1.png"
            alt="Hero Image"
            width={500}
            height={500}
            classNames={{
              parent: "w-full h-124",
              image: "w-auto object-cover",
            }}
          />
        </div>
      </div>
    </div>
  );
}
