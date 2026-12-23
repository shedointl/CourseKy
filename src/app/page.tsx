import { courses } from "@/lib/courses";

export default function Home() {
  return (
    <main>
      <header className="header">
        <a className="brand" href="/" aria-label="CourseKy home">
          <span className="brand-mark">C</span>
          <span>CourseKy</span>
        </a>
        <nav aria-label="Primary navigation">
          <a className="active" href="/">Dashboard</a>
          <a href="#courses">My Courses</a>
          <a href="#explore">Explore</a>
        </nav>
        <div className="profile">
          <span className="notification" aria-label="Notifications">3</span>
          <div className="avatar">AO</div>
        </div>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">Monday, 23 December</p>
          <h1>Welcome back, Alex</h1>
          <p>Ready to continue your learning journey?</p>
        </div>
        <button type="button" className="primary-button">Explore courses</button>
      </section>

      <section className="stats" aria-label="Learning statistics">
        <article>
          <span className="stat-icon purple">▥</span>
          <div><strong>6</strong><small>Courses in progress</small></div>
        </article>
        <article>
          <span className="stat-icon orange">◷</span>
          <div><strong>24h</strong><small>Learning time</small></div>
        </article>
        <article>
          <span className="stat-icon green">✓</span>
          <div><strong>12</strong><small>Courses completed</small></div>
        </article>
      </section>

      <section className="courses" id="courses">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Keep learning</p>
            <h2>Continue learning</h2>
          </div>
          <a href="#explore">View all courses →</a>
        </div>

        <div className="course-grid">
          {courses.slice(0, 3).map((course, index) => (
            <article className="course-card" key={course.id}>
              <div className={`course-cover cover-${index + 1}`}>
                <span>{course.category}</span>
              </div>
              <div className="course-body">
                <p className="course-level">{course.level} · {course.duration}</p>
                <h3>{course.title}</h3>
                <p className="course-description">{course.description}</p>
                <div className="progress-label">
                  <span>{course.progress}% complete</span>
                  <span>{course.lessons} lessons</span>
                </div>
                <div className="progress-track">
                  <div style={{ width: `${course.progress}%` }} />
                </div>
                <button type="button">Continue course <span>→</span></button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
