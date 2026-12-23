import { courses } from "@/lib/courses";
import Link from "next/dist/client/link";

export default function LandingPage() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="CourseKy home">
          <span className="brand-mark">C</span>
          <span>CourseKy</span>
        </Link>
        <nav aria-label="Primary navigation">
          <Link href="#courses">Courses</Link>
          <Link href="#features">Why CourseKy</Link>
          <Link href="#about">About</Link>
        </nav>
        <div className="header-actions">
          <Link className="login-link" href="#login">Log in</Link>
          <Link className="header-button" href="#courses">Get started</Link>
        </div>
      </header>

      <section className="landing-hero">
        <div className="hero-copy">
          <p className="eyebrow">Learn without limits</p>
          <h1>Grow your skills,<br /><em>shape your future.</em></h1>
          <p className="hero-description">
            Learn from expert-led courses and build practical skills at your own pace,
            wherever you are.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" href="#courses">Explore courses <span>→</span></Link>
            <Link className="text-button" href="#features">See how it works</Link>
          </div>
          <div className="learner-proof">
            <div className="learner-avatars" aria-hidden="true">
              <span>A</span><span>M</span><span>J</span>
            </div>
            <p><strong>12,000+</strong><br />learners growing every week</p>
          </div>
        </div>

        <div className="hero-visual" aria-label="Course learning preview">
          <div className="purple-orbit orbit-one" />
          <div className="purple-orbit orbit-two" />
          <div className="learning-card">
            <div className="card-top">
              <span>Course in progress</span>
              <span className="card-menu">•••</span>
            </div>
            <div className="lesson-art">
              <span className="play-button">▶</span>
            </div>
            <p className="card-category">Design</p>
            <h2>Product Design Fundamentals</h2>
            <div className="card-progress">
              <span style={{ width: "68%" }} />
            </div>
            <div className="card-progress-label">
              <span>68% complete</span>
              <strong>12 / 18 lessons</strong>
            </div>
          </div>
          <div className="floating-stat">
            <span>✓</span>
            <div><strong>24 courses</strong><small>completed this month</small></div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="CourseKy statistics">
        <p>Trusted by learners at</p>
        <div><strong>NORTHSTAR</strong><strong>Vertex</strong><strong>Layers</strong><strong>PIXEL</strong></div>
      </section>

      <section className="features" id="features">
        <div className="section-heading">
          <p className="eyebrow">A better way to learn</p>
          <h2>Everything you need to keep moving forward</h2>
        </div>
        <div className="feature-grid">
          <article>
            <span className="feature-number">01</span>
            <h3>Expert-led courses</h3>
            <p>Learn practical, job-ready skills from experienced instructors.</p>
          </article>
          <article>
            <span className="feature-number">02</span>
            <h3>Learn at your pace</h3>
            <p>Study around your schedule with lifetime access to every course.</p>
          </article>
          <article>
            <span className="feature-number">03</span>
            <h3>Track real progress</h3>
            <p>Clear milestones and progress tools keep your goals in sight.</p>
          </article>
        </div>
      </section>

      <section className="courses" id="courses">
        <div className="section-heading courses-heading">
          <div>
            <p className="eyebrow">Popular courses</p>
            <h2>Start learning today</h2>
          </div>
          <a href="#courses">View all courses →</a>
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
                <a href="#courses">View course <span>→</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta" id="about">
        <p className="eyebrow">Your next chapter starts here</p>
        <h2>Ready to invest in yourself?</h2>
        <p>Join thousands of learners building skills that open new doors.</p>
        <a className="primary-button" href="#courses">Start learning today</a>
      </section>
    </main>
  );
}
