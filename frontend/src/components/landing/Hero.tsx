import { Link } from "react-router-dom";
import heroDesktop from "../../assets/hero-desktop.png";
import heroMobile from "../../assets/hero-mobile.png";

export default function Hero() {
  return (
    <section className="w-full overflow-hidden bg-white px-6 pt-8 pb-10 md:px-0 md:pt-2 md:pb-12">
      <div className="flex w-full flex-col md:flex-row md:items-center">
        <div className="z-10 w-full text-left md:w-[34%] md:pl-24">
          <h1 className="josefin-heading text-[3.7rem] font-semibold leading-[0.95] tracking-tight text-black md:text-6xl md:leading-[1.05]">
            Study better,
            <br />
            <span className="text-[#5AB379]">together.</span>
          </h1>

          <p className="mt-6 max-w-[610px] font-inter text-[1.15rem] leading-[1.8] text-gray-600 md:mt-3 md:max-w-md md:text-base md:leading-7">
            Join study sessions, meet classmates in your courses, and build
            groups that match your schedule and study style.
          </p>

          <div className="mt-7 flex justify-start gap-4 md:mt-6 md:gap-3">
            <Link
              to="/sessions"
              className="rounded-full border border-[#5AB379] px-7 py-3 text-center font-semibold text-[#5AB379] transition hover:bg-[#5AB379] hover:text-white md:px-8"
            >
              Browse Sessions
            </Link>

            <Link
              to="/signup"
              className="rounded-full bg-ss-purple px-8 py-3 text-center font-semibold text-white transition hover:bg-purple-600"
            >
              Sign Up
            </Link>
          </div>
        </div>

        <div className="-mt-48 flex w-full justify-end overflow-hidden md:mt-0 md:w-[66%] md:justify-end md:overflow-visible">
          <picture className="w-full">
            <source media="(min-width: 768px)" srcSet={heroDesktop} />
            <img
              src={heroMobile}
              alt="Students studying together"
              className="ml-auto w-[135%] max-w-none object-contain md:w-full md:scale-110 md:origin-right"
            />
          </picture>
        </div>
      </div>
    </section>
  );
}
