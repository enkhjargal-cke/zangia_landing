import CounterComponent from "@/components/custom/CounterComponent";
import LazyImage from "@/components/custom/LazyImage";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@radix-ui/react-label";

export default function Hero2() {
  return (
    <>
      <div className="bg-white">
        <div className="container px-4 py-3 my-6 md:my-12 m-auto grid grid-cols-1 gap-6 sm:grid-cols-2">
          <LazyImage
            src="/images/hero2.png"
            alt="Hero Image"
            width={500}
            height={500}
            classNames={{
              parent: "w-full h-124 ",
              image: "w-auto object-cover mx-auto",
            }}
          />
          <div className="flex flex-col gap-4 justify-center">
            <p className="text-primary uppercase font-medium">
              About our company
            </p>
            <h1 className="text-5xl font-bold">
              We Are An Awesome Agency Solution
            </h1>
            <p className="text-gray-600">
              Bastech provides endless possibilities and unique solutions, for
              simple and streamlined digital process. Bastech provides endless
              possibilities and unique solutions, for simple and streamlined
              digital process.
            </p>
            <div className="grid grid-cols-3 items-center gap-4">
              <CounterComponent target={1800} description="Projects Complete" />
              <CounterComponent target={450} description="Happy Customers" />
              <CounterComponent target={200} description="Years Experience" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Checkbox defaultChecked id="first" />
                <Label htmlFor="first">
                  Analyze your chances against your dadada
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox defaultChecked id="second" />
                <Label htmlFor="second">
                  Extract insights to understand what works
                </Label>
              </div>
            </div>
            <Button className="mt-4 uppercase self-start">About us</Button>
          </div>
        </div>
      </div>
      {/* <Video /> */}
    </>
  );
}
