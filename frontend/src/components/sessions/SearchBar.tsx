type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="relative flex-1">
      <img
        src="/search.svg"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40"
        alt="Magnifying glass icon"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by course, subject, topic, or keyword"
        className="w-full border border-gray-300 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-ss-purple"
      />
    </div>
  );
}
