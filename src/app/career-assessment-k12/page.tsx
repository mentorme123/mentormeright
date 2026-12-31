"use client";

import Link from "next/link";
import { useState } from "react";

const CAREER_ASSESSMENT_K12_CSS = `
.career-assessment-k12-page{--navy:#142c40;--navy2:#0e2338;--ink:#142b42;--orange:#df641b;--orange2:#f18b3c;--paper:#fcfaf8;--cream:#f7f1eb;--blue:#edf3f8;--line:#e7e7e5;--muted:#566574;--radius:22px;margin:0;min-height:100vh;background:var(--paper);font-family:Inter,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:var(--ink);line-height:1.5;scroll-behavior:smooth}
.career-assessment-k12-page *,.career-assessment-k12-page *::before,.career-assessment-k12-page *::after{box-sizing:border-box}
.career-assessment-k12-page a{color:inherit;text-decoration:none}
.career-assessment-k12-page button{font:inherit;cursor:pointer}
.career-assessment-k12-page img{max-width:100%}
.career-assessment-k12-page .wrap{width:min(1160px,calc(100% - 44px));margin:auto}
.career-assessment-k12-page .site-header{background:var(--navy2);color:#fff;position:sticky;top:0;z-index:20;box-shadow:0 3px 18px #00000012}
.career-assessment-k12-page .nav{min-height:76px;display:flex;align-items:center;gap:28px;justify-content:flex-start}
.career-assessment-k12-page .brand{display:flex;align-items:center;gap:11px;min-width:0;margin-right:0;flex-shrink:0}
.career-assessment-k12-page .brand img{width:90px;height:auto;object-fit:contain}
.career-assessment-k12-page .brand-name{font-weight:800;font-size:25px;letter-spacing:-1px;line-height:1}
.career-assessment-k12-page .tagline{font-size:10px;white-space:nowrap}
.career-assessment-k12-page .navlinks{display:flex;align-items:center;gap:22px;font-size:13px;font-weight:600;margin-left:auto}
.career-assessment-k12-page .navlinks a:hover,.career-assessment-k12-page .footer a:hover{color:#ffc19b}
.career-assessment-k12-page .navlinks a[aria-current="page"]{border-bottom:2px solid var(--orange);padding-bottom:5px}
.career-assessment-k12-page .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:13px 20px;border-radius:12px;font-weight:750;border:1px solid transparent;text-align:center;transition:transform .2s,filter .2s}
.career-assessment-k12-page .btn:hover{transform:translateY(-2px);filter:brightness(1.04)}
.career-assessment-k12-page .btn:focus-visible,.career-assessment-k12-page a:focus-visible,.career-assessment-k12-page .menu-toggle:focus-visible{outline:3px solid #ffb36c;outline-offset:4px}
.career-assessment-k12-page .btn-primary{background:var(--orange);color:#fff}
.career-assessment-k12-page .btn-outline{border-color:var(--navy);color:var(--navy);background:#ffffffdc}
.career-assessment-k12-page .btn-light{border-color:#e7eff5;color:#fff;background:transparent}
.career-assessment-k12-page .nav-cta{padding:10px 17px}
.career-assessment-k12-page .menu-toggle{display:none;background:transparent;color:#fff;border:0;font-size:28px}
.career-assessment-k12-page .breadcrumb{display:flex;align-items:center;gap:10px;font-size:12px;padding:16px 0;color:var(--muted)}
.career-assessment-k12-page .breadcrumb a:hover{color:var(--orange)}
.career-assessment-k12-page .hero{background:linear-gradient(105deg,#fdfaf7 3%,#f9f3ed 56%,#e5edf4 100%);overflow:hidden}
.career-assessment-k12-page .hero-inner{display:grid;grid-template-columns:46% 54%;align-items:center;min-height:390px}
.career-assessment-k12-page .hero-copy{padding:20px 0 39px;position:relative;z-index:1}
.career-assessment-k12-page .eyebrow{font-size:12px;font-weight:850;letter-spacing:1.3px;text-transform:uppercase;color:var(--navy)}
.career-assessment-k12-page .eyebrow:after,.career-assessment-k12-page .section-heading:after{content:"";display:block;width:53px;height:3px;background:var(--orange);margin-top:8px}
.career-assessment-k12-page .hero h1{font-size:clamp(34px,4vw,54px);letter-spacing:-1.9px;line-height:1.08;margin:15px 0}
.career-assessment-k12-page .accent{color:var(--orange)}
.career-assessment-k12-page .hero p{font-size:16px;max-width:495px;color:#34465a}
.career-assessment-k12-page .hero-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:22px}
.career-assessment-k12-page .hero-image{align-self:stretch;background:linear-gradient(90deg,#f9f3ed 0%,#f9f3ed00 20%),url('/home/hero.jpeg') center/cover no-repeat;min-height:390px;border-radius:0 0 0 56px}
.career-assessment-k12-page .hero-note{font-size:12px;color:var(--muted);margin-top:16px}
.career-assessment-k12-page .section{padding:34px 0}
.career-assessment-k12-page .section-heading{font-size:29px;line-height:1.2;letter-spacing:-.8px;margin:0 0 20px}
.career-assessment-k12-page .section-desc{color:var(--muted);margin:-5px 0 20px;max-width:690px}
.career-assessment-k12-page .benefits{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;position:relative;margin-top:-19px;z-index:2}
.career-assessment-k12-page .benefit{background:#fff;border:1px solid #eae6e2;border-radius:16px;box-shadow:0 10px 24px #142c4011;padding:19px 15px;min-height:156px}
.career-assessment-k12-page .benefit .glyph{font-size:28px;color:var(--orange);display:block;margin-bottom:9px}
.career-assessment-k12-page .benefit strong{font-size:15px;display:block;line-height:1.25}
.career-assessment-k12-page .benefit p{font-size:12px;color:var(--muted);margin:7px 0 0}
.career-assessment-k12-page .testimonials{display:grid;grid-template-columns:215px 1fr 1fr;gap:16px;align-items:stretch}
.career-assessment-k12-page .testimonials-intro{padding:14px 10px 0 0}
.career-assessment-k12-page .testimonials-intro p{color:var(--muted);font-size:13px}
.career-assessment-k12-page .quote-card{background:#fff;border:1px solid #e9e3df;border-radius:18px;padding:22px 23px;box-shadow:0 8px 26px #152c3b0b;min-height:178px;display:flex;flex-direction:column;justify-content:space-between}
.career-assessment-k12-page .quote-mark{color:var(--orange);font-size:30px;font-weight:800;line-height:1}
.career-assessment-k12-page .quote-content{color:#455466;font-size:14px;font-style:italic;margin:7px 0 14px}
.career-assessment-k12-page .quote-byline{border-top:1px solid var(--line);padding-top:10px;font-size:12px;color:var(--muted)}
.career-assessment-k12-page .testimonial-img{width:72px;height:72px;border-radius:50%;object-fit:cover;margin-bottom:10px;align-self:flex-start}
.career-assessment-k12-page .testimonial-img{width:72px;height:72px;border-radius:50%;object-fit:cover;margin-bottom:10px;align-self:flex-start}
.career-assessment-k12-page .quote-byline strong{display:block;color:var(--ink)}
.career-assessment-k12-page .placeholder{background:#f8f6f3;border:1px dashed #d7cac0;border-radius:7px;padding:7px 10px}
.career-assessment-k12-page .what-layout{display:grid;grid-template-columns:250px 1fr;gap:35px}
.career-assessment-k12-page .feature-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.career-assessment-k12-page .feature{background:#fff;border:1px solid #ede8e3;border-radius:14px;padding:17px;display:flex;gap:12px;align-items:flex-start;min-height:96px}
.career-assessment-k12-page .feature-icon{display:grid;place-items:center;width:43px;height:43px;background:#fbeade;color:var(--orange);border-radius:50%;flex:none;font-size:22px}
.career-assessment-k12-page .feature strong{display:block;font-size:14px;line-height:1.22}
.career-assessment-k12-page .feature p{font-size:12px;color:var(--muted);margin:5px 0 0}
.career-assessment-k12-page .audiences{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;background:#f3f1ef;border-radius:18px;padding:22px}
.career-assessment-k12-page .audience{display:flex;gap:13px;align-items:center;padding:7px 14px;border-right:1px solid #d9d8d7}
.career-assessment-k12-page .audience:last-child{border:0}
.career-assessment-k12-page .audience-icon{width:47px;height:47px;display:grid;place-items:center;border-radius:50%;background:#f9e7d9;font-size:23px;flex:none}
.career-assessment-k12-page .audience strong{display:block}
.career-assessment-k12-page .audience p{font-size:12px;color:var(--muted);margin:3px 0}
.career-assessment-k12-page .report{display:grid;grid-template-columns:minmax(280px,32%) 1fr;gap:26px;align-items:center;background:linear-gradient(115deg,#faf4ee,#edf3f8);padding:24px;border-radius:20px}
.career-assessment-k12-page .report p{color:var(--muted)}
.career-assessment-k12-page .report-visual{border-radius:14px;overflow:hidden;box-shadow:0 10px 25px #102d3e24}
.career-assessment-k12-page .report-visual img{display:block;width:100%;height:230px;object-fit:cover}
.career-assessment-k12-page .report-images{display:flex;gap:16px;align-items:stretch;flex-wrap:nowrap}
.career-assessment-k12-page .report-card{flex:1 1 0;min-width:0;margin:0;background:#fff;border:1px solid #eae6e2;border-radius:16px;box-shadow:0 20px 40px #142c401a;overflow:hidden}
.career-assessment-k12-page .report-card img{display:block;width:100%;height:210px;object-fit:cover;background:#fff}
.career-assessment-k12-page .report-card figcaption{padding:10px 12px;font-size:12px;font-weight:700;color:var(--navy);text-align:center;border-top:1px solid #eee8e2;background:#fff}
.career-assessment-k12-page .report-card-single img{height:auto;max-height:460px;object-fit:contain}
.career-assessment-k12-page .text-link{font-weight:750;color:var(--orange)}
.career-assessment-k12-page .steps{display:grid;grid-template-columns:1.3fr repeat(4,1fr);gap:16px;align-items:start;background:#f5f2f0;border-radius:18px;padding:24px}
.career-assessment-k12-page .step-number{width:35px;height:35px;border-radius:50%;display:grid;place-items:center;background:#dfe9f4;color:var(--navy);font-weight:900;font-size:17px;margin-bottom:8px}
.career-assessment-k12-page .step strong{display:block}
.career-assessment-k12-page .step p{font-size:12px;margin:4px 0;color:var(--muted)}
.career-assessment-k12-page .cta{margin:26px auto 32px;background:linear-gradient(105deg,#203a50,#142d40);color:#fff;border-radius:20px;padding:28px 32px;display:flex;align-items:center;justify-content:space-between;gap:20px}
.career-assessment-k12-page .cta h2{font-size:24px;line-height:1.2;margin:0 0 5px}
.career-assessment-k12-page .cta p{color:#dce4e9;margin:0}
.career-assessment-k12-page .cta-actions{display:flex;gap:12px;flex-wrap:wrap}
.career-assessment-k12-page .footer{background:var(--navy2);color:#fff;padding:30px 0}
.career-assessment-k12-page .footer-inner{display:flex;align-items:center;justify-content:space-between;gap:25px;flex-wrap:wrap}
.career-assessment-k12-page .footer-links{display:flex;gap:18px;flex-wrap:wrap;font-size:13px}
.career-assessment-k12-page .footer-contact{border-top:1px solid #ffffff30;margin-top:22px;padding-top:15px;display:flex;gap:32px;flex-wrap:wrap;font-size:13px}
.career-assessment-k12-page .legal-note{color:#d8e2e9;font-size:11px;margin-top:15px}

@media(max-width:940px){
  .career-assessment-k12-page .navlinks{gap:13px}
  .career-assessment-k12-page .benefits{grid-template-columns:repeat(3,1fr)}
  .career-assessment-k12-page .testimonials{grid-template-columns:1fr 1fr}
  .career-assessment-k12-page .testimonials-intro{grid-column:1/-1}
  .career-assessment-k12-page .what-layout{grid-template-columns:1fr}
  .career-assessment-k12-page .feature-grid{grid-template-columns:repeat(3,1fr)}
  .career-assessment-k12-page .steps{grid-template-columns:repeat(4,1fr)}
  .career-assessment-k12-page .steps>div:first-child{grid-column:1/-1}
}
@media(max-width:780px){
  .career-assessment-k12-page .menu-toggle{display:block}
  .career-assessment-k12-page .navlinks{display:none;position:absolute;top:76px;left:0;right:0;background:var(--navy2);padding:20px 25px;flex-direction:column;align-items:flex-start;box-shadow:0 14px 18px #1021351c}
  .career-assessment-k12-page .navlinks.open{display:flex}
  .career-assessment-k12-page .nav-cta{margin-left:auto}
  .career-assessment-k12-page .hero-inner{grid-template-columns:1fr}
  .career-assessment-k12-page .hero-copy{padding:16px 0 12px}
  .career-assessment-k12-page .hero-image{min-height:290px;border-radius:14px 14px 0 0;background-position:center 38%}
  .career-assessment-k12-page .testimonials{grid-template-columns:1fr}
  .career-assessment-k12-page .testimonials-intro{grid-column:auto}
  .career-assessment-k12-page .feature-grid{grid-template-columns:repeat(2,1fr)}
  .career-assessment-k12-page .audiences{grid-template-columns:1fr}
  .career-assessment-k12-page .audience{border-right:0;border-bottom:1px solid #d9d8d7;padding:8px}
  .career-assessment-k12-page .audience:last-child{border:0}
  .career-assessment-k12-page .report{grid-template-columns:1fr}
  .career-assessment-k12-page .report-images{flex-wrap:wrap}
  .career-assessment-k12-page .report-card{flex:1 1 calc(50% - 8px);min-width:220px}
  .career-assessment-k12-page .report-card img{height:220px}
  .career-assessment-k12-page .steps{grid-template-columns:repeat(2,1fr)}
  .career-assessment-k12-page .cta{flex-direction:column;align-items:flex-start}
}
@media(max-width:520px){
  .career-assessment-k12-page .wrap{width:min(100% - 28px,1160px)}
  .career-assessment-k12-page .brand{min-width:auto}
  .career-assessment-k12-page .brand-name{font-size:21px}
  .career-assessment-k12-page .brand img{width:64px;height:auto}
  .career-assessment-k12-page .tagline{font-size:8px}
  .career-assessment-k12-page .nav{min-height:68px;gap:9px}
  .career-assessment-k12-page .navlinks{top:68px}
  .career-assessment-k12-page .nav-cta{font-size:12px;padding:9px 10px}
  .career-assessment-k12-page .hero h1{font-size:36px}
  .career-assessment-k12-page .hero-actions .btn{width:100%}
  .career-assessment-k12-page .benefits{grid-template-columns:1fr 1fr}
  .career-assessment-k12-page .benefit{padding:16px 13px;min-height:138px}
  .career-assessment-k12-page .benefit:last-child{grid-column:1/-1}
  .career-assessment-k12-page .feature-grid{grid-template-columns:1fr}
  .career-assessment-k12-page .section-heading{font-size:26px}
  .career-assessment-k12-page .cta-actions,.career-assessment-k12-page .cta-actions .btn{width:100%}
  .career-assessment-k12-page .steps{gap:22px 12px}
  .career-assessment-k12-page .report-visual img{height:175px}
}
@media(prefers-reduced-motion:reduce){
  .career-assessment-k12-page html{scroll-behavior:auto}
  .career-assessment-k12-page .btn{transition:none}
}
`;

export default function CareerAssessmentK12Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="career-assessment-k12-page">
      <style dangerouslySetInnerHTML={{ __html: CAREER_ASSESSMENT_K12_CSS }} />

      <header className="site-header">
        <div className="wrap nav">
          <Link className="brand" href="/" onClick={closeMenu} aria-label="MentorMe homepage">
            <img src="/new-home-page-logo/logo%20(1).png" alt="MentorMe logo" />
            <span>
              <span className="brand-name">MentorMe</span>
              <br />
              <span className="tagline">Turning Passions into Professions</span>
            </span>
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-controls="navlinks"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            ☰
          </button>
          <nav className={`navlinks${menuOpen ? " open" : ""}`} id="navlinks" aria-label="Main navigation">
            <Link href="/" onClick={closeMenu}>
              Home
            </Link>
            <Link href="/products" aria-current="page" onClick={closeMenu}>
              Products
            </Link>
          </nav>
          <a
            className="btn btn-primary nav-cta"
            href="https://wa.me/918188824440?text=Hello%20MentorMe%2C%20I%20would%20like%20information%20about%20the%20school%20career%20assessment."
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Contact Us
          </a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <div className="breadcrumb">
              <Link href="/">Home</Link>
              <span>›</span>
              <Link href="/products">Products</Link>
              <span>›</span>
              <span>Career Assessment (K–12)</span>
            </div>
            <div className="hero-inner">
              <div className="hero-copy">
                <div className="eyebrow">MentorMe Career Assessment · Grades 8–12</div>
                <h1>
                  Help school students discover the <span className="accent">right career path</span> with clarity.
                </h1>
                <p>
                  Understand your strengths, interests and workstyle. Explore suitable careers, get guidance on your
                  academic stream and build a personalised roadmap for what comes next.
                </p>
                <div className="hero-actions">
                  <a
                    className="btn btn-primary"
                    href="/payment?next=/career-assessment.html&type=career_assessment"
                  >
                    Take Assessment Now →
                  </a>
                  <a className="btn btn-outline" href="#report">
                    View Sample Report ↓
                  </a>
                </div>
                <div className="hero-note">Structured assessment · 90 questions · approximately 60 minutes</div>
              </div>
              <div
                className="hero-image"
                role="img"
                aria-label="School student imagining future professions including scientist, doctor, engineer, creative professional and astronaut"
              />
            </div>
          </div>
        </section>

        <section className="wrap" aria-label="Top benefits">
          <div className="benefits">
            <article className="benefit">
              <span className="glyph" aria-hidden="true">✦</span>
              <strong>Discover Strengths</strong>
              <p>Recognise natural aptitudes and areas of potential.</p>
            </article>
            <article className="benefit">
              <span className="glyph" aria-hidden="true">◎</span>
              <strong>Explore Interests</strong>
              <p>Learn what genuinely excites and motivates you.</p>
            </article>
            <article className="benefit">
              <span className="glyph" aria-hidden="true">▱</span>
              <strong>Choose the Right Stream</strong>
              <p>Get guidance for choosing subjects and academic pathways.</p>
            </article>
            <article className="benefit">
              <span className="glyph" aria-hidden="true">↗</span>
              <strong>Build a Career Roadmap</strong>
              <p>Understand the next steps from school towards a career.</p>
            </article>
            <article className="benefit">
              <span className="glyph" aria-hidden="true">◉</span>
              <strong>Make Better Decisions</strong>
              <p>Discuss options with greater clarity and confidence.</p>
            </article>
          </div>
        </section>

        <section className="wrap section" id="testimonials" aria-labelledby="testimonials-heading">
          <div className="testimonials">
            <div className="testimonials-intro">
              <h2 className="section-heading" id="testimonials-heading">
                What Students &amp; Parents Say
              </h2>
              <p>Space reserved for your two strongest, verified testimonials.</p>
            </div>
            <article className="quote-card">
              <img src="" alt="Student testimonial" className="testimonial-img" />
              <span className="quote-mark" aria-hidden="true">“</span>
              <p className="quote-content placeholder">
                Add approved testimonial #1 here. Ideally include the specific benefit experienced by a student or
                parent.
              </p>
              <div className="quote-byline">
                <strong>Student / Parent name</strong>
                Grade, school / city (with permission)
              </div>
            </article>
            <article className="quote-card">
              <img src="" alt="Student testimonial" className="testimonial-img" />
              <span className="quote-mark" aria-hidden="true">“</span>
              <p className="quote-content placeholder">
                Add approved testimonial #2 here. Use genuine feedback from a school counsellor, parent or student.
              </p>
              <div className="quote-byline">
                <strong>Student / Parent / Educator name</strong>
                Designation or grade, institution (with permission)
              </div>
            </article>
          </div>
        </section>

        <section className="wrap section" id="features" aria-labelledby="features-heading">
          <div className="what-layout">
            <div>
              <h2 className="section-heading" id="features-heading">
                What You Get
              </h2>
              <p className="section-desc">
                A personalised career report that helps turn self-understanding into practical academic and career
                decisions.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature">
                <span className="feature-icon" aria-hidden="true">✧</span>
                <div>
                  <strong>Skill Proficiency</strong>
                  <p>Numerical, logical, verbal, administrative and mechanical skills.</p>
                </div>
              </article>
              <article className="feature">
                <span className="feature-icon" aria-hidden="true">◇</span>
                <div>
                  <strong>RIASEC Interests</strong>
                  <p>Explore six interest types and work environments.</p>
                </div>
              </article>
              <article className="feature">
                <span className="feature-icon" aria-hidden="true">☼</span>
                <div>
                  <strong>Workstyle Insights</strong>
                  <p>Understand preferences and personal tendencies.</p>
                </div>
              </article>
              <article className="feature">
                <span className="feature-icon" aria-hidden="true">☆</span>
                <div>
                  <strong>Top-5 Career Matches</strong>
                  <p>Explore good-fit and aspirational career options.</p>
                </div>
              </article>
              <article className="feature">
                <span className="feature-icon" aria-hidden="true">⌁</span>
                <div>
                  <strong>Stream Suggestions</strong>
                  <p>Guidance on subject choices for relevant grades.</p>
                </div>
              </article>
              <article className="feature">
                <span className="feature-icon" aria-hidden="true">↗</span>
                <div>
                  <strong>Academic Roadmap</strong>
                  <p>Courses, skills and milestones to consider.</p>
                </div>
              </article>
              <article className="feature">
                <span className="feature-icon" aria-hidden="true">▤</span>
                <div>
                  <strong>Institution Options</strong>
                  <p>Explore suitable education and training pathways.</p>
                </div>
              </article>
              <article className="feature">
                <span className="feature-icon" aria-hidden="true">₹</span>
                <div>
                  <strong>Career Economics</strong>
                  <p>Learn about career earnings and education investment.</p>
                </div>
              </article>
              <article className="feature">
                <span className="feature-icon" aria-hidden="true">◎</span>
                <div>
                  <strong>Global Pathways</strong>
                  <p>Explore international education and career options.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="wrap" aria-label="Who this assessment is for">
          <div className="audiences">
            <div className="audience">
              <span className="audience-icon" aria-hidden="true">🎓</span>
              <div>
                <strong>School Students</strong>
                <p>Especially Grades 8–12, exploring streams and future careers.</p>
              </div>
            </div>
            <div className="audience">
              <span className="audience-icon" aria-hidden="true">👨‍👩‍👧</span>
              <div>
                <strong>Parents</strong>
                <p>Support informed, productive career discussions at home.</p>
              </div>
            </div>
            <div className="audience">
              <span className="audience-icon" aria-hidden="true">🏫</span>
              <div>
                <strong>Schools</strong>
                <p>Provide structured career guidance to students.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap section" id="report" aria-labelledby="report-heading">
          <div className="report">
            <div>
              <h2 className="section-heading" id="report-heading">
                Inside the Career Report
              </h2>
              <p>
                Explore the types of insights your report may contain—from a career profile and top-five matches to
                stream guidance and a step-by-step roadmap.
              </p>
              <a
                className="btn btn-outline"
                href="https://wa.me/918188824440?text=Please%20share%20the%20MentorMe%20K12%20Career%20Assessment%20sample%20report."
                target="_blank"
                rel="noopener noreferrer"
              >
                Request Sample Report →
              </a>
            </div>
            <div className="report-images">
              <figure className="report-card report-card-single">
                <img src="/k-12/mainimage.jpeg" alt="Career report preview" loading="lazy" />
              </figure>
            </div>
          </div>
        </section>

        <section className="wrap section" aria-labelledby="steps-heading">
          <div className="steps">
            <div>
              <h2 className="section-heading" id="steps-heading">
                How It Works
              </h2>
              <p className="section-desc">Four simple steps for students and families.</p>
            </div>
            <div className="step">
              <span className="step-number">1</span>
              <strong>Understand</strong>
              <p>Share a few basic details and your goals.</p>
            </div>
            <div className="step">
              <span className="step-number">2</span>
              <strong>Assess</strong>
              <p>Complete the 90-question online assessment.</p>
            </div>
            <div className="step">
              <span className="step-number">3</span>
              <strong>Interpret</strong>
              <p>Review your personalised profile and career recommendations.</p>
            </div>
            <div className="step">
              <span className="step-number">4</span>
              <strong>Plan</strong>
              <p>Use your roadmap for future academic and career choices.</p>
            </div>
          </div>
        </section>

        <section className="wrap cta" id="contact">
          <div>
            <h2>Ready to discover your right career path?</h2>
            <p>
              Take the K–12 career assessment or speak with MentorMe about your options.
            </p>
          </div>
          <div className="cta-actions">
            <a
              className="btn btn-light"
              href="https://wa.me/918188824440?text=Hello%20MentorMe%2C%20I%20have%20a%20question%20about%20your%20school%20career%20assessment."
              target="_blank"
              rel="noopener noreferrer"
            >
              Talk to us on WhatsApp
            </a>
            <a
              className="btn btn-primary"
              href="https://wa.me/918188824440?text=Please%20arrange%20a%20demo%20of%20MentorMe%27s%20K12%20Career%20Assessment."
              target="_blank"
              rel="noopener noreferrer"
            >
              Request a Demo →
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-inner">
            <Link className="brand" href="/" aria-label="MentorMe homepage">
              <img src="/new-home-page-logo/logo%20(1).png" alt="MentorMe logo" />
              <span>
                <span className="brand-name">MentorMe</span>
                <br />
                <span className="tagline">Turning Passions into Professions</span>
              </span>
            </Link>
            <div className="footer-links">
              <Link href="/">School Students</Link>
              <Link href="/products">Products</Link>
              <Link href="#report">Career Report</Link>
              <Link href="#contact">Contact</Link>
            </div>
          </div>
          <div className="footer-contact">
            <a href="https://www.mentormeright.com" target="_blank" rel="noopener noreferrer">
              www.mentormeright.com
            </a>
            <a href="tel:+918188824440">+91 81888 24440</a>
            <span>For enquiries, use the Contact or WhatsApp links above.</span>
          </div>
          <div className="legal-note">
            Before publishing, replace the testimonial placeholders with consented quotations and connect the
            assessment button to your confirmed purchase URL. The report preview is an illustrative design image.
          </div>
        </div>
      </footer>
    </div>
  );
}
