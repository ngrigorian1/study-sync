import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchUserReviews } from "../../api/reviews";
import type { Review } from "../../api/reviews";
import { getToken, getUser } from "../../auth/storage";
import ReviewCard from "./ReviewCard";
import LeaveReviewModal from "./LeaveReviewModal";

type Props = {
  userId: number;
};
 
const PAGE_SIZE = 4;

export default function ReviewsSection({ userId }: Props) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [loadedUserId, setLoadedUserId] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [hasReviewed, setHasReviewed] = useState(false);

  const navigate = useNavigate();
  const isOwnProfile = getUser()?.id === userId;
  const showReviewButton = !isOwnProfile;
  const loading = loadedUserId !== userId;

  const totalPages = Math.ceil(reviews.length / PAGE_SIZE) || 1;
  const visible = reviews.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  useEffect(() => {
    let cancelled = false;

    fetchUserReviews(userId)
      .then((data) => {
        if (!cancelled) {
          const currentUserId = getUser()?.id;
          const alreadyReviewed =
            currentUserId != null &&
            data.some((review) => review.reviewer_id === currentUserId);

          setReviews(data);
          setError(null);
          setPage(0);
          setHasReviewed(alreadyReviewed);
          setLoadedUserId(userId);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Failed to load reviews.");
          setLoadedUserId(userId);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  function handleLeaveReviewClick() {
    if (!getToken()) {
      navigate("/signup");
      return;
    }
    setModalOpen(true);
  }

  function handleReviewSubmitted(review: Review) {
    setReviews((prev) => [review, ...prev]);
    setPage(0);
    setHasReviewed(true);
    setModalOpen(false);
  }

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/purple-star.svg" alt="" className="h-5 w-5" />
          <h2 className="text-lg font-semibold text-gray-900">Reviews</h2>
        </div>
        {showReviewButton &&
          (hasReviewed ? (
            <button
              type="button"
              disabled
              className="cursor-default rounded-lg border border-gray-300 bg-gray-100 px-4 py-1.5 text-sm font-medium text-gray-500"
            >
              Review Submitted
            </button>
          ) : (
            <button
              type="button"
              onClick={handleLeaveReviewClick}
              className="rounded-lg border border-ss-purple px-4 py-1.5 text-sm font-medium text-ss-purple hover:bg-purple-50"
            >
              Leave A Review
            </button>
          ))}
      </div>

      {loading && <p className="text-sm text-gray-500">Loading reviews...</p>}
      {error && !loading && <p className="text-sm text-red-500">{error}</p>}

      {!loading && !error && reviews.length === 0 && (
        <p className="text-sm text-gray-500">No reviews yet.</p>
      )}

      {!loading && !error && reviews.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {visible.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          {reviews.length > PAGE_SIZE && (
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setPage((p) => p - 1)}
                disabled={page === 0}
                className="disabled:opacity-40"
              >
                <img
                  src="/left-arrow.svg"
                  alt=""
                  className="h-[30px] w-[30px]"
                />
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= totalPages - 1}
                className="disabled:opacity-40"
              >
                <img
                  src="/right-arrow.svg"
                  alt=""
                  className="h-[30px] w-[30px]"
                />
              </button>
            </div>
          )}
        </>
      )}

      <LeaveReviewModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        userId={userId}
        onSubmitted={handleReviewSubmitted}
      />
    </section>
  );
}
