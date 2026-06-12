import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  fetchSessionMembers,
  type SessionMember,
} from "../../api/sessions";

type Props = {
  sessionId: number;
  onClose: () => void;
};

export default function SessionMembersModal({ sessionId, onClose }: Props) {
  const [members, setMembers] = useState<SessionMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMembers() {
      try {
        const data = await fetchSessionMembers(sessionId);
        setMembers(data);
      } catch {
        setMembers([]);
      } finally {
        setLoading(false);
      }
    }

    loadMembers();
  }, [sessionId]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-black">Session Members</h2>

          <button
            onClick={onClose}
            className="text-2xl text-gray-500 hover:text-black"
          >
            ×
          </button>
        </div>

        {loading && (
          <p className="text-sm text-gray-500">Loading members...</p>
        )}

        {!loading && members.length === 0 && (
          <p className="text-sm text-gray-500">No members found.</p>
        )}

        {!loading && members.length > 0 && (
          <div className="flex flex-col gap-2">
            {members.map((member) => (
              <Link
                key={member.user_id}
                to={`/profile/${member.user_id}`}
                onClick={onClose}
                className="rounded-md p-2 font-medium text-ss-purple hover:bg-purple-50"
              >
                {member.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}