import type { Session } from "../../api/sessions";

type Props = {
  session: Session;
  onJoin?: (sessionId: number) => void;
  joinLoading?: boolean;
  onViewMembers?: (sessionId: number) => void;
};

export default function SessionCard({
  session,
  onJoin,
  joinLoading,
  onViewMembers,
}: Props) {
  const {
    title,
    course,
    date,
    start_time,
    end_time,
    location_type,
    host_name,
    current_members,
    max_members,
    is_full,
    user_has_joined,
    avg_member_rating,
  } = session;

  const formattedDate = new Date(date + "T00:00:00").toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    },
  );

  function formatTime(t: string) {
    const [h, m] = t.split(":").map(Number);
    const ampm = h >= 12 ? "PM" : "AM";
    const hour = h % 12 || 12;
    return `${hour}:${m.toString().padStart(2, "0")} ${ampm}`;
  }

  let joinLabel = "Join";
  let joinStyle = "bg-ss-green hover:bg-green-600 text-white";
  let joinDisabled = false;

  if (joinLoading) {
    joinLabel = "Joining...";
    joinStyle = "bg-gray-300 text-gray-500 cursor-not-allowed";
    joinDisabled = true;
  } else if (user_has_joined) {
    joinLabel = "Joined";
    joinStyle = "bg-green-800 text-white cursor-default";
    joinDisabled = true;
  } else if (is_full) {
    joinLabel = "Full";
    joinStyle = "bg-gray-300 text-gray-500 cursor-not-allowed";
    joinDisabled = true;
  }

  return (
    <div
      onClick={() => onViewMembers?.(session.id)}
      className="flex cursor-pointer flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md"
    >
      <div className="flex justify-end">
        {avg_member_rating !== null ? (
          <span className="flex items-center gap-1 text-sm font-medium text-yellow-500">
            ★ {avg_member_rating.toFixed(1)}
          </span>
        ) : (
          <span className="text-sm text-gray-400">★ —</span>
        )}
      </div>

      <div>
        <p className="font-semibold leading-snug text-gray-900">{title}</p>
        <p className="mt-0.5 text-sm text-gray-500">{course}</p>
      </div>

      <div className="flex flex-col gap-1 text-sm text-gray-600">
        <span className="flex items-center gap-1.5">
          <img src="/calendar.svg" className="h-4 w-4" alt="" />
          {formattedDate}
        </span>
        <span className="flex items-center gap-1.5">
          <img src="/time.svg" className="h-4 w-4" alt="" />
          {formatTime(start_time)} – {formatTime(end_time)}
        </span>
        <span className="flex items-center gap-1.5">
          <img src="/location-pin.svg" className="h-4 w-4" alt="" />
          {location_type === "virtual" ? "Virtual" : "In-Person"}
        </span>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-3">
        <div>
          <p className="text-xs text-gray-400">Host</p>
          <p className="text-sm font-medium text-gray-700">{host_name}</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">
            {current_members}/{max_members} members
          </span>

          <button
            disabled={joinDisabled}
            onClick={(e) => {
              e.stopPropagation();
              onJoin?.(session.id);
            }}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${joinStyle}`}
          >
            {joinLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
