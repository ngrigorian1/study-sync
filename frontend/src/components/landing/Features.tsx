import gradHatIcon from "../../assets/gradHat.png";
import calendarIcon from "../../assets/calendar.png";
import laptopIcon from "../../assets/laptop.png";
import profilesIcon from "../../assets/profiles.png";

const features = [
  {
    title: "Course-based groups",
    description: "Find students working on the same class as you.",
    icon: gradHatIcon,
    cardClass: "border-[#D9B6F5] bg-[#FBF4FF]",
    iconClass: "h-16 w-16",
  },
  {
    title: "Flexible scheduling",
    description: "Join sessions that match your availability, day or night.",
    icon: calendarIcon,
    cardClass: "border-[#B8EBCB] bg-[#F0FFF7]",
    iconClass: "h-16 w-16",
  },
  {
    title: "In-person or online",
    description: "Choose on-campus meetups or virtual sessions.",
    icon: laptopIcon,
    cardClass: "border-[#7D9BFF] bg-[#EEF3FF]",
    iconClass: "h-16 w-16",
  },
  {
    title: "Personalized Profiles",
    description: "See study preferences and goals before joining a group.",
    icon: profilesIcon,
    cardClass: "border-[#FFDCA8] bg-[#FFF9EF]",
    iconClass: "h-16 w-16",
  },
];

export default function Features() {
  return (
    <section
      className="w-full bg-white px-6 pb-16 pt-6 md:px-16 md:pb-20 md:pt-10"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="josefin-heading text-4xl font-semibold leading-tight text-black md:text-5xl">
            Find sessions that{" "}
            <span className="text-ss-purple">fit you.</span>
          </h2>

          <p className="mt-3 text-sm text-gray-500 md:text-base">
            Filter by class, availability, location, group size, and study
            goals.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`rounded-2xl border p-6 text-left ${feature.cardClass}`}
            >
              <img
                src={feature.icon}
                alt=""
                className={`${feature.iconClass} mb-8 object-contain`}
              />

              <h3 className="text-lg font-bold text-black">
                {feature.title}
              </h3>

              <p className="mt-2 text-base leading-7 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}