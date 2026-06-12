import profileBanner from "../../assets/profile-banner.png";

export default function ProfileBanner() {
  return (
    <section className="w-full bg-white">
      <img
        src={profileBanner}
        alt="Profile banner"
        className="h-[290px] w-full object-cover object-center"
      />
    </section>
  );
}