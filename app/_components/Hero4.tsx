import CountSlider from "@/components/custom/CountSlider";
import LazyImage from "@/components/custom/LazyImage";

export default function Hero4() {
  return (
    <>
      <div className="bg-white">
        <div className="container px-4 py-12 m-auto grid grid-cols-2 gap-6">
          <div className="flex flex-col gap-6 justify-center">
            <p className="text-primary uppercase font-medium">Why choose us</p>
            <h1 className="text-4xl font-bold">
              Why People IT Services <br />
              Choose Us?
            </h1>
            <p className="text-gray-600">
              Bastech provides endless possibilities and unique solutions, for
              simple and streamlined digital process.for simple and streamlined
              digital process.for simple and streamlined digital process.
            </p>
            <CountSlider target={85} title="Business Grow" />
            <CountSlider target={98} title="Qualify Products" />
          </div>

          <div className="flex w-full px-10 justify-center items-center relative overflow-hidden">
            <div
              className="w-full h-124 object-cover rotate-30 absolute top-0 left-0 bg-primary"
              style={{
                clipPath:
                  "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
              }}
            ></div>
            <LazyImage
              src="/images/hero4.jpg"
              alt="Hero Image 4"
              width={500}
              height={500}
              classNames={{
                parent: "w-full h-124",
                image: "w-auto object-cover",
              }}
              style={{
                clipPath:
                  "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
              }}
            />
          </div>
        </div>
      </div>
      {/* <Video /> */}
    </>
  );
}
