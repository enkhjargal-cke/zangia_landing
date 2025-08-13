import LazyImage from "@/components/custom/LazyImage";

export default function Hero5() {
  return (
    <>
      <div className="bg-[url(/images/black_back.jpg)] h-120 bg-cover bg-center relative">
        <div className="container grid grid-cols-3 md:grid-cols-5 items-center gap-12 absolute top-12 left-1/2 -translate-x-1/2">
          {images.map((image, index) => (
            <LazyImage
              key={index}
              src={image}
              alt={`Hero5 Image ${index + 1}`}
              classNames={{
                parent: "w-20 h-auto m-auto cursor-pointer group",
                image:
                  "w-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-300 ease-in-out",
              }}
              width={800}
              height={600}
            />
          ))}
        </div>
      </div>
      {/* <Video /> */}
    </>
  );
}
const images: string[] = [
  "/images/lakers.png",
  "/images/boston.png",
  "/images/suns.png",
  "/images/lakers.png",
  "/images/boston.png",
];
