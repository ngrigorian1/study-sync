type ViewMode = "all" | "popular" | "recommended";
type LocationFilter = "in_person" | "virtual" | "";

type Props = {
  view: ViewMode;
  locationFilter: LocationFilter;
  onViewChange: (view: ViewMode) => void;
  onLocationChange: (loc: LocationFilter) => void;
};

const viewPills: { label: string; value: ViewMode }[] = [
  { label: "All", value: "all" },
  { label: "Popular", value: "popular" },
  { label: "Recommended", value: "recommended" },
];

const locationPills: { label: string; value: "in_person" | "virtual" }[] = [
  { label: "Virtual", value: "virtual" },
  { label: "In-Person", value: "in_person" },
];

export default function FilterBar({
  view,
  locationFilter,
  onViewChange,
  onLocationChange,
}: Props) {
  function handleLocationClick(value: "in_person" | "virtual") {
    // clicking the active one toggles it off
    onLocationChange(locationFilter === value ? "" : value);
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {viewPills.map((pill) => (
        <button
          key={pill.value}
          onClick={() => onViewChange(pill.value)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
            view === pill.value
              ? "bg-ss-purple text-white border-ss-purple"
              : "bg-white text-gray-600 border-gray-300 hover:border-ss-purple hover:text-ss-purple"
          }`}
        >
          {pill.label}
        </button>
      ))}

      <div className="w-px h-5 bg-gray-300 mx-1" />

      {locationPills.map((pill) => (
        <button
          key={pill.value}
          onClick={() => handleLocationClick(pill.value)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
            locationFilter === pill.value
              ? "bg-ss-purple text-white border-ss-purple"
              : "bg-white text-gray-600 border-gray-300 hover:border-ss-purple hover:text-ss-purple"
          }`}
        >
          {pill.label}
        </button>
      ))}
    </div>
  );
}
