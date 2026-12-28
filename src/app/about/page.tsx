"use client";

import Link from "next/link";
import { useState } from "react";

const ABOUT_CSS = `.about-page{--navy:#102b43;--navy-deep:#0b2238;--blue:#17577a;--orange:#e46a24;--ink:#152b43;--muted:#566675;--paper:#fffdfb;--soft:#eff5f9;--soft-teal:#eaf5f2;--border:#e1e7eb;--radius:17px;--max:1160px;margin:0;background:var(--paper);color:var(--ink);font:15px/1.6 Inter,system-ui,-apple-system,"Segoe UI",Arial,sans-serif;min-height:100vh}
.about-page *{box-sizing:border-box}
.about-page a{color:inherit;text-decoration:none}
.about-page button{font:inherit;cursor:pointer}
.about-page img{max-width:100%}
.about-page .wrap{width:min(var(--max),calc(100% - 46px));margin:auto}
.about-page .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}
.about-page .site-header{position:sticky;top:0;z-index:25;background:var(--navy-deep);color:#fff;box-shadow:0 4px 24px #0b22381a}
.about-page .nav{min-height:72px;display:flex;align-items:center;justify-content:space-between;gap:24px}
.about-page .brand{display:flex;align-items:center;gap:12px;flex-shrink:0}
.about-page .brand img{width:45px;height:43px;object-fit:contain}
.about-page .brand-title{font-size:24px;line-height:1;font-weight:830;letter-spacing:-.8px}
.about-page .brand-sub{font-size:10px;line-height:1.3;letter-spacing:0}
.about-page .navlinks{display:flex;align-items:center;gap:16px;font-size:13px;font-weight:650}
.about-page .navlinks a:not(.btn):hover{color:#ffbb8d}
.about-page .navlinks [aria-current="page"]{border-bottom:2px solid var(--orange);padding-bottom:5px}
.about-page .nav-dd{position:relative}
.about-page .nav-dd-trigger{background:transparent;border:0;color:white;font:inherit;font-weight:650;padding:0;display:flex;align-items:center;gap:4px;cursor:pointer}
.about-page .nav-dd-trigger:hover{color:#ffbb8d}
.about-page .nav-dd-menu{display:none;position:absolute;top:calc(100% + 16px);left:0;width:320px;max-height:70vh;overflow:auto;background:#fff;color:#1e3a52;border:1px solid #e5e7eb;border-radius:16px;box-shadow:0 18px 40px #00000018;padding:10px;z-index:40}
.about-page .nav-dd-menu.open{display:block}
.about-page .dd-group-title{padding:8px 10px;font-size:13px;font-weight:800;color:#142c40}
.about-page .dd-link{display:block;padding:8px 10px;border-radius:10px;font-size:13px;font-weight:500;color:#4b5f71}
.about-page .dd-link:hover{background:#f4f8fb;color:#17577a}
.about-page .dd-sub{padding:2px 0 6px 6px}
.about-page .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;border-radius:11px;border:1px solid transparent;padding:11px 18px;font-size:13px;font-weight:760;transition:transform .2s,background .2s}
.about-page .btn:hover{transform:translateY(-2px)}
.about-page .btn-primary{color:#fff;background:var(--orange)}
.about-page .btn-outline{color:var(--navy);border-color:#b9c6d0;background:white}
.about-page .btn-white{background:#fff;color:var(--navy)}
.about-page .menu-toggle{display:none;color:white;border:0;background:transparent;font-size:27px;padding:6px}
.about-page .breadcrumb{padding:16px 0 0;font-size:12px;color:#627381}
.about-page .breadcrumb a:hover{color:var(--orange)}
.about-page .breadcrumb span{margin:0 8px}
.about-page .hero{background:linear-gradient(100deg,#fcfaf7,#edf3f6);overflow:hidden}
.about-page .hero-grid{display:grid;grid-template-columns:47% 53%;align-items:center;min-height:305px}
.about-page .hero-copy{position:relative;z-index:2;padding:28px 25px 40px 0}
.about-page .eyebrow{font-size:12px;font-weight:850;letter-spacing:1.1px;color:var(--blue);text-transform:uppercase}
.about-page .eyebrow:after{content:"";display:block;width:45px;height:3px;border-radius:4px;background:var(--orange);margin-top:6px}
.about-page .hero h1{font-size:clamp(34px,4vw,55px);line-height:1.08;letter-spacing:-1.6px;margin:18px 0 14px}
.about-page .hero p{max-width:475px;font-size:17px;line-height:1.5;margin:0}
.about-page .hero-photo{height:305px;align-self:stretch;background:url('/about-image/about-1.jpeg') center center / cover no-repeat;mask-image:linear-gradient(90deg,transparent 0%,black 17%);-webkit-mask-image:linear-gradient(90deg,transparent 0%,black 17%)}
.about-page .section{padding:38px 0}
.about-page .section-tight{padding:23px 0}
.about-page .section h2{margin:5px 0 12px;font-size:clamp(25px,3vw,34px);line-height:1.15;letter-spacing:-.7px}
.about-page .section p{margin:0;color:#435264}
.about-page .intro{display:grid;grid-template-columns:1fr 1.12fr;gap:28px;align-items:stretch}
.about-page .story{padding:6px 30px 8px 0;border-right:1px solid var(--border)}
.about-page .mission{display:grid;grid-template-columns:104px 1fr;align-items:center;gap:12px;background:var(--soft);border-radius:18px;padding:28px 30px}
.about-page .mission-icon{font-size:59px;color:#18658c;text-align:center}
.about-page .mission h3{font-size:25px;line-height:1.2;letter-spacing:-.5px;margin:10px 0}
.about-page .mission p{font-size:14px}
.about-page .approach-description{max-width:930px}
.about-page .four-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:22px}
.about-page .pillar{padding:24px 22px;min-height:190px;background:#edf5fa;border-radius:16px}
.about-page .pillar:nth-child(even){background:#ecf6f2}
.about-page .pillar .icon{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;color:#12638c;background:#dbeaf5;font-size:27px;margin-bottom:12px}
.about-page .pillar:nth-child(even) .icon{color:#087a69;background:#d8efe5}
.about-page .pillar h3{font-size:23px;margin:0 0 5px;line-height:1.1}
.about-page .pillar p{font-size:13.5px;line-height:1.45}
.about-page .diff-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:16px}
.about-page .diff{display:flex;gap:13px;align-items:flex-start;padding:13px 10px}
.about-page .diff+.diff{border-left:1px solid #cad4db}
.about-page .diff-icon{color:var(--orange);font-size:32px;line-height:1}
.about-page .diff h3{font-size:17px;line-height:1.2;margin:0 0 6px}
.about-page .diff p{font-size:13px;line-height:1.4}
.about-page .impact{background:#eef5fa;border:1px solid #e6edf3;border-radius:18px;padding:23px 28px;display:grid;grid-template-columns:1.15fr .75fr .75fr;align-items:center;gap:12px}
.about-page .impact h2{margin:5px 0 0;font-size:26px}
.about-page .impact-value{border-left:1px solid #c4d1dc;text-align:center;padding:0 12px}
.about-page .impact-value .symbol{color:#19658b;font-size:30px}
.about-page .impact-value strong{font-size:31px;line-height:1;display:block}
.about-page .impact-value span:last-child{font-size:13px}
.about-page .leader-heading{margin-bottom:17px}
.about-page .leaders{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:17px}
.about-page .leader{background:white;border:1px solid #d6dfe6;border-radius:17px;padding:22px;min-height:205px;display:flex;align-items:flex-start;gap:14px}
.about-page .portrait{border-radius:50%;flex:none;width:69px;height:69px;background:linear-gradient(135deg,#d1e1ec,#afc8dc);color:#1d4363;display:grid;place-items:center;font-size:21px;font-weight:800;overflow:hidden}
.about-page .portrait img{width:100%;height:100%;object-fit:cover;display:block}
.about-page .leader h3{font-size:19px;line-height:1.17;margin:2px 0 5px;letter-spacing:-.2px}
.about-page .leader .role{font-size:12px;font-weight:800;color:#11715d;line-height:1.35;margin-bottom:10px}
.about-page .leader p{color:#425467;font-size:12.5px;line-height:1.48}
.about-page .leader-bottom{grid-column:span 1}
.about-page .leader.large{grid-column:span 1}
.about-page .portrait.placeholder{background:#eff2f5;color:#64798a;display:flex;flex-direction:column;gap:1px;font-size:32px}
.about-page .portrait.placeholder small{font-size:8px;font-weight:700;line-height:1.1;text-align:center}
.about-page .leader .more-btn{margin-top:10px;border:0;padding:0;background:transparent;color:#c1571d;font-weight:800;font-size:12px;text-decoration:underline}
.about-page .bio-more{display:none;margin-top:8px;font-size:12.5px}
.about-page .bio-more.open{display:block}
.about-page .explore-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:16px}
.about-page .explore-link{border-radius:11px;background:#eaf3f8;padding:16px 17px;display:flex;align-items:center;gap:13px;font-size:13px;font-weight:750;min-height:67px}
.about-page .explore-link span:first-child{font-size:25px;color:#146789}
.about-page .explore-link span:last-child{margin-left:auto}
.about-page .explore-link:hover{background:#d9eaf3}
.about-page .cta{background:linear-gradient(110deg,#142f4b,#082b49);border-radius:17px;color:#fff;padding:27px 36px;display:flex;align-items:center;justify-content:space-between;gap:20px;margin:17px auto 33px}
.about-page .cta h2{margin:0 0 5px;font-size:27px;line-height:1.2}
.about-page .cta p{margin:0;color:#dbe7ef;font-size:13px}
.about-page .cta-actions{display:flex;gap:10px;flex-wrap:wrap}
.about-page .footer{background:var(--navy-deep);color:#fff;padding:26px 0 30px}
.about-page .footer-top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:18px}
.about-page .footer-links{display:flex;gap:17px;flex-wrap:wrap;font-size:12px}
.about-page .footer-bottom{margin-top:20px;padding-top:13px;border-top:1px solid #ffffff35;display:flex;gap:25px;flex-wrap:wrap;font-size:12px;color:#d6e3eb}
.about-page .footer a:hover{color:#ffc19a}
@media(max-width:930px){.about-page .navlinks{gap:12px}.about-page .leaders{grid-template-columns:repeat(2,minmax(0,1fr))}.about-page .explore-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:770px){.about-page .nav-dd{width:100%}.about-page .nav-dd-trigger{width:100%;justify-content:space-between}.about-page .nav-dd-menu{position:static;width:100%;max-height:none;box-shadow:none;border:0;border-left:2px solid #ffffff33;border-radius:0;background:transparent;padding:4px 0 4px 10px}.about-page .dd-group-title{color:#fff}.about-page .dd-link{color:#d8e6f0}.about-page .dd-link:hover{background:#ffffff12;color:#ffc19b}.about-page .menu-toggle{display:block}.about-page .navlinks{display:none;position:absolute;top:72px;left:0;right:0;background:var(--navy-deep);padding:16px 25px;flex-direction:column;align-items:flex-start;gap:16px}.about-page .navlinks.open{display:flex}.about-page .hero-grid{grid-template-columns:1fr}.about-page .hero-copy{padding:22px 0}.about-page .hero-photo{height:265px;mask-image:none;-webkit-mask-image:none}.about-page .intro,.about-page .impact{grid-template-columns:1fr}.about-page .story{border:0;padding:0}.about-page .four-grid{grid-template-columns:repeat(2,1fr)}.about-page .diff-grid{grid-template-columns:1fr}.about-page .diff+.diff{border-left:0;border-top:1px solid #cad4db}.about-page .impact-value{border-left:0;border-top:1px solid #c4d1dc;padding:14px}.about-page .cta{flex-direction:column;align-items:flex-start}}
@media(max-width:530px){.about-page .wrap{width:calc(100% - 28px)}.about-page .brand-title{font-size:20px}.about-page .brand img{width:40px;height:40px}.about-page .hero h1{font-size:38px}.about-page .mission{grid-template-columns:1fr;padding:23px}.about-page .mission-icon{text-align:left}.about-page .four-grid,.about-page .leaders,.about-page .explore-grid{grid-template-columns:1fr}.about-page .leader{min-height:unset}.about-page .pillar{min-height:unset}.about-page .cta{padding:24px}.about-page .cta-actions .btn{width:100%}}
@media(prefers-reduced-motion:reduce){.about-page *{scroll-behavior:auto!important;transition:none!important}}`;

export default function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sailajaOpen, setSailajaOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [roadmapsOpen, setRoadmapsOpen] = useState(false);
  const closeMenu = () => { setMenuOpen(false); setAiOpen(false); setSkillsOpen(false); setRoadmapsOpen(false); };

  return (
    <div className="about-page">
      <style dangerouslySetInnerHTML={{ __html: ABOUT_CSS }} />
      <header className="site-header">
        <div className="wrap nav">
          <Link className="brand" href="/" aria-label="MentorMe home">
            <img src="/assets/mentorme-white.png" alt="MentorMe symbol" />
            <span>
              <span className="brand-title">MentorMe</span>
              <br />
              <span className="brand-sub">Turning Passions into Professions</span>
            </span>
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-controls="navlinks"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            ☰
          </button>
          <nav id="navlinks" className={`navlinks${menuOpen ? " open" : ""}`} aria-label="Main navigation">
            <Link href="/" onClick={() => closeMenu()}>Home</Link>
            <Link href="/about" aria-current="page" onClick={() => closeMenu()}>About Us</Link>
            <Link href="/products" onClick={() => closeMenu()}>Products</Link>

            <div className="nav-dd">
              <button type="button" className="nav-dd-trigger" aria-expanded={aiOpen} onClick={() => { setAiOpen(v=>!v); setSkillsOpen(false); setRoadmapsOpen(false); }}>AI Learning Hub <span aria-hidden="true">▾</span></button>
              <div className={`nav-dd-menu${aiOpen ? " open" : ""}`}>
                <div className="dd-group-title">1. K-12 Students</div>
                <div className="dd-sub">
                  <Link href="/programs/ai-foundations-k12" className="dd-link" onClick={closeMenu}>AI Foundations for School Students</Link>
                  <Link href="/programs/generative-ai-k12" className="dd-link" onClick={closeMenu}>Generative AI &amp; Prompt Engineering for Students</Link>
                  <Link href="/programs/robotics-fundamentals-k12" className="dd-link" onClick={closeMenu}>AI + Robotics Explorer Program</Link>
                </div>
                <div className="dd-group-title">2. College Students</div>
                <div className="dd-sub">
                  <Link href="/programs/ai-career-accelerator" className="dd-link" onClick={closeMenu}>AI Career Accelerator Program</Link>
                  <Link href="/programs/ai-data-analytics" className="dd-link" onClick={closeMenu}>AI &amp; Data Analytics Professional Program</Link>
                  <Link href="/programs/ai-business-management" className="dd-link" onClick={closeMenu}>AI for Business, Finance &amp; Management</Link>
                </div>
                <div className="dd-group-title">3. Corporate Professionals</div>
                <div className="dd-sub">
                  <Link href="/programs/generative-ai-workplace" className="dd-link" onClick={closeMenu}>Generative AI for Workplace Productivity</Link>
                  <Link href="/programs/ai-finance-accounting" className="dd-link" onClick={closeMenu}>AI for Finance &amp; Accounting Professionals</Link>
                  <Link href="/programs/ai-leadership" className="dd-link" onClick={closeMenu}>AI Leadership &amp; Digital Transformation</Link>
                </div>
              </div>
            </div>

            <div className="nav-dd">
              <button type="button" className="nav-dd-trigger" aria-expanded={skillsOpen} onClick={() => { setSkillsOpen(v=>!v); setAiOpen(false); setRoadmapsOpen(false); }}>21st Century Skills Hub <span aria-hidden="true">▾</span></button>
              <div className={`nav-dd-menu${skillsOpen ? " open" : ""}`}>
                <div className="dd-group-title">1. K-12 Students</div>
                <div className="dd-sub">
                  <Link href="/programs/critical-thinking-k12" className="dd-link" onClick={closeMenu}>Critical Thinking &amp; Problem Solving</Link>
                  <Link href="/programs/public-speaking-k12" className="dd-link" onClick={closeMenu}>Public Speaking</Link>
                  <Link href="/programs/robotics-fundamentals-k12" className="dd-link" onClick={closeMenu}>Robotics Fundamentals</Link>
                </div>
                <div className="dd-group-title">2. College Students</div>
                <div className="dd-sub">
                  <Link href="/programs/data-analytics-college" className="dd-link" onClick={closeMenu}>Data Analytics</Link>
                  <Link href="/programs/digital-marketing-college" className="dd-link" onClick={closeMenu}>Digital Marketing</Link>
                  <Link href="/programs/financial-modelling-college" className="dd-link" onClick={closeMenu}>Financial Modelling</Link>
                </div>
                <div className="dd-group-title">3. Corporate Professionals</div>
                <div className="dd-sub">
                  <Link href="/programs/leadership-development-corporate" className="dd-link" onClick={closeMenu}>Leadership Development</Link>
                  <Link href="/programs/project-management-corporate" className="dd-link" onClick={closeMenu}>Project Management</Link>
                  <Link href="/programs/financial-analysis-corporate" className="dd-link" onClick={closeMenu}>Financial Analysis</Link>
                </div>
                <div className="dd-group-title">4. Entrepreneurship</div>
                <div className="dd-sub"><Link href="/programs/entrepreneurship" className="dd-link" onClick={closeMenu}>Free Entrepreneurship Material</Link></div>
              </div>
            </div>

            <div className="nav-dd">
              <button type="button" className="nav-dd-trigger" aria-expanded={roadmapsOpen} onClick={() => { setRoadmapsOpen(v=>!v); setAiOpen(false); setSkillsOpen(false); }}>Career Roadmaps <span aria-hidden="true">▾</span></button>
              <div className={`nav-dd-menu${roadmapsOpen ? " open" : ""}`}>
                <div className="dd-group-title">Career Roadmaps (250+)</div>
                <div className="dd-sub">
                  <Link href="/career-library/engineering-technology" className="dd-link" onClick={closeMenu}>1] Engineering &amp; Technology</Link>
                  <Link href="/career-library/medicine-healthcare" className="dd-link" onClick={closeMenu}>2] Medicine &amp; Healthcare</Link>
                  <Link href="/career-library/commerce-finance-accounting" className="dd-link" onClick={closeMenu}>3] Commerce, Finance &amp; Accounting</Link>
                  <Link href="/career-library/management-business" className="dd-link" onClick={closeMenu}>4] Management &amp; Business</Link>
                  <Link href="/career-library/design-creative" className="dd-link" onClick={closeMenu}>5] Design &amp; Creative</Link>
                  <Link href="/career-library/law-governance" className="dd-link" onClick={closeMenu}>6] Law &amp; Governance</Link>
                  <Link href="/career-library/architecture-construction" className="dd-link" onClick={closeMenu}>7] Architecture &amp; Construction</Link>
                  <Link href="/career-library/science-research" className="dd-link" onClick={closeMenu}>8] Science &amp; Research</Link>
                  <Link href="/career-library/emerging-careers" className="dd-link" onClick={closeMenu}>9] Emerging Careers</Link>
                </div>
              </div>
            </div>

            <Link href="/blogs" onClick={() => closeMenu()}>Blogs</Link>
            <Link href="/contact" onClick={() => closeMenu()}>Contact Us</Link>
            <Link href="/login" onClick={() => closeMenu()} style={{marginLeft:6,fontWeight:700}}>Login / Register</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <div className="breadcrumb">
              <Link href="/">Home</Link>
              <span>›</span>About Us
            </div>
            <div className="hero-grid">
              <div className="hero-copy">
                <div className="eyebrow">About MentorMe</div>
                <h1>Turning Passions<br />into Professions.</h1>
                <p>Career intelligence, expert guidance and future-ready skills for every learner.</p>
              </div>
              <div role="img" aria-label="Students discussing career options with a mentor" className="hero-photo"></div>
            </div>
          </div>
        </section>

        <section className="wrap section intro">
          <div className="story">
            <div className="eyebrow">Our story</div>
            <h2>Guidance for a<br />future that fits.</h2>
            <p>MentorMe was founded in Hyderabad with a simple belief — every student can build a meaningful career when they have the right awareness, guidance and support at the right time.</p>
          </div>
          <div className="mission">
            <div aria-hidden="true" className="mission-icon">⚑</div>
            <div>
              <div className="eyebrow">Our mission</div>
              <h3>From Self-Discovery<br />to Employability.</h3>
              <p>To support students at every stage of their journey — from understanding themselves to preparing for academic, career and real-world opportunities.</p>
            </div>
          </div>
        </section>

        <section className="wrap section-tight">
          <div className="eyebrow">Our approach</div>
          <h2 style={{ fontSize: "29px", lineHeight: 1.2, letterSpacing: "-.7px", margin: "13px 0 8px" }}>A structured, science-informed career journey.</h2>
          <p className="approach-description">We combine psychometric assessments, AI insights, expert counselling and personalised roadmaps to help students discover, choose and prepare for the right opportunities.</p>
          <div className="four-grid">
            <article className="pillar">
              <div className="icon" aria-hidden="true">⌕</div>
              <h3>Discover</h3>
              <p>Understand interests, aptitude and personality through structured assessments.</p>
            </article>
            <article className="pillar">
              <div className="icon" aria-hidden="true">◈</div>
              <h3>Explore</h3>
              <p>Explore suitable careers, courses and educational options.</p>
            </article>
            <article className="pillar">
              <div className="icon" aria-hidden="true">♧</div>
              <h3>Guide</h3>
              <p>Get expert counselling and personalised recommendations based on your profile.</p>
            </article>
            <article className="pillar">
              <div className="icon" aria-hidden="true">↗</div>
              <h3>Prepare</h3>
              <p>Build the right skills and readiness for college, placements and beyond.</p>
            </article>
          </div>
        </section>

        <section className="wrap section-tight">
          <h2 style={{ fontSize: "28px", margin: "8px 0" }}>What sets MentorMe apart.</h2>
          <div className="diff-grid">
            <article className="diff">
              <span className="diff-icon" aria-hidden="true">▤</span>
              <div>
                <h3>Assessments + Career Intelligence</h3>
                <p>Structured assessments and personalised, data-informed career insights.</p>
              </div>
            </article>
            <article className="diff">
              <span className="diff-icon" aria-hidden="true">♧</span>
              <div>
                <h3>Expert Mentorship</h3>
                <p>Guidance from experienced educators and industry professionals.</p>
              </div>
            </article>
            <article className="diff">
              <span className="diff-icon" aria-hidden="true">▱</span>
              <div>
                <h3>Skills &amp; Employability</h3>
                <p>Practical, role-relevant training to enhance career and placement readiness.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="wrap section-tight">
          <div className="impact">
            <div>
              <div className="eyebrow">Our impact</div>
              <h2>A growing community of<br />learners and partners.</h2>
            </div>
            <div className="impact-value">
              <div className="symbol" aria-hidden="true">⌂</div>
              <strong>40+</strong>
              <span>Schools &amp; Colleges</span>
            </div>
            <div className="impact-value">
              <div className="symbol" aria-hidden="true">▦</div>
              <strong>3 Years</strong>
              <span>of operations</span>
            </div>
          </div>
        </section>

        <section className="wrap section" id="leadership">
          <div className="leader-heading">
            <div className="eyebrow">Our leadership</div>
            <h2>People behind the purpose.</h2>
            <p>Founders and advisors bringing together experience in education, industry, leadership and technology.</p>
          </div>
          <div className="leaders">
            <article className="leader">
              <div className="portrait" aria-label="Portrait placeholder for Vijay Kiran Agastya">VK</div>
              <div>
                <h3>Vijay Kiran Agastya</h3>
                <div className="role">Co-Founder &amp; Managing Director</div>
                <p>Leads MentorMe’s vision and growth, helping create meaningful career opportunities for students. Former Vice President at a Big Four firm.</p>
              </div>
            </article>
            <article className="leader">
              <div className="portrait" aria-label="Portrait placeholder for Sirisha Kode">SK</div>
              <div>
                <h3>Sirisha Kode</h3>
                <div className="role">Co-Founder &amp; Chief Operating Officer</div>
                <p>Leads programme delivery and operations, focused on high-quality, student-centric experiences across schools and colleges.</p>
              </div>
            </article>
            <article className="leader">
              <div className="portrait" aria-label="Portrait placeholder for Santhi Vedula">SV</div>
              <div>
                <h3>Santhi Vedula</h3>
                <div className="role">Advisor – Academic Leadership</div>
                <p>Brings education and industry perspectives to shape MentorMe’s academic approach and learning programmes.</p>
              </div>
            </article>
            <article className="leader">
              <div className="portrait" aria-label="Portrait placeholder for Dr Sailaja">DS</div>
              <div>
                <h3>Dr Sailaja</h3>
                <div className="role">Advisor · Corporate Learning &amp; Leadership Development</div>
                <p>33 years of experience across industry, academia and government. Leadership coach, HR expert, speaker and facilitator.</p>
                <button
                  type="button"
                  className="more-btn"
                  aria-expanded={sailajaOpen}
                  aria-controls="bio-sailaja"
                  onClick={() => setSailajaOpen((v) => !v)}
                >
                  {sailajaOpen ? "Read Less" : "Read More"}
                </button>
                <p className={`bio-more${sailajaOpen ? " open" : ""}`} id="bio-sailaja">
                  Dr Sailaja holds two PhDs, three master’s degrees and two postgraduate diplomas. Her experience spans learning and development, academic leadership, human resources and emerging applications of AI.
                </p>
              </div>
            </article>
            <article className="leader">
              <div className="portrait placeholder" aria-label="Photo of Sasi Kumar Gantha coming soon">
                <span aria-hidden="true">♙</span>
                <small>PHOTO<br />COMING SOON</small>
              </div>
              <div>
                <h3>Sasi Kumar Gantha</h3>
                <div className="role">Advisor · Technology &amp; Digital Growth</div>
                <p>24 years of experience in technology and digital marketing, advising global companies with particular expertise in education businesses.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="wrap section-tight">
          <div className="eyebrow">Explore more</div>
          <h2 style={{ fontSize: "29px", margin: "11px 0" }}>More from MentorMe</h2>
          <div className="explore-grid">
            <a className="explore-link" href="https://www.mentormeright.com/"><span aria-hidden="true">▣</span>Career Library<span aria-hidden="true">→</span></a>
            <a className="explore-link" href="https://www.mentormeright.com/"><span aria-hidden="true">▤</span>AI &amp; Skills<span aria-hidden="true">→</span></a>
            <a className="explore-link" href="https://www.mentormeright.com/"><span aria-hidden="true">✈</span>Study Abroad<span aria-hidden="true">→</span></a>
            <a className="explore-link" href="https://www.mentormeright.com/contact"><span aria-hidden="true">⌂</span>Institutional Programs<span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section className="wrap cta">
          <div>
            <h2>Let’s build a clearer career path.</h2>
            <p>Explore guidance for students or partner with us for your institution.</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-white" href="/products">Explore Programs →</Link>
            <a className="btn btn-primary" href="https://wa.me/918188824440?text=I%20would%20like%20to%20discuss%20an%20institutional%20partnership%20with%20MentorMe.">Partner With MentorMe →</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-top">
            <Link className="brand" href="/">
              <img src="/assets/mentorme-white.png" alt="MentorMe logo" />
              <span>
                <span className="brand-title">MentorMe</span>
                <br />
                <span className="brand-sub">Turning Passions into Professions</span>
              </span>
            </Link>
            <nav className="footer-links" aria-label="Footer navigation">
              <Link href="/">Home</Link>
              <Link href="/products">Products</Link>
              <Link href="/about">About Us</Link>
              <a href="https://www.mentormeright.com/contact">Contact</a>
            </nav>
          </div>
          <div className="footer-bottom">
            <span>Hyderabad, India</span>
            <a href="tel:+918188824440">+91 81888 24440</a>
            <a href="https://www.mentormeright.com/">www.mentormeright.com</a>
            <span>© 2026 MentorMe</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
