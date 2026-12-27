export const Hero = () => (
  <div
    className="flex min-h-[18rem] items-center justify-center rounded-xl bg-cover bg-center p-4 text-center md:min-h-[28rem]"
    style={{ backgroundImage: "url(/images/banner.webp)" }}
  >
    <div className="rounded-xl bg-white/80 px-5 py-4 text-teal-900">
      <h1 className="text-xl font-extrabold md:text-3xl lg:text-4xl">Welcome to InstaSohor App!</h1>
      <p className="mt-2 font-mono font-bold md:text-xl">Capturing together, One Story at a Time</p>
    </div>
  </div>
);
