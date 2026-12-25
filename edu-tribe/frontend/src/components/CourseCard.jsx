import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

// Cover art is drawn from the subject, so no image uploads are needed.
const covers = [
  ["#0b1738", "#1f6feb"],
  ["#064e5b", "#00bfce"],
  ["#3b1d6e", "#8b5cf6"],
  ["#7a2e0e", "#f59e0b"],
  ["#14532d", "#22c55e"]
];

export const languageLabel = (code) =>
  code === "both" ? "Telugu + English" : code === "te" ? "Telugu" : "English";

export default function CourseCard({ course }) {
  const { t } = useLanguage();
  const name = course.subject || course.title || "";
  const seed = [...name].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
  const [from, to] = covers[seed % covers.length];

  return (
    <Link to={`/courses/${course._id}`} className="mk-card">
      <div
        className="mk-cover"
        style={course.thumbnail
          ? { backgroundImage: `url(${JSON.stringify(course.thumbnail)})` }
          : { background: `linear-gradient(135deg, ${from}, ${to})` }}
      >
        {!course.thumbnail && <span>{name}</span>}
      </div>
      <h3>{course.title}</h3>
      <p className="mk-card-author">{course.instructor?.name || "EDU TRIBE"}</p>
      <p className="mk-card-meta">
        {t(course.classLevel || course.level || "All levels")} · {t(languageLabel(course.language))}
      </p>
      <span className="mk-tag">{t(course.category)}</span>
    </Link>
  );
}
