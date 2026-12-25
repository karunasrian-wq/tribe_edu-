import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { LogOut, Menu, Search, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import useCourses from "../utils/useCourses";

const links = [
  ["/courses", "Courses"],
  ["/library", "Study Materials"],
  ["/quizzes", "Practice Tests"],
  ["/tutor", "AI Smart Tutor"],
  ["/exams", "Exam Centre"]
];

export default function Layout() {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const { pathname, search } = useLocation();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { courses } = useCourses();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const categories = [...new Set(courses.map((course) => course.category).filter(Boolean))];

  useEffect(() => {
    setMenuOpen(false);
    setQuery(pathname === "/courses" ? params.get("q") || "" : "");
    window.scrollTo(0, 0);
  }, [pathname, search]);

  const submitSearch = (event) => {
    event.preventDefault();
    const value = query.trim();
    navigate(value ? `/courses?q=${encodeURIComponent(value)}` : "/courses");
  };

  return (
    <div className="app-shell mk-shell">
      <header className="mk-header">
        <div className="mk-bar">
          <button
            type="button"
            className="mk-menu-button"
            aria-label={t("Menu")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <Link to="/" className="mk-logo">
            <span>E</span> EDU TRIBE
          </Link>

          <form className="mk-search" role="search" onSubmit={submitSearch}>
            <button type="submit" aria-label={t("Search")}><Search size={18} /></button>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("Search for anything")}
              aria-label={t("Search for anything")}
            />
          </form>

          <nav className={`mk-nav${menuOpen ? " open" : ""}`}>
            {links.map(([to, label]) => (
              <NavLink key={to} to={to}>{t(label)}</NavLink>
            ))}
          </nav>

          <div className="mk-actions">
            <LanguageSwitcher />
            {user ? (
              <>
                <span className="mk-avatar" title={user.name}>{user.name?.[0]?.toUpperCase()}</span>
                <button type="button" className="mk-icon" title={t("Log out")} aria-label={t("Log out")} onClick={logout}>
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="mk-button outline">{t("Log in")}</Link>
                <Link to="/register" className="mk-button">{t("Sign up")}</Link>
              </>
            )}
          </div>
        </div>

        {categories.length > 0 && (
          <div className="mk-categories">
            {categories.map((category) => (
              <Link key={category} to={`/courses?category=${encodeURIComponent(category)}`}>
                {t(category)}
              </Link>
            ))}
          </div>
        )}
      </header>

      <main className="mk-main">
        <div className="page-wrap"><Outlet /></div>
      </main>

      <footer className="mk-footer">
        <div>
          <Link to="/" className="mk-logo"><span>E</span> EDU TRIBE</Link>
          <p>{t("One Platform. Unlimited Learning.")}</p>
        </div>
        <nav>
          {links.map(([to, label]) => <Link key={to} to={to}>{t(label)}</Link>)}
        </nav>
        <small>© {new Date().getFullYear()} EDU TRIBE</small>
      </footer>
    </div>
  );
}
