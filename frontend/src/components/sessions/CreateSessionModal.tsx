import { useEffect, useState } from "react";
import { fetchCourses } from "../../api/courses";
import type { Course } from "../../api/courses";
import { createSession } from "../../api/sessions";
import type {
  Session,
  SessionApiError,
  CreateSessionPayload,
} from "../../api/sessions";
import { getToken } from "../../auth/storage";

type Props = {
  open: boolean;
  onClose: () => void;
  onCreated: (session: Session) => void;
};

const inputClass =
  "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-ss-purple";

export default function CreateSessionModal({
  open,
  onClose,
  onCreated,
}: Props) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [isNewCourse, setIsNewCourse] = useState(false);
  const [newCourseCode, setNewCourseCode] = useState("");
  const [courseName, setCourseName] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [locationType, setLocationType] = useState<"in_person" | "virtual">(
    "in_person",
  );
  const [location, setLocation] = useState("");
  const [virtualLink, setVirtualLink] = useState("");
  const [maxMembers, setMaxMembers] = useState("8");

  const [submitting, setSubmitting] = useState(false);
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const today = new Date().toISOString().split("T")[0];

  function resetForm() {
    setTitle("");
    setSelectedCourse("");
    setIsNewCourse(false);
    setNewCourseCode("");
    setCourseName("");
    setSubject("");
    setDescription("");
    setDate("");
    setStartTime("");
    setEndTime("");
    setLocationType("in_person");
    setLocation("");
    setVirtualLink("");
    setMaxMembers("8");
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

    const token = getToken();
    if (!token) {
      setGeneralError("You must be logged in to create a session.");
      return;
    }

    const course = isNewCourse
      ? newCourseCode.trim().toUpperCase()
      : selectedCourse;

    if (!course) {
      setFieldErrors({ course: "Please select or enter a course." });
      return;
    }

    if (isNewCourse && (!courseName.trim() || !subject.trim())) {
      const errors: Record<string, string> = {};
      if (!courseName.trim()) errors.course_name = "Course name is required.";
      if (!subject.trim()) errors.subject = "Subject is required.";
      setFieldErrors(errors);
      return;
    }

    const payload: CreateSessionPayload = {
      title: title.trim(),
      course,
      description: description.trim(),
      date,
      start_time: startTime,
      end_time: endTime,
      location_type: locationType,
      max_members: Number(maxMembers),
    };

    if (locationType === "in_person") {
      payload.location = location.trim();
    } else {
      payload.virtual_link = virtualLink.trim();
    }

    if (isNewCourse) {
      payload.course_name = courseName.trim();
      payload.subject = subject.trim();
    }

    setSubmitting(true);
    try {
      const session = await createSession(token, payload);
      onCreated(session);
      handleClose();
    } catch (err) {
      if (err instanceof Error && "fieldErrors" in err) {
        const apiErr = err as SessionApiError;
        setFieldErrors(apiErr.fieldErrors);
        setGeneralError(apiErr.message);
      } else {
        setGeneralError("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  // Load courses when modal opens
  useEffect(() => {
    if (!open) return;

    setCoursesLoading(true);
    fetchCourses()
      .then(setCourses)
      .catch(() => setGeneralError("Failed to load courses."))
      .finally(() => setCoursesLoading(false));
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={handleClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Create Study Session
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

          {/* Title */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600">Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="CS141 Midterm Review"
              className={inputClass}
            />
            {fieldErrors.title && (
              <p className="text-xs text-red-500">{fieldErrors.title}</p>
            )}
          </div>

          {/* Course — dropdown OR new course fields */}
          {!isNewCourse ? (
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600">
                Course *
              </label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                disabled={coursesLoading}
                className={inputClass}
              >
                <option value="">
                  {coursesLoading ? "Loading courses..." : "Select a course"}
                </option>
                {courses.map((c) => (
                  <option key={c.course_code} value={c.course_code}>
                    {c.course_code}
                  </option>
                ))}
              </select>
              {fieldErrors.course && (
                <p className="text-xs text-red-500">{fieldErrors.course}</p>
              )}
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-gray-600">
                  Course code *
                </label>
                <input
                  type="text"
                  value={newCourseCode}
                  onChange={(e) => setNewCourseCode(e.target.value)}
                  placeholder="CS141"
                  className={inputClass}
                />
                {fieldErrors.course && (
                  <p className="text-xs text-red-500">{fieldErrors.course}</p>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-gray-600">
                  Course name *
                </label>
                <input
                  type="text"
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  placeholder="Data Structures and Algorithms"
                  className={inputClass}
                />
                {fieldErrors.course_name && (
                  <p className="text-xs text-red-500">
                    {fieldErrors.course_name}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-gray-600">
                  Subject *
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Computer Science"
                  className={inputClass}
                />
                {fieldErrors.subject && (
                  <p className="text-xs text-red-500">{fieldErrors.subject}</p>
                )}
              </div>
            </>
          )}

          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={isNewCourse}
              onChange={(e) => {
                setIsNewCourse(e.target.checked);
                setSelectedCourse("");
                setNewCourseCode("");
                setCourseName("");
                setSubject("");
                setFieldErrors({});
              }}
            />
            This course isn't listed
          </label>

          {/* Description */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What will you be studying?"
              rows={3}
              className={inputClass}
            />
          </div>

          {/* Date */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600">Date *</label>
            <input
              type="date"
              value={date}
              min={today}
              onChange={(e) => setDate(e.target.value)}
              className={inputClass}
            />
            {fieldErrors.date && (
              <p className="text-xs text-red-500">{fieldErrors.date}</p>
            )}
          </div>

          {/* Start / End time */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600">
                Start time *
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className={inputClass}
              />
              {fieldErrors.start_time && (
                <p className="text-xs text-red-500">{fieldErrors.start_time}</p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600">
                End time *
              </label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className={inputClass}
              />
              {fieldErrors.end_time && (
                <p className="text-xs text-red-500">{fieldErrors.end_time}</p>
              )}
            </div>
          </div>

          {/* Location type */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600">
              Location type *
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="radio"
                  name="locationType"
                  checked={locationType === "in_person"}
                  onChange={() => setLocationType("in_person")}
                />
                In-Person
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="radio"
                  name="locationType"
                  checked={locationType === "virtual"}
                  onChange={() => setLocationType("virtual")}
                />
                Virtual
              </label>
            </div>
          </div>

          {/* Location OR virtual link — conditional */}
          {locationType === "in_person" ? (
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600">
                Location *
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="WCH 143"
                className={inputClass}
              />
              {fieldErrors.location && (
                <p className="text-xs text-red-500">{fieldErrors.location}</p>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600">
                Virtual link *
              </label>
              <input
                type="url"
                value={virtualLink}
                onChange={(e) => setVirtualLink(e.target.value)}
                placeholder="https://meet.google.com/..."
                className={inputClass}
              />
              {fieldErrors.virtual_link && (
                <p className="text-xs text-red-500">
                  {fieldErrors.virtual_link}
                </p>
              )}
            </div>
          )}

          {/* Max members */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600">
              Max members *
            </label>
            <input
              type="number"
              min={2}
              value={maxMembers}
              onChange={(e) => setMaxMembers(e.target.value)}
              className={inputClass}
            />
            {fieldErrors.max_members && (
              <p className="text-xs text-red-500">{fieldErrors.max_members}</p>
            )}
          </div>
        </div>

        {/* Footer — submit wired in Step 6c */}
        <div className="flex gap-3 border-t border-gray-100 px-6 py-4">
          <button
            type="button"
            onClick={handleClose}
            className="flex-1 rounded-lg border border-gray-300 py-2 text-sm text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="flex-1 rounded-lg bg-ss-purple py-2 text-sm font-medium text-white hover:bg-purple-600 disabled:opacity-60"
          >
            {submitting ? "Creating..." : "Create Session"}
          </button>
        </div>
      </div>
    </div>
  );
}
