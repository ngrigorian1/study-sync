import { Link } from "react-router-dom";
import heroDesktop from "../../assets/hero-desktop.png";
import heroMobile from "../../assets/hero-mobile.png";

export default function Hero() {
  return (
    <section className="w-full overflow-hidden bg-white px-6 pt-2 pb-10 md:px-0 md:pt-4 md:pb-12">
      <div className="flex w-full flex-col items-center md:flex-row md:items-center">
        <div className="z-10 text-center md:w-[34%] md:pl-24 md:text-left md:-mt-8">
          <h1 className="josefin-heading text-5xl font-semibold leading-[1.15] tracking-tight text-black md:text-6xl">
            <strong>Study better,</strong>
            <br />
            <span className="text-ss-green">together.</span>
          </h1>

          <p className="mt-2 max-w-sm font-inter text-lg leading-8 text-gray-600">
            Join study sessions, meet classmates in your courses, and build
            groups that match your schedule and study style.
          </p>

          <div className="mt-6 flex justify-center gap-3 md:justify-start">
            <Link
              to="/sessions"
              className="rounded-full border border-ss-green px-8 py-3 font-semibold text-ss-green transition hover:bg-ss-green hover:text-white">
              Browse Sessions
            </Link>

            <Link
              to="/signup"
              className="rounded-full bg-ss-purple px-8 py-3 font-semibold text-white transition hover:bg-purple-600">
              Sign Up
            </Link>
          </div>
        </div>

        <div className="mt-8 flex w-full justify-end md:mt-0 md:w-[66%]">
          <picture className="w-full">
            <source media="(min-width: 768px)" srcSet={heroDesktop} />
            <img
              src={heroMobile}
              alt="Students studying together"
              className="w-full object-contain md:scale-110 md:origin-right"
            />
          </picture>
        </div>
      </div>
    </section>
  );
}