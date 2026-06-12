import heroImage from "../../assets/hero-desktop.png";

export default function BrowseHero() {
  return (
    <section className="w-full overflow-hidden bg-white">
      <div className="flex min-h-[300px] flex-col items-center md:flex-row">
        <div className="z-10 w-full px-8 py-10 text-center md:w-[42%] md:px-20 md:text-left">
          <h1 className="josefin-heading whitespace-nowrap text-3xl font-semibold leading-tight text-black md:text-5xl">
            Browse Study Sessions
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-xl leading-8 text-gray-600 md:mx-0">
            Find a study session that fits your goals and join a community of
            learners like you.
          </p>
        </div>

        <div className="w-full overflow-hidden md:w-[58%]">
          <img
            src={heroImage}
            alt="Students studying together"
            className="-translate-x-25 h-[260px] w-[130%] max-w-none object-contain md:h-[330px] md:w-full md:translate-x-0 md:object-cover md:object-center"
          />
        </div>
      </div>
    </section>
  );
}
