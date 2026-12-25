import { useState } from "react";
import { Link } from "react-router-dom";
import { BrainCircuit, ClipboardCheck, GraduationCap, Library } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import CourseCard from "../components/CourseCard";
import useCourses from "../utils/useCourses";

const features = [
  ["/library", Library, "Study Materials", "Class-wise textbooks, PDFs and video resources."],
  ["/quizzes", ClipboardCheck, "Practice Tests", "Test your understanding and learn from every attempt."],
  ["/tutor", BrainCircuit, "AI Smart Tutor", "Ask a question in Telugu or English."],
  ["/exams", GraduationCap, "Exam Centre", "Take subject exams and track your marks."]
];

export default function Dashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const { courses, loading, failed } = useCourses();
  const [tab, setTab] = useState("");
  const categories = [...new Set(courses.map((course) => course.category).filter(Boolean))];
  const shown = courses.filter((course) => !tab || course.category === tab).slice(0, 8);

  return (
    <div className="mk-home">
      {user && (
        <div className="mk-welcome">
          <span className="mk-avatar large">{user.name?.[0]?.toUpperCase()}</span>
          <div>
            <h2>{t("Good to see you, {name}", { name: user.name?.split(" ")[0] || t("Learner") })}</h2>
            <p>{t(user.classLevel || "Every lesson is a step towards the future you imagine.")}</p>
          </div>
        </div>
      )}

      <section className="mk-hero">
        <div className="mk-hero-card">
          <h1>{t("Learn without limits")}</h1>
          <p>{t("Courses, practice tests and an AI tutor in Telugu and English, built for school, college and competitive exams.")}</p>
          <Link className="mk-button" to={user ? "/courses" : "/register"}>
            {t(user ? "Explore courses" : "Start learning free")}
          </Link>
        </div>
      </section>

      <section>
        <h2 className="mk-title">{t("What to learn next")}</h2>
        {loading && <p className="mk-muted">{t("Loading courses...")}</p>}
        {failed && <p className="notice">{t("Could not load courses. Please try again shortly.")}</p>}
        <div className="mk-tabs" role="tablist">
          {categories.length > 0 && ["", ...categories].map((category) => (
            <button
              type="button"
              role="tab"
              aria-selected={category === tab}
              key={category}
              onClick={() => setTab(category)}
            >
              {t(category || "All")}
            </button>
          ))}
        </div>
        <div className="mk-grid">
          {shown.map((course) => <CourseCard key={course._id} course={course} />)}
        </div>
        {courses.length > 0 && (
          <Link className="mk-button outline mk-more" to={tab ? `/courses?category=${encodeURIComponent(tab)}` : "/courses"}>
            {t("Show all courses")}
          </Link>
        )}
      </section>

      <section>
        <h2 className="mk-title">{t("Everything you need to study")}</h2>
        <div className="mk-features">
          {features.map(([to, Icon, title, text]) => (
            <Link to={to} key={to}>
              <Icon size={28} />
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
