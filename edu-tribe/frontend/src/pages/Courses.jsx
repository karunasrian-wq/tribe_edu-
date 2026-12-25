import { useSearchParams } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import CourseCard, { languageLabel } from "../components/CourseCard";
import useCourses from "../utils/useCourses";

const filters = [
  ["category", "Category", (course) => course.category],
  ["level", "Class / level", (course) => course.classLevel || course.level],
  ["language", "Language", (course) => course.language]
];

export default function Courses() {
  const { t } = useLanguage();
  const [params, setParams] = useSearchParams();
  const { courses, loading, failed } = useCourses();
  const query = (params.get("q") || "").trim().toLowerCase();
  const sort = params.get("sort") || "newest";

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const results = courses.filter((course) =>
    `${course.title} ${course.subject} ${course.category} ${course.description}`.toLowerCase().includes(query) &&
    filters.every(([key, , read]) => !params.get(key) || read(course) === params.get(key))
  );
  if (sort === "title") results.sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div>
      <h1 className="mk-title">
        {query
          ? t("Results for “{query}”", { query: params.get("q") })
          : t("All courses")}
      </h1>

      <div className="mk-catalog">
        <aside className="mk-filters">
          {filters.map(([key, label, read]) => (
            <fieldset key={key}>
              <legend>{t(label)}</legend>
              {["", ...new Set(courses.map(read).filter(Boolean))].map((value) => (
                <label key={value}>
                  <input
                    type="radio"
                    name={key}
                    checked={(params.get(key) || "") === value}
                    onChange={() => setParam(key, value)}
                  />
                  {t(!value ? "All" : key === "language" ? languageLabel(value) : value)}
                </label>
              ))}
            </fieldset>
          ))}
        </aside>

        <div>
          <div className="mk-results-bar">
            <label>
              {t("Sort by")}
              <select value={sort} onChange={(event) => setParam("sort", event.target.value)}>
                <option value="newest">{t("Newest")}</option>
                <option value="title">{t("Title A–Z")}</option>
              </select>
            </label>
            {params.size > 0 && (
              <button type="button" onClick={() => setParams({})}>{t("Clear filters")}</button>
            )}
            <span>{t("Courses")}: {results.length}</span>
          </div>

          {loading && <p className="mk-muted">{t("Loading courses...")}</p>}
          {failed && <p className="notice">{t("Could not load courses. Please try again shortly.")}</p>}
          <div className="mk-grid">
            {results.map((course) => <CourseCard key={course._id} course={course} />)}
          </div>
          {!loading && !failed && !results.length && (
            <div className="empty-state">{t("No courses match your search.")}</div>
          )}
        </div>
      </div>
    </div>
  );
}
