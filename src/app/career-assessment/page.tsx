"use client";

import Link from "next/link";
import { useState } from "react";

const CAREER_ASSESSMENT_CSS = `
.career-assessment-page{--navy:#102e47;--navy-dark:#0e283e;--ink:#102744;--orange:#eb6b12;--orange-deep:#da5406;--paper:#fffdfb;--cream:#fff4ea;--blue:#eef4fb;--muted:#4a5b6c;--border:#e7e7e9;--round:18px;margin:0;min-height:100vh;background:var(--paper);color:var(--ink);font-family:Inter,'Segoe UI',Arial,sans-serif;line-height:1.44;scroll-behavior:smooth}
.career-assessment-page *,.career-assessment-page *::before,.career-assessment-page *::after{box-sizing:border-box}
.career-assessment-page a{text-decoration:none;color:inherit}
.career-assessment-page img{max-width:100%}
.career-assessment-page button{font:inherit;cursor:pointer}
.career-assessment-page .container{width:min(1180px,calc(100% - 44px));margin-inline:auto}
.career-assessment-page .site-header{background:var(--navy);color:#fff;position:sticky;top:0;z-index:50}
.career-assessment-page .nav{display:flex;align-items:center;justify-content:flex-start;min-height:66px;gap:24px}
.career-assessment-page .brand{display:flex;align-items:center;gap:9px;flex-shrink:0;margin-right:0}
.career-assessment-page .brand img{width:84px;height:auto;object-fit:contain}
.career-assessment-page .brand-title{display:block;font-weight:800;font-size:25px;letter-spacing:-.9px;line-height:1.05}
.career-assessment-page .brand-tagline{display:block;font-size:9px;white-space:nowrap}
.career-assessment-page .nav-links{display:flex;align-items:center;gap:23px;font-size:13px;font-weight:600;margin-left:auto}
.career-assessment-page .nav-links a[aria-current="page"]{border-bottom:3px solid var(--orange);padding-bottom:7px}
.career-assessment-page .nav-links a:hover{color:#ffd5b9}
.career-assessment-page .nav-btn,.career-assessment-page .button.primary{background:linear-gradient(180deg,#ff8b13,#e85a06);color:#fff}
.career-assessment-page .nav-btn{padding:9px 17px;border-radius:24px;white-space:nowrap;font-size:13px;font-weight:700}
.career-assessment-page .mobile-menu{display:none;border:1px solid #ffffff77;border-radius:8px;background:none;color:#fff;padding:5px 10px;font-size:23px}
.career-assessment-page .button{display:inline-flex;gap:10px;justify-content:center;align-items:center;border-radius:26px;min-height:43px;padding:10px 22px;font-size:14px;font-weight:750;border:1.5px solid transparent;transition:transform .17s,box-shadow .17s}
.career-assessment-page .button:hover{transform:translateY(-2px);box-shadow:0 5px 14px #061c321c}
.career-assessment-page .button.secondary{background:#fff;color:var(--ink);border-color:#1d4262}
.career-assessment-page .button.ghost{background:transparent;color:white;border-color:#fff}
.career-assessment-page .button:focus-visible,.career-assessment-page a:focus-visible,.career-assessment-page .mobile-menu:focus-visible{outline:3px solid #ffb365;outline-offset:3px}
.career-assessment-page .hero{background:linear-gradient(95deg,#fcfbfc 0%,#f6f7fb 42%,#e4ebf4 100%);overflow:hidden}
.career-assessment-page .hero-layout{min-height:365px;display:grid;grid-template-columns:49% 51%;align-items:stretch}
.career-assessment-page .hero-content{padding:27px 0 30px;position:relative;z-index:1}
.career-assessment-page .eyebrow{font-weight:850;font-size:14px;letter-spacing:.35px}
.career-assessment-page .underline{height:3px;background:var(--orange);width:72px;margin:9px 0 17px}
.career-assessment-page .hero h1{font-size:clamp(31px,3.3vw,48px);line-height:1.07;letter-spacing:-1.2px;margin:0 0 16px;font-weight:850;max-width:555px}
.career-assessment-page .hero p{font-size:16px;line-height:1.42;max-width:480px;margin:0;color:#243b50}
.career-assessment-page .hero-actions{display:flex;gap:11px;margin-top:25px;flex-wrap:wrap}
.career-assessment-page .hero-visual{background:linear-gradient(to right,#f7f8fa 0%,#f7f8fa00 13%),url('/cm/images.jpeg') center center / cover no-repeat;min-height:365px}
.career-assessment-page .benefit-strip{margin-top:11px;display:grid;grid-template-columns:repeat(5,1fr);border-radius:18px;background:#fff2e8;overflow:hidden;padding:15px 8px}
.career-assessment-page .benefit{padding:0 11px;text-align:center;border-right:1px solid #cdbfba;min-height:110px;display:flex;flex-direction:column;align-items:center;justify-content:center}
.career-assessment-page .benefit:last-child{border-right:0}
.career-assessment-page .benefit .icon{font-size:34px;line-height:1.1;color:var(--orange);margin-bottom:7px}
.career-assessment-page .benefit:nth-child(even) .icon{color:#173c61}
.career-assessment-page .benefit b{font-size:14px;line-height:1.25;max-width:170px}
.career-assessment-page .testimonials{display:grid;grid-template-columns:repeat(2,1fr);gap:15px;margin-top:18px}
.career-assessment-page .testimonial{min-height:134px;display:flex;align-items:center;gap:17px;border:1px solid #dddce2;border-radius:17px;background:#fff;padding:18px 22px}
.career-assessment-page .avatar-placeholder{flex:0 0 76px;height:76px;border-radius:50%;background:#eff3fa;display:grid;place-items:center;color:#7f8ea0;font-size:31px;border:1px dashed #becbd6;overflow:hidden}
.career-assessment-page .avatar-placeholder img{width:100%;height:100%;object-fit:cover;border-radius:50%}
.career-assessment-page .testimonial-copy{flex:1}
.career-assessment-page .quotation{color:var(--orange);font-size:32px;font-weight:bold;line-height:.7}
.career-assessment-page .testimony{font-size:13px;font-style:italic;margin:7px 0 9px;color:#3c4d60}
.career-assessment-page .byline{font-weight:800;font-size:12px}
.career-assessment-page .byline small{font-weight:400;color:#6c7887;display:block;margin-top:2px}
.career-assessment-page .editorial-note{font-size:11px;color:#667585;margin:6px 0 0}
.career-assessment-page .section{padding-top:26px}
.career-assessment-page .section-heading{margin:0;font-size:30px;letter-spacing:-.7px;line-height:1.15}
.career-assessment-page .section-heading:after{content:"";display:block;width:64px;height:3px;background:var(--orange);margin:9px 0 15px}
.career-assessment-page .features-report{display:grid;grid-template-columns:65% 35%;gap:20px;align-items:center}
.career-assessment-page .features-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
.career-assessment-page .feature{background:linear-gradient(135deg,#fff1e5,#fff9f2);border-radius:16px;min-height:111px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px;padding:12px 8px}
.career-assessment-page .feature:nth-child(3n+2){background:linear-gradient(135deg,#f1f4f8,#fbfbfd)}
.career-assessment-page .feature-icon{font-size:29px;color:var(--orange)}
.career-assessment-page .feature b{font-size:13px;line-height:1.24}
.career-assessment-page .report-image{width:100%;height:295px;object-fit:cover;object-position:top center;border-radius:8px;filter:drop-shadow(0 10px 15px #1732462b)}
.career-assessment-page .audience-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.career-assessment-page .audience{border-radius:17px;background:#f4f2f7;display:flex;align-items:center;gap:15px;min-height:105px;padding:18px}
.career-assessment-page .audience:nth-child(2){background:#f9f1ed}
.career-assessment-page .audience:nth-child(3){background:#eef3f9}
.career-assessment-page .audience-icon{font-size:36px;flex:0 0 58px;text-align:center}
.career-assessment-page .audience h3{margin:0 0 5px;font-size:15px;line-height:1.15}
.career-assessment-page .audience p{margin:0;font-size:12px;color:var(--muted)}
.career-assessment-page .process{display:grid;grid-template-columns:25% 75%;gap:15px;margin:24px auto 0;align-items:center}
.career-assessment-page .process-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;background:#fff4ea;border-radius:20px;padding:15px 11px}
.career-assessment-page .process-step{text-align:center;position:relative;padding:2px 9px}
.career-assessment-page .process-step:not(:last-child):after{content:"›";position:absolute;right:-9px;top:32%;font-size:30px;color:var(--orange)}
.career-assessment-page .process-step .num{width:27px;height:27px;border-radius:50%;background:var(--orange);color:#fff;font-weight:900;display:grid;place-items:center;margin:auto auto 5px}
.career-assessment-page .process-step .step-icon{font-size:26px;color:#21476d}
.career-assessment-page .process-step b{font-size:13px;display:block;margin:4px auto}
.career-assessment-page .process-step small{display:block;color:#516479;font-size:11px}
.career-assessment-page .skyline{margin-top:22px;height:88px;background:linear-gradient(180deg,#e8eef6 0%,#d7e3ef 100%)}
.career-assessment-page .closing{background:var(--navy);color:#fff;padding:21px 0}
.career-assessment-page .closing-inner{display:flex;justify-content:space-between;gap:25px;align-items:center}
.career-assessment-page .closing h2{margin:0;font-size:24px;line-height:1.15;max-width:390px}
.career-assessment-page .closing .buttons{display:flex;gap:14px;flex-wrap:wrap}
.career-assessment-page .footer{background:#0c2439;color:white;padding:20px 0}
.career-assessment-page .footer-content{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}
.career-assessment-page .footer-links{display:flex;gap:15px;flex-wrap:wrap;font-size:12px}
.career-assessment-page .footer-details{margin-top:12px;padding-top:12px;border-top:1px solid #ffffff28;font-size:12px;color:#e2e8ee;display:flex;gap:28px;flex-wrap:wrap}
@media(max-width:1000px){.career-assessment-page .nav-links{gap:11px;font-size:11px}.career-assessment-page .features-report{grid-template-columns:1fr 280px}.career-assessment-page .feature b{font-size:12px}.career-assessment-page .hero-layout{grid-template-columns:51% 49%}.career-assessment-page .hero h1{font-size:39px}}
@media(max-width:760px){.career-assessment-page .mobile-menu{display:block}.career-assessment-page .nav-links{display:none;position:absolute;left:0;right:0;top:66px;padding:15px 25px;background:var(--navy);flex-direction:column;align-items:flex-start;gap:17px;box-shadow:0 10px 20px #071b2b24}.career-assessment-page .nav-links.open{display:flex}.career-assessment-page .nav-btn{margin-left:auto}.career-assessment-page .hero-layout{grid-template-columns:1fr}.career-assessment-page .hero-content{padding:25px 0 12px}.career-assessment-page .hero-visual{min-height:260px;background-position:center 47%}.career-assessment-page .benefit-strip{grid-template-columns:repeat(3,1fr)}.career-assessment-page .benefit:nth-child(3){border-right:0}.career-assessment-page .benefit:nth-child(n+4){border-top:1px solid #d6cac4;padding-top:8px}.career-assessment-page .testimonials{grid-template-columns:1fr}.career-assessment-page .features-report{grid-template-columns:1fr}.career-assessment-page .features-grid{grid-template-columns:repeat(4,1fr)}.career-assessment-page .report-image{width:min(330px,100%);margin:auto;display:block}.career-assessment-page .audience-grid{grid-template-columns:1fr}.career-assessment-page .process{grid-template-columns:1fr}.career-assessment-page .closing-inner{flex-direction:column;align-items:flex-start}}
@media(max-width:550px){.career-assessment-page .container{width:calc(100% - 28px)}.career-assessment-page .brand img{width:60px;height:auto}.career-assessment-page .brand-title{font-size:19px}.career-assessment-page .brand-tagline{font-size:8px}.career-assessment-page .nav{gap:7px;min-height:64px}.career-assessment-page .nav-links{top:64px}.career-assessment-page .nav-btn{font-size:11px;padding:8px 10px}.career-assessment-page .hero h1{font-size:35px}.career-assessment-page .hero-actions .button{width:100%}.career-assessment-page .benefit-strip{grid-template-columns:repeat(2,1fr)}.career-assessment-page .benefit{border-bottom:1px solid #d6cac4}.career-assessment-page .benefit:nth-child(2n){border-right:0}.career-assessment-page .benefit:nth-child(3){border-right:1px solid #d6cac4}.career-assessment-page .benefit:last-child{grid-column:1/-1;border:0}.career-assessment-page .testimonial{padding:14px;gap:10px}.career-assessment-page .avatar-placeholder{flex-basis:53px;height:53px}.career-assessment-page .features-grid{grid-template-columns:repeat(2,1fr)}.career-assessment-page .process-steps{grid-template-columns:repeat(2,1fr);row-gap:16px}.career-assessment-page .process-step:nth-child(2):after{display:none}.career-assessment-page .closing .buttons,.career-assessment-page .closing .button{width:100%}}
@media(prefers-reduced-motion:reduce){.career-assessment-page html{scroll-behavior:auto}.career-assessment-page .button{transition:none}}
`;

export default function CareerAssessmentPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="career-assessment-page">
      <style dangerouslySetInnerHTML={{ __html: CAREER_ASSESSMENT_CSS }} />
      <header className="site-header">
        <div className="container nav">
          <Link className="brand" href="/" aria-label="MentorMe homepage">
            <img src="/new-home-page-logo/logo%20(1).png" alt="MentorMe logo" />
            <span>
              <span className="brand-title">MentorMe</span>
              <span className="brand-tagline">Turning Passions into Professions</span>
            </span>
          </Link>
          <button className="mobile-menu" type="button" aria-label="Toggle menu" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen((v) => !v)}>☰</button>
          <nav className={`nav-links${menuOpen ? " open" : ""}`} id="site-nav" aria-label="Main navigation">
            <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link href="/products" aria-current="page" onClick={() => setMenuOpen(false)}>Products</Link>
          </nav>
          <a className="nav-btn" href="https://wa.me/918188824440?text=Hello%20MentorMe%2C%20I%20would%20like%20information%20about%20the%20Commerce%20and%20Management%20Assessment." target="_blank" rel="noopener noreferrer">Contact Us</a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-layout">
            <div className="hero-content">
              <div className="eyebrow">Commerce &amp; Management Assessment</div>
              <div className="underline"></div>
              <h1>Discover the best career paths in <span style={{ whiteSpace: "nowrap" }}>Commerce &amp;</span> Management</h1>
              <p>A structured career assessment to help undergraduate and postgraduate students explore career options, understand their strengths and plan their future.</p>
              <div className="hero-actions">
                <a className="button primary" href="/payment?next=/career-intelligence.html&type=career_assessment">Take Assessment Now <span aria-hidden="true">→</span></a>
                <a className="button secondary" href="#report-preview">◉ View Sample Report</a>
              </div>
            </div>
            <div className="hero-visual" role="img" aria-label="Commerce and management students collaborating around a laptop"></div>
          </div>
        </section>

        <div className="container">
          <section className="benefit-strip" aria-label="Five core benefits">
            <div className="benefit"><span className="icon" aria-hidden="true">◎</span><b>Discover Your Interests &amp; Strengths</b></div>
            <div className="benefit"><span className="icon" aria-hidden="true">▥</span><b>Explore 45+ Career Options</b></div>
            <div className="benefit"><span className="icon" aria-hidden="true">♧</span><b>Get a Personalised Roadmap</b></div>
            <div className="benefit"><span className="icon" aria-hidden="true">▤</span><b>Find the Right Institutions</b></div>
            <div className="benefit"><span className="icon" aria-hidden="true">₹</span><b>Plan Your Career Economics</b></div>
          </section>

          <section className="testimonials" aria-label="Student testimonials">
            <article className="testimonial">
              <div className="avatar-placeholder" aria-hidden="true">👤</div>
              <div className="testimonial-copy">
                <span className="quotation">“</span>
                <p className="testimony">Add a verified testimonial from a B.Com / M.Com student here. Describe how the assessment helped the student discover suitable careers.</p>
                <div className="byline">Student testimonial 1 <small>Replace with actual name, college and consented photo</small></div>
              </div>
            </article>
            <article className="testimonial">
              <div className="avatar-placeholder" aria-hidden="true">👤</div>
              <div className="testimonial-copy">
                <span className="quotation">“</span>
                <p className="testimony">Add a verified testimonial from a BBA / MBA student here. Highlight career options, strengths or the personalised roadmap.</p>
                <div className="byline">Student testimonial 2 <small>Replace with actual name, college and consented photo</small></div>
              </div>
            </article>
          </section>
          <p className="editorial-note">Testimonials above are placeholders and must be replaced before publication.</p>

          <section className="section features-report" id="report-preview">
            <div>
              <h2 className="section-heading">What You Get</h2>
              <div className="features-grid">
                <div className="feature"><span className="feature-icon" aria-hidden="true">🏆</span><b>Top 5 Career Recommendations</b></div>
                <div className="feature"><span className="feature-icon" aria-hidden="true">♧</span><b>Academic Roadmap</b></div>
                <div className="feature"><span className="feature-icon" aria-hidden="true">▤</span><b>Recommended Institutions</b></div>
                <div className="feature"><span className="feature-icon" aria-hidden="true">₹</span><b>Salary Insights &amp; Career Economics</b></div>
                <div className="feature"><span className="feature-icon" aria-hidden="true">▥</span><b>Investment Plan</b></div>
                <div className="feature"><span className="feature-icon" aria-hidden="true">◎</span><b>Global Education Options</b></div>
                <div className="feature"><span className="feature-icon" aria-hidden="true">✧</span><b>Skills &amp; Development Priorities</b></div>
                <div className="feature"><span className="feature-icon" aria-hidden="true">✓</span><b>Detailed Assessment Report</b></div>
              </div>
            </div>
            <div>
              <img className="report-image" alt="Illustrative MentorMe Commerce and Management career assessment report with top career matches" src="/cm/image1.jpeg" />
              <p className="editorial-note">Illustrative report artwork; career-fit scores are not actual assessment outcomes.</p>
            </div>
          </section>

          <section className="section">
            <h2 className="section-heading">Who Is It For?</h2>
            <div className="audience-grid">
              <article className="audience"><div className="audience-icon" aria-hidden="true">🎓</div><div><h3>Commerce &amp; Management Students</h3><p>B.Com, BBA, M.Com, MBA and related programs exploring finance, accounting, consulting and more.</p></div></article>
              <article className="audience"><div className="audience-icon" aria-hidden="true">👪</div><div><h3>Parents</h3><p>Understand your student's interests and potential career directions with greater clarity.</p></div></article>
              <article className="audience"><div className="audience-icon" aria-hidden="true">🏛</div><div><h3>Colleges &amp; Institutions</h3><p>Offer structured career exploration and informed academic guidance to students.</p></div></article>
            </div>
          </section>

          <section className="process" aria-label="Assessment process">
            <div><h2 className="section-heading">The Assessment Process</h2></div>
            <div className="process-steps">
              <div className="process-step"><div className="num">1</div><div className="step-icon" aria-hidden="true">▣</div><b>Take the Assessment</b><small>90 questions, approximately 60 minutes</small></div>
              <div className="process-step"><div className="num">2</div><div className="step-icon" aria-hidden="true">▥</div><b>Get Your Personalised Report</b><small>Your aptitude, interests and workstyle insights</small></div>
              <div className="process-step"><div className="num">3</div><div className="step-icon" aria-hidden="true">◎</div><b>Explore Career Options &amp; Roadmap</b><small>Understand recommended career paths</small></div>
              <div className="process-step"><div className="num">4</div><div className="step-icon" aria-hidden="true">🎓</div><b>Plan Your Next Steps</b><small>Set priorities for your academic and career journey</small></div>
            </div>
          </section>
        </div>

        <div className="skyline" aria-hidden="true"></div>
        <section className="closing">
          <div className="container closing-inner">
            <h2>Make informed career choices for a brighter future</h2>
            <div className="buttons">
              <a className="button primary" href="/payment?next=/career-intelligence.html&type=career_assessment">Take Assessment Now →</a>
              <a className="button ghost" href="https://wa.me/918188824440?text=I%20want%20details%20of%20MentorMe%20Commerce%20and%20Management%20Assessment" target="_blank" rel="noopener noreferrer">◉ Talk to us on WhatsApp</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <Link href="/" className="brand">
              <img src="/new-home-page-logo/logo%20(1).png" alt="MentorMe" />
              <span>
                <span className="brand-title">MentorMe</span>
                <span className="brand-tagline">Turning Passions into Professions</span>
              </span>
            </Link>
            <nav className="footer-links" aria-label="Footer navigation">
              <Link href="/">Home</Link>
              <Link href="/products">Products</Link>
              <Link href="/career-assessment-k12">K–12 Assessment</Link>
              <Link href="/#contact">Contact</Link>
            </nav>
          </div>
          <div className="footer-details">
            <a href="https://www.mentormeright.com" target="_blank" rel="noopener noreferrer">www.mentormeright.com</a>
            <a href="tel:+918188824440">+91 81888 24440</a>
            <a href="mailto:info@mentormeright.com">info@mentormeright.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
