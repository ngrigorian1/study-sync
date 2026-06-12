import { useState } from "react";
import { createReview } from "../../api/reviews";
import type { Review, ReviewApiError } from "../../api/reviews";
import { getToken } from "../../auth/storage";

type Props = {
  open: boolean;
  onClose: () => void;
  userId: number;
  onSubmitted: (review: Review) => void;
};

const inputClass =
  "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-ss-purple";

export default function LeaveReviewModal({
  open,
  onClose,
  userId,
  onSubmitted,
}: Props) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function resetForm() {
    setRating(0);
    setComment("");
    setGeneralError(null);
    setFieldErrors({});
  }

  function handleClose() {
    resetForm();
    onClose();
  }

  async function handleSubmit() {
    setGeneralError(null);
    setFieldErrors({});

    if (rating < 1) {
      setFieldErrors({ rating: "Please select a rating." });
      return;
    }

    if (!comment.trim()) {
      setFieldErrors({ comment: "Comment is required." });
      return;
    }

    const token = getToken();
    if (!token) {
      setGeneralError("You must be logged in to leave a review.");
      return;
    }

    setSubmitting(true);
    try {
      const review = await createReview(token, userId, {
        rating,
        comment: comment.trim(),
      });
      onSubmitted(review);
      handleClose();
    } catch (err) {
      if (err instanceof Error && "fieldErrors" in err) {
        const apiErr = err as ReviewApiError;
        setFieldErrors(apiErr.fieldErrors);
        setGeneralError(apiErr.message);
      } else {
        setGeneralError("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Leave A Review
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-col gap-4 px-6 py-4">
          {generalError && (
            <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
              {generalError}
            </p>
          )}

          {/* Rating picker */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600">
              Rating *
            </label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`text-2xl ${
                    star <= rating ? "text-yellow-500" : "text-gray-300"
                  }`}
                  aria-label={`Rate ${star} stars`}
                >
                  ★
                </button>
              ))}
            </div>
            {fieldErrors.rating && (
              <p className="text-xs text-red-500">{fieldErrors.rating}</p>
            )}
          </div>

          {/* Comment */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600">
              Comment *
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience studying with this person..."
              rows={4}
              maxLength={500}
              className={inputClass}
            />
            {fieldErrors.comment && (
              <p className="text-xs text-red-500">{fieldErrors.comment}</p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 px-6 py-4">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full rounded-lg bg-ss-purple py-2 text-sm font-medium text-white hover:bg-purple-600 disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </div>
    </div>
  );
}
