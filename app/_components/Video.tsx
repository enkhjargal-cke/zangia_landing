export default function Video() {
  return (
    <div className="px-4 py-3 w-full mb-[-200px] mx-auto 2xl:w-[1680px] h-[450px]">
      <iframe
        className="rounded-md overflow-hidden w-full h-full"
        src="https://www.youtube.com/embed/cQO7SZHMnjo"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}
