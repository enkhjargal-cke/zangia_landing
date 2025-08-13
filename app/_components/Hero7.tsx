"use client";
import LazyImage from "@/components/custom/LazyImage";
import { useInView } from "@/lib/hook/IntersectionObserver";
import { request } from "@/lib/request";
import { useQuery } from "@tanstack/react-query";

interface Post {
  userId: number;
  id: string;
  title: string;
  body: string;
}

export default function Hero7() {
  const { isInView, ref } = useInView();
  const {
    data = [],
    isLoading,
    error,
  } = useQuery<Post[]>({
    enabled: isInView,
    queryKey: ["posts"],
    queryFn: () =>
      request<Post[]>({
        url: "/posts",
        method: "GET",
      }),
  });
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading posts</div>;
  return (
    <div ref={ref} className="container mx-auto relative px-4 py-8">
      <div className="flex flex-col gap-4 justify-center">
        <p className="text-primary text-center uppercase font-medium">
          Work process
        </p>
        <h1 className="text-4xl text-center font-bold mb-4">
          Our Easy Worjing Steps
        </h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {data
          .filter((_, index) => index < 4)
          .map((post) => (
            <div key={post.id} className="bg-white p-4 space-y-3 text-center">
              <div className="relative">
                <LazyImage
                  src={"/images/card2.jpg"}
                  alt={post.title}
                  width={300}
                  height={200}
                  classNames={{
                    parent: "w-full h-40",
                    image:
                      "w-40 h-40 m-auto object-cover rounded-full mb-4 border-border-gray-200",
                  }}
                />
                <div className="absolute left-36 sm:left-12 top-0 h-8 w-8 border bg-primary rounded-full">
                  <span className="text-white text-xs px-2 py-2">
                    {parseInt(post.id) < 10 ? `0${post.id}` : post.id}
                  </span>
                </div>
              </div>
              <h2 className="text-lg font-semibold">
                {post.title.substring(0, 12)}
              </h2>
              <p className="text-gray-600">{post.body.substring(0, 120)}</p>
            </div>
          ))}
      </div>
    </div>
  );
}
