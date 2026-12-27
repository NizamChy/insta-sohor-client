const Banner = () => (
  <div
    className="hero min-h-[18rem] overflow-hidden rounded-xl md:min-h-[28rem]"
    style={{ backgroundImage: "url(/images/banner.webp)" }}
  >
    <div className="hero-overlay bg-opacity-40" style={{ filter: "brightness(2.5)" }}></div>
    <div className="hero-content text-center">
      <div className="rounded-xl bg-white/80 px-5 py-4 text-teal-900">
        <h1 className="text-xl font-extrabold md:text-3xl lg:text-4xl">Welcome to InstaSohor App!</h1>
        <p className="mt-2 font-mono font-bold md:text-xl">Capturing together, One Story at a Time</p>
      </div>
    </div>
  </div>
);

export default Banner;
