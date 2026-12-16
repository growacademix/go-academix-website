/** Formats a "YYYY-MM-DD" date as written, the same in every time zone (so pre-rendered pages match the visitor's browser). */
export const formatPostDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
