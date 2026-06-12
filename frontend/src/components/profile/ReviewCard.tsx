import type { Review } from "../../api/reviews";
import StarRating from "./StarRating";

type Props = {
  review: Review;
};

function formatReviewDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function ReviewCard({ review }: Props) {
  const { reviewer_name, rating, comment, created_at } = review;

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-gray-200 p-4">
      {/*open quote, name, date row */}
      <div className="flex items-start gap-2">
        <img src="/open-quotation.svg" alt="" className="h-8 w-8 shrink-0" />
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-semibold text-gray-900">{reviewer_name}</span>
          <span className="text-sm text-gray-500">
            {formatReviewDate(created_at)}
          </span>
        </div>
      </div>

      {/* comment */}
      <p className="text-sm italic text-gray-800 leading-relaxed">{comment}</p>

      {/* bottom row with stars and close quote */}
      <div className="flex items-center justify-between mt-auto">
        <StarRating rating={rating} />
        <img src="/close-quotation.svg" alt="" className="h-5 w-5 shrink-0" />
      </div>
    </div>
  );
}
