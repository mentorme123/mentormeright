"use client";

import { useState } from "react";

const css = `
:root {
  --navy:#142c40;
  --navy2:#0e2338;
  --ink:#142b42;
  --orange:#df641b;
  --orange2:#f18b3c;
  --paper:#fcfaf8;
  --cream:#f7f1eb;
  --blue:#edf3f8;
  --line:#e7e7e5;
  --muted:#566574;
  --radius:22px}
* {
  box-sizing:border-box}
html {
  scroll-behavior:smooth}
body {
  margin:0;
  background:var(--paper);
  font-family:Inter,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;
  color:var(--ink);
  line-height:1.5}
a {
  color:inherit;
  text-decoration:none}
button {
  font:inherit;
  cursor:pointer}
.wrap {
  width:min(1160px,calc(100% - 44px));
  margin:auto}
.site-header {
  background:var(--navy2);
  color:white;
  position:sticky;
  top:0;
  z-index:20;
  box-shadow:0 3px 18px #00000012}
.nav {
  min-height:76px;
  display:flex;
  align-items:center;
  gap:30px;
  justify-content:space-between}
.brand {
  display:flex;
  align-items:center;
  gap:11px;
  min-width:190px}
.brand img {
  width:45px;
  height:45px;
  object-fit:contain}
.brand-name {
  font-weight:800;
  font-size:25px;
  letter-spacing:-1px;
  line-height:1}
.tagline {
  font-size:10px;
  white-space:nowrap}
.navlinks {
  display:flex;
  align-items:center;
  gap:27px;
  font-size:13px;
  font-weight:600}
.navlinks a:hover,.footer a:hover {
  color:#ffc19b}
.btn {
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:10px;
  padding:13px 20px;
  border-radius:12px;
  font-weight:750;
  border:1px solid transparent;
  text-align:center;
  transition:transform .2s,filter .2s}
.btn:hover {
  transform:translateY(-2px);
  filter:brightness(1.04)}
.btn-primary {
  background:var(--orange);
  color:white}
.btn-outline {
  border-color:var(--navy);
  color:var(--navy);
  background:#ffffffd9}
.btn-dark {
  background:var(--navy);
  color:white}
.menu-toggle {
  display:none;
  background:transparent;
  color:white;
  border:0;
  font-size:28px}
.hero {
  background:linear-gradient(100deg,#fdfaf7 0%,#faf6f2 45%,#e7edf1 100%);
  overflow:hidden}
.hero-inner {
  min-height:420px;
  display:grid;
  grid-template-columns:48% 52%;
  align-items:center}
.hero-copy {
  padding:52px 0;
  z-index:1}
.eyebrow {
  font-size:12px;
  font-weight:850;
  letter-spacing:1.25px;
  text-transform:uppercase;
  color:var(--navy)}
.eyebrow:after {
  content:'';
  display:block;
  width:47px;
  height:3px;
  background:var(--orange);
  margin-top:9px}
.hero h1 {
  font-size:clamp(38px,4.6vw,62px);
  line-height:1.08;
  letter-spacing:-2px;
  margin:18px 0}
.accent {
  color:var(--orange)}
.hero p {
  max-width:475px;
  font-size:17px}
.hero-actions {
  display:flex;
  gap:12px;
  flex-wrap:wrap;
  margin-top:24px}
.hero-visual {
  height:420px;
  align-self:stretch;
  background-image:linear-gradient(90deg,#faf6f2 0%,transparent 21%),url('assets/career-hero.jpg');
  background-size:cover;
  background-position:center;
  mask-image:linear-gradient(90deg,transparent 0%,#000 18%)}
.section {
  padding:40px 0}
.program-grid {
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:20px;
  margin-top:-14px;
  position:relative}
.program {
  border:1px solid #ffffff;
  border-radius:var(--radius);
  padding:30px;
  background:var(--cream);
  box-shadow:0 10px 32px #142c4008}
.program.college {
  background:var(--blue)}
.program-head {
  display:flex;
  gap:17px;
  align-items:center}
.program-icon {
  width:65px;
  height:65px;
  display:grid;
  place-items:center;
  border-radius:50%;
  font-size:32px;
  background:#f9dfca}
.college .program-icon {
  background:#d7e5f1}
.kicker {
  font-size:12px;
  color:var(--orange);
  font-weight:850;
  letter-spacing:.4px}
.program h2 {
  font-size:25px;
  line-height:1.16;
  letter-spacing:-.6px;
  margin:3px 0 0}
.checks {
  padding:0;
  list-style:none;
  margin:22px 0}
.checks li {
  display:flex;
  gap:11px;
  margin:10px 0;
  font-size:14px}
.checks li:before {
  content:'✓';
  flex:none;
  display:grid;
  place-items:center;
  width:20px;
  height:20px;
  border-radius:50%;
  background:var(--orange);
  color:white;
  font-size:12px;
  font-weight:bold}
.bonus {
  padding:17px 20px;
  background:#ffffff90;
  border-radius:14px;
  font-size:13px}
.bonus strong {
  color:#b84d14}
.bonus ul {
  margin:8px 0 0 18px;
  padding:0}
.program .btn {
  width:100%;
  margin-top:20px}
.section-title {
  font-size:29px;
  line-height:1.15;
  letter-spacing:-.8px;
  margin:10px 0 0}
.steps {
  display:grid;
  grid-template-columns:1.1fr repeat(4,1fr);
  gap:20px;
  align-items:center}
.step {
  text-align:center}
.step-icon {
  display:grid;
  place-items:center;
  width:52px;
  height:52px;
  border-radius:50%;
  background:#f8e9dd;
  color:var(--orange);
  font-size:25px;
  margin:0 auto 8px}
.step strong {
  display:block}
.step small {
  color:var(--muted)}
.trust {
  background:#f4f2f0;
  border-radius:18px;
  padding:24px;
  display:grid;
  grid-template-columns:1.2fr 1.4fr 1fr;
  gap:22px;
  align-items:center}
.partners {
  display:flex;
  gap:15px;
  flex-wrap:wrap;
  align-items:center;
  font-weight:800;
  color:#536271}
.metric {
  text-align:center;
  border-left:1px solid #d3d8db;
  padding-left:10px}
.metric strong {
  display:block;
  font-size:23px}
.metric small {
  color:var(--muted)}
.metrics {
  display:flex;
  justify-content:space-around}
.report {
  display:grid;
  grid-template-columns:36% 64%;
  align-items:center;
  gap:20px}
.report p {
  color:var(--muted)}
.report-image {
  border-radius:18px;
  overflow:hidden;
  box-shadow:0 12px 30px #0f23351c}
.report-image img {
  display:block;
  width:100%;
  height:255px;
  object-fit:cover;
  object-position:center}
.text-link {
  font-weight:750;
  color:var(--orange)}
.cta {
  margin:20px auto 30px;
  background:linear-gradient(105deg,#203a50,#142d40);
  color:white;
  border-radius:20px;
  padding:27px 35px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:20px}
.cta h2 {
  font-size:24px;
  line-height:1.2;
  margin:0 0 5px}
.cta p {
  margin:0;
  color:#dce4e9}
.cta-actions {
  display:flex;
  gap:12px;
  flex-wrap:wrap}
.btn-light {
  border-color:#e7eff5;
  color:white;
  background:transparent}
.footer {
  background:var(--navy2);
  color:white;
  padding:30px 0}
.footer-inner {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:25px;
  flex-wrap:wrap}
.footer-links {
  display:flex;
  gap:18px;
  flex-wrap:wrap;
  font-size:13px}
.footer-contact {
  border-top:1px solid #ffffff30;
  margin-top:22px;
  padding-top:15px;
  display:flex;
  gap:32px;
  flex-wrap:wrap;
  font-size:13px}
.note {
  font-size:11px;
  color:#a6b4c0;
  margin-top:16px}
@media(max-width:850px) {
  .menu-toggle {
  display:block}
.navlinks {
  display:none;
  position:absolute;
  top:76px;
  left:0;
  right:0;
  background:var(--navy2);
  padding:20px 25px;
  flex-direction:column;
  align-items:flex-start}
.navlinks.open {
  display:flex}
.hero-inner {
  grid-template-columns:1fr}
.hero-copy {
  padding:40px 0 15px}
.hero-visual {
  height:300px;
  mask-image:none;
  background-position:center 35%}
.program-grid,.report {
  grid-template-columns:1fr}
.steps {
  grid-template-columns:repeat(2,1fr)}
.steps>div:first-child {
  grid-column:1/-1}
.trust {
  grid-template-columns:1fr}
.metrics {
  border-top:1px solid #ddd;
  padding-top:16px}
.cta {
  flex-direction:column;
  align-items:flex-start}
.report-image img {
  height:300px}
}
@media(max-width:500px) {
  .wrap {
  width:min(100% - 28px,1160px)}
.hero h1 {
  font-size:39px}
.hero-actions .btn {
  width:100%}
.program {
  padding:23px}
.program h2 {
  font-size:22px}
.hero-visual {
  height:250px}
.steps {
  gap:25px 12px}
.cta {
  padding:25px}
.cta-actions .btn {
  width:100%}
}
`;

export default function Home() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header className="site-header">
        <div className="wrap nav">
          <a className="brand" href="#home">
            <img alt="MentorMe logo" src="assets/mentorme-white.png" />
            <span>
              <span className="brand-name">MentorMe</span>
              <br />
              <span className="tagline">Turning Passions into Professions</span>
            </span>
          </a>
          <button
            aria-expanded={open}
            aria-label="Toggle navigation"
            className="menu-toggle"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
          <nav className={`navlinks${open ? " open" : ""}`} id="navlinks">
            <a href="#school" onClick={() => setOpen(false)}>School Students</a>
            <a href="#college" onClick={() => setOpen(false)}>College Students</a>
            <a href="#report" onClick={() => setOpen(false)}>Career Library</a>
            <a href="#how" onClick={() => setOpen(false)}>About Us</a>
            <a className="btn btn-primary" href="#contact" onClick={() => setOpen(false)}>Contact Us</a>
          </nav>
        </div>
      </header>
      <main id="home">
        <section className="hero">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <div className="eyebrow">Career clarity for a brighter tomorrow</div>
              <h1>
                Make your next
                <br />
                career decision
                <br />
                <span className="accent">with clarity.</span>
              </h1>
              <p>Personalised career assessments and expert guidance for school students, college students and recent graduates.</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#school">🎓 School Career Counselling →</a>
                <a className="btn btn-outline" href="#college">College Career Assessment →</a>
              </div>
            </div>
            <div aria-label="A student imagining careers in science, technology, engineering and medicine" className="hero-visual" role="img" />
          </div>
        </section>
        <section aria-label="Career programs" className="wrap program-grid">
          <article className="program" id="school">
            <div className="program-head">
              <div className="program-icon">🎓</div>
              <div>
                <div className="kicker">GRADES 8–12</div>
                <h2>
                  Career Counselling
                  <br />
                  for School Students
                </h2>
              </div>
            </div>
            <ul className="checks">
              <li>Psychometric assessment: interests, aptitude, personality and RIASEC</li>
              <li>Expert individual or group counselling sessions</li>
              <li>Personalised career report with stream recommendation</li>
            </ul>
            <div className="bonus">
              <strong>Included in the program</strong>
              <ul>
                <li>Parent and student orientation</li>
                <li>Career roadmap and resources</li>
                <li>Group counselling and industry talks, where offered</li>
              </ul>
            </div>
            <a className="btn btn-outline" href="https://wa.me/918188824440?text=I%20would%20like%20to%20know%20about%20school%20career%20counselling" rel="noopener" target="_blank">
              Explore School Program →
            </a>
          </article>
          <article className="program college" id="college">
            <div className="program-head">
              <div className="program-icon">🎯</div>
              <div>
                <div className="kicker">COLLEGE STUDENTS &amp; FRESHERS</div>
                <h2>
                  Career Intelligence
                  <br />
                  Assessment
                </h2>
              </div>
            </div>
            <ul className="checks">
              <li>Advanced psychometric career assessment</li>
              <li>Detailed personalised career matches and insights</li>
              <li>Academic and skill-development roadmap</li>
            </ul>
            <div className="bonus">
              <strong>Explore your career roadmap</strong>
              <ul>
                <li>Higher education and institution pathways</li>
                <li>Industry and salary information</li>
                <li>Relevant skill-development opportunities</li>
              </ul>
            </div>
            <a className="btn btn-outline" href="https://www.mentormeright.com/" rel="noopener" target="_blank">
              Take the Assessment →
            </a>
          </article>
        </section>
        <section className="wrap section steps" id="how">
          <div>
            <div className="kicker">HOW IT WORKS</div>
            <h2 className="section-title">
              Simple. Scientific.
              <br />
              Supportive.
            </h2>
          </div>
          <div className="step">
            <div className="step-icon">⌕</div>
            <strong>1. Understand</strong>
            <small>Share your goals and context</small>
          </div>
          <div className="step">
            <div className="step-icon">☑</div>
            <strong>2. Assess</strong>
            <small>Complete your assessment</small>
          </div>
          <div className="step">
            <div className="step-icon">▥</div>
            <strong>3. Interpret</strong>
            <small>Get your report and guidance</small>
          </div>
          <div className="step">
            <div className="step-icon">◎</div>
            <strong>4. Plan</strong>
            <small>Take your next steps confidently</small>
          </div>
        </section>
        <section className="wrap trust">
          <div>
            <strong>
              Trusted by families, schools
              <br />
              and colleges across India.
            </strong>
          </div>
          <div className="partners">
            <span>Narayana e-Techno Schools</span>
            <span>Edify School</span>
            <span>And more</span>
          </div>
          <div className="metrics">
            <div className="metric">
              <strong>School</strong>
              <small>Programs</small>
            </div>
            <div className="metric">
              <strong>College</strong>
              <small>Programs</small>
            </div>
          </div>
        </section>
        <section className="wrap section report" id="report">
          <div>
            <div className="kicker">SEE THE DIFFERENCE</div>
            <h2 className="section-title">
              Inside a MentorMe
              <br />
              Career Report
            </h2>
            <p>Understand your personal profile, career matches, academic roadmap, skills and recommended next steps.</p>
            <a className="text-link" href="https://www.mentormeright.com/" rel="noopener" target="_blank">
              Explore MentorMe →
            </a>
          </div>
          <div className="report-image">
            <img alt="Illustrative career report preview" src="assets/report-preview.jpg" />
          </div>
        </section>
        <section className="wrap cta" id="contact">
          <div>
            <h2>
              Your next step starts with
              <br />
              understanding yourself.
            </h2>
            <p>Choose the guidance that fits your stage.</p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-light" href="https://wa.me/918188824440" rel="noopener" target="_blank">
              Talk to us on WhatsApp
            </a>
            <a className="btn btn-primary" href="https://www.mentormeright.com/" rel="noopener" target="_blank">
              Start Your Assessment →
            </a>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap">
          <div className="footer-inner">
            <a className="brand" href="#home">
              <img alt="MentorMe logo" src="assets/mentorme-white.png" />
              <span>
                <span className="brand-name">MentorMe</span>
                <br />
                <span className="tagline">Turning Passions into Professions</span>
              </span>
            </a>
            <div className="footer-links">
              <a href="#school">School Students</a>
              <a href="#college">College Students</a>
              <a href="#report">Career Library</a>
              <a href="#how">About Us</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <div className="footer-contact">
            <a href="https://www.mentormeright.com/">www.mentormeright.com</a>
            <a href="tel:+918188824440">+91 81888 24440</a>
          </div>
          <div className="note">Design implementation starter. Replace illustrative report image and confirm all program details before publishing.</div>
        </div>
      </footer>
    </>
  );
}
