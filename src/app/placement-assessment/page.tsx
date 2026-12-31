"use client";

import Link from "next/link";
import { useState } from "react";

const PLACEMENT_CSS = `
.placement-page{--navy:#102e47;--deep:#0b263d;--ink:#142e4b;--orange:#f26b0b;--gold:#ffad37;--blue:#eaf4fc;--cream:#fff5ed;--muted:#526779;--border:#e3e9ee;--shadow:0 10px 26px #12324c13;margin:0;min-height:100vh;font:15px/1.5 Inter,"Segoe UI",Arial,sans-serif;color:var(--ink);background:#fff;scroll-behavior:smooth}
.placement-page *,.placement-page *::before,.placement-page *::after{box-sizing:border-box}
.placement-page a{text-decoration:none;color:inherit}
.placement-page img{max-width:100%;display:block}
.placement-page button{font:inherit;cursor:pointer}
.placement-page .wrap{width:min(1160px,calc(100% - 44px));margin:auto}
.placement-page .site-header{background:var(--navy);color:white;position:relative;z-index:20}
.placement-page .nav{min-height:70px;display:flex;align-items:center;justify-content:flex-start;gap:24px}
.placement-page .brand{display:flex;align-items:center;gap:10px;flex-shrink:0;margin-right:0}
.placement-page .brand img{height:auto;width:84px;object-fit:contain}
.placement-page .brand-title{font-size:25px;font-weight:850;line-height:1;letter-spacing:-.8px}
.placement-page .brand-sub{font-size:9px;line-height:1.7}
.placement-page .links{display:flex;align-items:center;gap:22px;font-size:13px;font-weight:650;margin-left:auto}
.placement-page .links a:hover{color:#ffd3b3}
.placement-page .links .active{border-bottom:3px solid var(--orange);padding-bottom:8px}
.placement-page .menu{display:none;background:transparent;color:white;border:1px solid #adbdca;border-radius:8px;padding:4px 10px;font-size:24px}
.placement-page .btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:42px;border-radius:25px;padding:10px 20px;font-size:14px;font-weight:750;border:1.5px solid transparent;transition:transform .2s,box-shadow .2s}
.placement-page .btn:hover{transform:translateY(-2px);box-shadow:0 6px 15px #001b302b}
.placement-page .primary{background:linear-gradient(110deg,#ff9818,#ee6000);color:#fff}
.placement-page .outline{border-color:#274b6a;background:#fff;color:#173550}
.placement-page .outline-light{border-color:#fff;color:#fff;background:transparent}
.placement-page .links .nav-cta{background:var(--orange);padding:9px 18px;border-radius:20px;color:white!important}
.placement-page .breadcrumb{font-size:12px;padding:13px 0;color:#5c7080}
.placement-page .breadcrumb a:hover{color:var(--orange)}
.placement-page .hero{background:#eff4f8;position:relative;overflow:hidden}
.placement-page .hero-content{position:relative;min-height:370px;display:flex;align-items:center;z-index:1}
.placement-page .hero-art{position:absolute;inset:0;background-image:linear-gradient(90deg,#f6f8fc 0%,#f6f8fce6 18%,#f6f8fc63 34%,transparent 58%),url('/plcment/p1.jpeg');background-size:cover;background-position:center center}
.placement-page .hero-copy{position:relative;z-index:2;width:min(470px,48%);padding:18px 0 42px}
.placement-page .eyebrow{font-size:12px;letter-spacing:1.25px;text-transform:uppercase;font-weight:850;color:var(--navy)}
.placement-page .eyebrow:after{content:"";display:block;background:var(--orange);height:3px;width:76px;border-radius:3px;margin-top:8px}
.placement-page .hero h1{font-size:clamp(34px,4.3vw,57px);letter-spacing:-1.9px;line-height:1.02;margin:15px 0 8px}
.placement-page .hero h1 em{font-style:normal;color:var(--orange)}
.placement-page .hero .lead{font-size:17px;line-height:1.45;font-weight:650;max-width:425px;margin:12px 0}
.placement-page .hero p{max-width:430px;font-size:14px}
.placement-page .hero-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}
.placement-page .benefit-strip{background:linear-gradient(115deg,#f1f8fd,#e8f3fb);border-radius:18px;margin-top:17px;padding:19px 9px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}
.placement-page .benefit{min-height:106px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:6px 12px;border-right:1px solid #c6d6e3}
.placement-page .benefit:last-child{border:0}
.placement-page .benefit .ico{font-size:30px;line-height:1.1;color:var(--orange)}
.placement-page .benefit strong{font-size:14px;line-height:1.2;margin-top:11px}
.placement-page .benefit small{font-size:11px;line-height:1.32;color:#5a6a79;margin-top:5px}
.placement-page .section{margin-top:34px}
.placement-page .h2{font-size:29px;letter-spacing:-.7px;line-height:1.15;margin:0 0 16px}
.placement-page .h2:after{content:"";display:block;height:3px;width:76px;background:var(--orange);margin-top:9px}
.placement-page .section-intro{font-size:14px;color:var(--muted);margin:-5px 0 18px}
.placement-page .testimonials{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:20px}
.placement-page .testimonial{background:#f2f7fb;border:1px solid #e4eaf1;border-radius:17px;padding:20px;min-height:145px;display:flex;align-items:flex-start;gap:13px}
.placement-page .testimonial:nth-child(2){background:#fff6ef}
.placement-page .avatar{height:57px;width:57px;border-radius:50%;background:#dce7f0;display:grid;place-items:center;font-size:28px;flex-shrink:0}
.placement-page .testimonial .quote-mark{color:var(--orange);font-size:32px;font-family:Georgia;line-height:.9}
.placement-page .testimonial p{margin:4px 0 8px;font-size:13px;color:#3b536a}
.placement-page .testimonial strong{font-size:13px}
.placement-page .testimonial small{display:block;font-size:11px;color:var(--muted)}
.placement-page .features-layout{display:grid;grid-template-columns:55% 45%;gap:15px;align-items:center}
.placement-page .features{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}
.placement-page .feature{min-height:154px;padding:13px 9px;border-radius:15px;text-align:center;display:flex;flex-direction:column;align-items:center;border:1px solid var(--border);background:#f3f8fc}
.placement-page .feature:nth-child(4n+2),.placement-page .feature:nth-child(4n+4){background:#fff7f1}
.placement-page .feature .ico{font-size:29px;color:var(--orange);line-height:1.2}
.placement-page .feature strong{font-size:12px;line-height:1.25;margin-top:10px}
.placement-page .feature small{font-size:10.5px;color:var(--muted);line-height:1.37;margin-top:6px}
.placement-page .laptop{width:100%;max-height:460px;object-fit:contain;filter:drop-shadow(0 12px 14px #0c29492e)}
.placement-page .report-caption{text-align:center;font-size:11px;color:var(--muted);margin:-10px 0 0}
.placement-page .audience{background:#f1f7fc;border-radius:18px;padding:23px 20px;display:grid;grid-template-columns:18% repeat(3,1fr);align-items:center;gap:12px}
.placement-page .aud-item{display:flex;gap:11px;align-items:center;border-left:1px solid #bbccdc;padding-left:15px;min-height:90px}
.placement-page .aud-item .ico{font-size:30px;color:var(--orange)}
.placement-page .aud-item strong{display:block;font-size:14px}
.placement-page .aud-item small{display:block;font-size:11.5px;line-height:1.4;color:var(--muted)}
.placement-page .process{display:grid;grid-template-columns:20% 80%;align-items:center;gap:10px;padding:21px 7px}
.placement-page .steps{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.placement-page .step{min-height:144px;background:#f4f9fd;border-radius:70px 70px 18px 18px;text-align:center;padding:13px 11px;position:relative}
.placement-page .step:not(:last-child):after{content:'→';position:absolute;top:42%;right:-17px;font-size:25px;color:var(--orange)}
.placement-page .num{background:var(--orange);color:white;font-size:12px;font-weight:900;border-radius:50%;height:27px;width:27px;display:grid;place-items:center;margin:-23px auto 6px}
.placement-page .step .ico{font-size:30px;color:#2372a1}
.placement-page .step strong{display:block;font-size:13px;line-height:1.23}
.placement-page .step small{display:block;font-size:11px;color:var(--muted);line-height:1.3;margin-top:5px}
.placement-page .bottom-cta{margin:23px 0 0;background:linear-gradient(115deg,#0c3959,#0e2948);border-radius:19px;color:white;overflow:hidden;display:grid;grid-template-columns:55% 45%}
.placement-page .cta-left{padding:25px 28px}
.placement-page .cta-left h2{font-size:29px;line-height:1.08;margin:0 0 9px}
.placement-page .cta-left h2 span{color:var(--gold)}
.placement-page .cta-left p{margin:0 0 17px;color:#e0edf6;font-size:14px}
.placement-page .cta-actions{display:flex;gap:10px;flex-wrap:wrap}
.placement-page .teaser{border-left:1px solid #ffffff70;margin:24px 0;padding:0 22px}
.placement-page .teaser .pill{display:inline-block;background:var(--orange);padding:4px 13px;border-radius:20px;font-weight:750;font-size:11px;transform:rotate(-5deg)}
.placement-page .teaser h3{font-size:25px;line-height:1.2;margin:12px 0}
.placement-page .teaser p{font-size:13px;line-height:1.45;margin:0;color:#e1ecf2}
.placement-page footer{background:var(--deep);color:#fff;margin-top:26px;padding:19px 0 25px}
.placement-page .footer-top{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
.placement-page .footer-links{display:flex;gap:17px;flex-wrap:wrap;font-size:12px}
.placement-page .footer-bottom{margin-top:14px;padding-top:12px;border-top:1px solid #ffffff38;display:flex;gap:20px;flex-wrap:wrap;font-size:12px;color:#d8e4ee}
.placement-page .dev-note{margin-top:12px;color:#c9d7e0;font-size:11px}
@media(max-width:1050px){.placement-page .links{gap:11px;font-size:11px}.placement-page .features{grid-template-columns:repeat(2,1fr)}.placement-page .feature{min-height:125px}.placement-page .hero-copy{width:52%}.placement-page .hero-art{background-position:55% center}}
@media(max-width:750px){.placement-page .menu{display:block}.placement-page .nav{min-height:64px}.placement-page .links{display:none;position:absolute;top:64px;left:0;right:0;background:var(--navy);padding:18px 24px;flex-direction:column;align-items:flex-start;gap:15px}.placement-page .links.open{display:flex}.placement-page .hero-art{opacity:.6;background-position:65% center}.placement-page .hero-copy{width:100%;max-width:475px;padding:24px 0 40px}.placement-page .hero-copy:before{content:"";position:absolute;inset:0 -17px;background:#ffffffc9;z-index:-1;border-radius:12px}.placement-page .hero h1{font-size:40px}.placement-page .benefit-strip{grid-template-columns:repeat(2,1fr)}.placement-page .benefit{border-bottom:1px solid #c6d6e3}.placement-page .benefit:nth-child(2n){border-right:0}.placement-page .benefit:last-child{grid-column:span 2;border-bottom:0}.placement-page .testimonials{grid-template-columns:1fr}.placement-page .features-layout{grid-template-columns:1fr}.placement-page .laptop{max-height:340px}.placement-page .audience{grid-template-columns:1fr}.placement-page .aud-item{border-left:0;border-top:1px solid #c3d3e0;padding:13px 0}.placement-page .process{grid-template-columns:1fr}.placement-page .steps{grid-template-columns:repeat(2,1fr);row-gap:25px}.placement-page .step:nth-child(2):after{display:none}.placement-page .bottom-cta{grid-template-columns:1fr}.placement-page .teaser{border-left:none;border-top:1px solid #ffffff70;margin:0 24px 22px;padding:20px 0 0}}
@media(max-width:460px){.placement-page .wrap{width:calc(100% - 28px)}.placement-page .hero h1{font-size:34px}.placement-page .feature{min-height:135px}.placement-page .steps{gap:20px 9px}.placement-page .step:not(:last-child):after{display:none}.placement-page .btn{font-size:12px}.placement-page .benefit strong{font-size:12px}}
`;

export default function PlacementAssessmentPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="placement-page">
      <style dangerouslySetInnerHTML={{ __html: PLACEMENT_CSS }} />
      <header className="site-header">
        <div className="wrap nav">
          <Link href="/" className="brand" aria-label="MentorMe Homepage">
            <img src="/new-home-page-logo/logo%20(1).png" alt="MentorMe white logo" />
            <span>
              <span className="brand-title">MentorMe</span>
              <br />
              <span className="brand-sub">Turning Passions into Professions</span>
            </span>
          </Link>
          <button className="menu" id="menu" aria-controls="nav-links" aria-expanded={menuOpen} aria-label="Toggle menu" onClick={() => setMenuOpen((v) => !v)}>☰</button>
          <nav className={`links${menuOpen ? " open" : ""}`} id="nav-links" aria-label="Main navigation">
            <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link href="/products" className="active" onClick={() => setMenuOpen(false)}>Product</Link>
            <a href="https://wa.me/918188824440?text=Our%20college%20would%20like%20a%20demo%20of%20MentorMe%20Placement%20Assessment." className="nav-cta" target="_blank" rel="noopener noreferrer">Contact Us</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div aria-hidden="true" className="hero-art"></div>
          <div className="wrap">
            <div className="breadcrumb"><Link href="/">Home</Link> › <Link href="/products">Products</Link> › Placement Assessment (Colleges)</div>
            <div className="hero-content">
              <div className="hero-copy">
                <div className="eyebrow">For Colleges &amp; Universities</div>
                <h1>Placement<br /><em>Assessment</em></h1>
                <p className="lead">Assess • Identify • Prepare • Place</p>
                <p>Evaluate placement readiness, identify skill gaps and help students prepare confidently for campus recruitment.</p>
                <div className="hero-actions">
                  <a className="btn primary" href="/placement-assessment.html">Take Assessment Now →</a>
                  <a className="btn outline" href="#report">View Report Preview</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="wrap benefit-strip" aria-label="Assessment benefits">
          <div className="benefit"><span className="ico">◎</span><strong>Measure Placement Readiness</strong><small>Understand current student capabilities</small></div>
          <div className="benefit"><span className="ico">♧</span><strong>Identify Strengths &amp; Gaps</strong><small>Find areas for focused development</small></div>
          <div className="benefit"><span className="ico">▥</span><strong>Personalised Learning Path</strong><small>Translate insights into an action plan</small></div>
          <div className="benefit"><span className="ico">↗</span><strong>Improve Placement Outcomes</strong><small>Build targeted placement preparation</small></div>
          <div className="benefit"><span className="ico">▤</span><strong>Actionable College Insights</strong><small>Help placement teams plan interventions</small></div>
        </div>

        <section className="wrap testimonials" aria-label="Testimonials to be added">
          <article className="testimonial"><span className="avatar" aria-hidden="true">🎓</span><div><span className="quote-mark">“</span><p>[Insert approved student testimonial about skill-gap clarity and placement preparation.]</p><strong>[Student name]</strong><small>[Course, college] • Placeholder – replace before publishing</small></div></article>
          <article className="testimonial"><span className="avatar" aria-hidden="true">🏫</span><div><span className="quote-mark">“</span><p>[Insert approved college or placement officer testimonial about insights and training interventions.]</p><strong>[Institution representative]</strong><small>[Designation, college] • Placeholder – replace before publishing</small></div></article>
        </section>

        <section className="wrap section" id="report">
          <h2 className="h2">What You Get</h2>
          <p className="section-intro">A placement-focused assessment experience for students, faculty and training &amp; placement teams.</p>
          <div className="features-layout">
            <div className="features">
              <article className="feature"><span className="ico">☷</span><strong>Comprehensive Assessment</strong><small>Aptitude, reasoning and relevant job-readiness dimensions</small></article>
              <article className="feature"><span className="ico">◎</span><strong>Placement Readiness Insights</strong><small>Understand overall and skill-level readiness</small></article>
              <article className="feature"><span className="ico">▱</span><strong>Strengths &amp; Improvement Areas</strong><small>Identify priority areas for preparation</small></article>
              <article className="feature"><span className="ico">↗</span><strong>Personalised Learning Plan</strong><small>Guidance to focus preparation effort</small></article>
              <article className="feature"><span className="ico">♧</span><strong>Role-Fit Insights</strong><small>Explore alignment with relevant job roles</small></article>
              <article className="feature"><span className="ico">▥</span><strong>Batch &amp; Program Analytics</strong><small>Institution-level summaries where configured</small></article>
              <article className="feature"><span className="ico">⚙</span><strong>College Program Options</strong><small>Discuss assessment scope for different cohorts</small></article>
              <article className="feature"><span className="ico">▣</span><strong>Interview Studio</strong><small>AI mock-interview experience — coming soon</small></article>
            </div>
            <div>
              <img className="laptop" src="/plcment/p2.jpeg" alt="Illustrative MentorMe Placement Readiness Report on a laptop, displaying readiness scores, skills and role-fit areas" />
              <p className="report-caption">Illustrative report visual. Scores are examples and not student results.</p>
            </div>
          </div>
        </section>

        <section className="wrap section audience" aria-label="Who it is for">
          <h2 className="h2">Ideal For</h2>
          <div className="aud-item"><span className="ico">🎓</span><div><strong>College Students</strong><small>Understand skills and prioritise placement preparation.</small></div></div>
          <div className="aud-item"><span className="ico">♧</span><div><strong>Colleges &amp; T&amp;P Teams</strong><small>Identify cohort needs and plan targeted training.</small></div></div>
          <div className="aud-item"><span className="ico">▤</span><div><strong>Academic Departments</strong><small>Support employability initiatives across programs.</small></div></div>
        </section>

        <section className="wrap section process">
          <h2 className="h2">How It Works</h2>
          <div className="steps">
            <article className="step"><span className="num">1</span><span className="ico">▣</span><strong>Set Up</strong><small>Discuss requirements, student groups and assessment scope.</small></article>
            <article className="step"><span className="num">2</span><span className="ico">♧</span><strong>Students Take the Test</strong><small>Complete the assessment online.</small></article>
            <article className="step"><span className="num">3</span><span className="ico">▥</span><strong>Review Reports &amp; Insights</strong><small>Understand strengths, gaps and readiness.</small></article>
            <article className="step"><span className="num">4</span><span className="ico">◎</span><strong>Plan Interventions</strong><small>Prioritise training and track progress.</small></article>
          </div>
        </section>

        <section className="wrap bottom-cta">
          <div className="cta-left">
            <h2>Build a <span>Placement-Ready Campus</span></h2>
            <p>Assess today. Prepare better. Support stronger campus placements.</p>
            <div className="cta-actions">
              <a className="btn primary" href="/placement-assessment.html">Take Assessment Now →</a>
              <a className="btn outline-light" href="https://wa.me/918188824440?text=Please%20share%20the%20Placement%20Assessment%20sample%20report." rel="noopener noreferrer" target="_blank">Request Sample Report</a>
            </div>
          </div>
          <div className="teaser">
            <span className="pill">Coming Soon</span>
            <h3>Interview Studio</h3>
            <p>AI-powered mock interviews for role-specific preparation, with planned pathways in technology, finance, accounting and banking.</p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="footer-top">
            <Link href="/" className="brand">
              <img src="/new-home-page-logo/logo%20(1).png" alt="MentorMe white logo" />
              <span>
                <span className="brand-title">MentorMe</span>
                <br />
                <span className="brand-sub">Turning Passions into Professions</span>
              </span>
            </Link>
            <nav className="footer-links" aria-label="Footer navigation">
              <Link href="/">Home</Link>
              <Link href="/products">Product</Link>
            </nav>
          </div>
          <div className="footer-bottom">
            <a href="https://www.mentormeright.com/" target="_blank" rel="noopener noreferrer">www.mentormeright.com</a>
            <a href="tel:+918188824440">+91 81888 24440</a>
            <a href="mailto:info@mentormeright.com">info@mentormeright.com</a>
          </div>
          <div className="dev-note">Implementation note: replace testimonial placeholders and enquiry/sample-report links with approved copy and live destinations. The preview is illustrative; product capabilities should be confirmed before publication.</div>
        </div>
      </footer>
    </div>
  );
}
