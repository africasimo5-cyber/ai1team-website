"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { Plus_Jakarta_Sans } from "next/font/google";

// Navbar and Footer are rendered by app/layout.js on this route, so they are
// not rendered again here (same as /bizos).

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--cr-font",
});

// Set to true once there is a real, approved creator story and photo.
const SHOW_SPOTLIGHT = false;

const CAL_LINK = "emmanuel-ai1team/free-creator-monetisation-call";
const CAL_NAMESPACE = "free-creator-monetisation-call";

const styles = `
.cr{--ease:cubic-bezier(.16,1,.3,1);font-family:var(--cr-font),system-ui,-apple-system,"Segoe UI",sans-serif;background:#F8FAFF;color:#0B1730;overflow-x:hidden}
.cr *{box-sizing:border-box}
.cr h1,.cr h2,.cr h3{font-family:inherit}
.cr p{color:#3b4660}
.cr-wrap{max-width:1120px;margin:0 auto;padding:0 32px}

/* ── SECTION RHYTHM ── */
.cr-s{padding:120px 0}
.cr-alt{background:#fff;border-top:1px solid #E6EDF9;border-bottom:1px solid #E6EDF9}
.cr-eyebrow{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:700;color:#2E6DB4;text-transform:uppercase;letter-spacing:.08em}
.cr-eyebrow::before{content:"";width:28px;height:3px;background:#FFB400;border-radius:2px}
.cr-h2{margin:14px 0 0;font-size:44px;line-height:1.12;font-weight:800;letter-spacing:-.02em;color:#13264F;max-width:780px}
.cr-head{margin-bottom:56px}
.cr-hl{background:linear-gradient(#FFB400,#FFB400) no-repeat left 92%/100% .3em;-webkit-box-decoration-break:clone;box-decoration-break:clone;transition:background-size .9s var(--ease) .35s}
.cr-ready .cr-rv:not(.cr-in) .cr-hl{background-size:0 .3em}

/* ── SCROLL REVEAL ── */
.cr-ready .cr-rv{transition:opacity .8s var(--ease) var(--d,0ms),transform .8s var(--ease) var(--d,0ms)}
.cr-ready .cr-rv:not(.cr-in){opacity:0;transform:translateY(32px)}
.cr-ready .cr-rv:hover{transition-delay:0ms}

/* ── BUTTONS ── */
.cr-btn{position:relative;overflow:hidden;display:inline-block;border:0;cursor:pointer;font-family:inherit;font-weight:700;font-size:16px;line-height:1.2;border-radius:999px;padding:16px 32px;text-decoration:none;transition:transform .25s var(--ease),box-shadow .25s ease}
.cr-btn:hover{transform:translateY(-3px)}
.cr-btn:focus-visible,.cr a:focus-visible,.cr-tab:focus-visible{outline:3px solid #2E6DB4;outline-offset:3px}
.cr-btn-navy{background:#13264F;color:#fff;box-shadow:0 8px 20px -10px rgba(19,38,79,.7)}
.cr-btn-navy:hover{box-shadow:0 14px 28px -10px rgba(19,38,79,.75)}
.cr-btn-amber{background:#FFB400;color:#13264F;font-weight:800;animation:crRing 2.8s ease-out infinite}
.cr-btn-amber::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);animation:crShine 4s ease-in-out infinite}
.cr-btn-ghost{background:#fff;color:#0B1730;border:1px solid #D8DADE;font-weight:600}
.cr-cta-row{margin-top:56px;display:flex;flex-wrap:wrap;gap:14px 20px;align-items:center}
.cr-note{font-size:14px;color:#5B6578}

/* ── HERO ── */
.cr-hero{display:flex;flex-wrap:wrap;gap:56px;align-items:center;padding:56px 0 104px}
.cr-hero-l{flex:1 1 460px;min-width:0}
.cr-hero-r{flex:1 1 400px;min-width:0}
.cr-pill{display:inline-block;background:#EFF6FF;color:#1A3C6E;border-radius:999px;padding:8px 16px;font-size:13px;font-weight:700;letter-spacing:.02em}
.cr-h1{margin:22px 0 0;font-size:60px;line-height:1.05;font-weight:800;letter-spacing:-.02em;color:#13264F}
.cr-h1 .cr-hl{animation:crDraw 1s var(--ease) .9s both}
.cr-lead{margin:22px 0 0;font-size:19px;line-height:1.6}
.cr-up{animation:crUp .9s var(--ease) both}
.cr-plan{background:#fff;border:1px solid #E1E8F5;border-radius:16px;padding:28px;box-shadow:0 30px 60px -30px rgba(19,38,79,.35);animation:crFloat 7s ease-in-out infinite}
.cr-plan-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;gap:12px}
.cr-tag{font-size:11px;font-weight:700;color:#2E6DB4;background:#EFF6FF;border-radius:999px;padding:4px 10px;white-space:nowrap}
.cr-step{border:1px solid #E1E8F5;border-radius:12px;padding:16px;margin-bottom:12px;animation:crGlow 7.5s ease-in-out infinite}
.cr-step:nth-of-type(3){animation-delay:2.5s}
.cr-step:nth-of-type(4){animation-delay:5s}
.cr-step:last-child{margin-bottom:0}
.cr-step-k{font-size:12px;font-weight:700;color:#2E6DB4;text-transform:uppercase;letter-spacing:.06em}
.cr-step-t{margin-top:6px;font-weight:700;font-size:16px;color:#0B1730}
.cr-step-d{margin-top:4px;font-size:14px;line-height:1.5;color:#5B6578}

/* ── MARQUEE STRIP ── */
.cr-strip{background:#13264F;color:#fff;overflow:hidden}
.cr-marq{display:flex;width:max-content;animation:crMarq 32s linear infinite}
.cr-strip:hover .cr-marq{animation-play-state:paused}
.cr-marq-set{display:flex;flex:none}
.cr-marq-i{display:flex;align-items:center;gap:12px;padding:26px 36px;font-size:15px;font-weight:600;white-space:nowrap}
.cr-dot{width:9px;height:9px;border-radius:50%;background:#FFB400;animation:crPulse 2.2s ease-in-out infinite;flex:none}

/* ── CARDS ── */
.cr-grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px}
.cr-grid4{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px}
.cr-card{background:#fff;border:1px solid #E1E8F5;border-radius:14px;padding:32px;transition:transform .35s var(--ease),box-shadow .35s ease,border-color .35s ease}
.cr-alt .cr-card{background:#F8FAFF}
.cr-card:hover,.cr-soft:hover{transform:translateY(-8px);box-shadow:0 26px 50px -26px rgba(19,38,79,.35);border-color:#FFB400}
.cr-card-t{font-weight:700;font-size:18px;color:#13264F}
.cr-card-p{margin:10px 0 0;font-size:15px;line-height:1.65}
.cr-soft{background:#EFF6FF;border:1px solid transparent;border-radius:14px;padding:32px;transition:transform .35s var(--ease),box-shadow .35s ease,border-color .35s ease}
.cr-num{display:inline-block;background:#FFB400;color:#13264F;border-radius:999px;padding:4px 12px;font-weight:800;font-size:13px}
.cr-soft-t{margin-top:12px;font-weight:700;font-size:19px;color:#13264F}
.cr-how{position:relative;padding-top:22px}
.cr-how::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:#FFB400;transform-origin:left;transition:transform 1s var(--ease) calc(var(--d,0ms) + 200ms)}
.cr-ready .cr-rv:not(.cr-in).cr-how::before{transform:scaleX(0)}
.cr-how-k{font-weight:800;font-size:15px;color:#2E6DB4}
.cr-how-t{margin-top:8px;font-weight:700;font-size:19px;color:#13264F}

/* ── SHIFT DEMO ── */
.cr-shift2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:56px;align-items:center}
.cr-tabs{display:inline-flex;background:#EFF6FF;border-radius:999px;padding:5px;gap:4px}
.cr-tab{border:0;cursor:pointer;font-family:inherit;font-weight:700;font-size:14px;border-radius:999px;padding:11px 22px;background:transparent;color:#5B6578;transition:background .3s ease,color .3s ease}
.cr-tab.on{background:#13264F;color:#fff}
.cr-prog{margin-top:14px;height:3px;border-radius:2px;background:#E1E8F5;overflow:hidden;max-width:300px}
.cr-prog span{display:block;height:100%;background:#FFB400;transform-origin:left;animation:crProg 5.4s linear both}
.cr-sh-copy{margin-top:30px;animation:crFade .6s var(--ease) both}
.cr-sh-copy h3{font-size:30px;line-height:1.15;font-weight:800;letter-spacing:-.01em;color:#13264F}
.cr-sh-copy ul{list-style:none;margin:20px 0 0;padding:0;display:flex;flex-direction:column;gap:14px}
.cr-sh-copy li{display:flex;gap:12px;font-size:16px;line-height:1.5;color:#3b4660}
.cr-sh-copy li b{flex:none;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;margin-top:2px}
.cr-sh-copy.bad li b{background:#F1F4FA;color:#5B6578}
.cr-sh-copy.good li b{background:#FFB400;color:#13264F}
.cr-stage{background:radial-gradient(circle at 20% 15%,#E2EEFF,#EFF6FF 60%);border-radius:24px;padding:48px 32px;display:flex;align-items:center;justify-content:center;gap:28px;min-height:560px}
.cr-phone2{position:relative;width:260px;height:480px;flex:none;border:8px solid #13264F;border-radius:38px;background:#fff;overflow:hidden;box-shadow:0 36px 70px -34px rgba(19,38,79,.55)}
.cr-prof{display:flex;align-items:center;gap:12px;padding:22px 18px 0}
.cr-av{width:52px;height:52px;border-radius:50%;flex:none;transition:background .6s ease}
.cr-bar{height:11px;border-radius:6px;background:#13264F;width:110px}
.cr-bar2{height:9px;border-radius:6px;background:#C9D6EE;width:70px;margin-top:8px}
.cr-layer{position:absolute;left:0;right:0;top:92px;padding:0 18px;opacity:0;transform:translateY(16px);transition:opacity .6s var(--ease),transform .6s var(--ease);pointer-events:none}
.cr-layer.on{opacity:1;transform:none}
.cr-link{display:flex;justify-content:space-between;background:#F1F4FA;border-radius:999px;padding:14px 16px;font-size:13px;font-weight:600;color:#5B6578;margin-bottom:10px}
.cr-link:nth-child(1){animation:crTap 4.5s ease-in-out infinite}
.cr-link:nth-child(2){animation:crTap 4.5s ease-in-out 1.5s infinite}
.cr-link:nth-child(3){animation:crTap 4.5s ease-in-out 3s infinite}
.cr-cover{height:96px;border-radius:12px;background:#13264F;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;padding:12px 14px}
.cr-cover i{display:block;width:34px;height:4px;background:#FFB400;border-radius:2px;margin-bottom:8px}
.cr-mini{border-radius:999px;padding:14px 16px;font-size:13px;text-align:center;margin-top:12px}
.cr-sk{height:10px;border-radius:5px;background:#E8EEF9;margin-top:12px;animation:crPulse 2.4s ease-in-out infinite}
.cr-chips{display:flex;flex-direction:column;gap:12px;min-width:190px;max-width:240px}
.cr-chip-h{font-size:12px;font-weight:700;color:#5B6578;text-transform:uppercase;letter-spacing:.06em;margin-bottom:2px}
.cr-chip{background:#fff;border:1px solid #E1E8F5;border-radius:12px;padding:12px 14px;font-size:13px;font-weight:600;color:#26324A;box-shadow:0 12px 24px -16px rgba(19,38,79,.4);opacity:0}
.cr-chip.leave{color:#5B6578;animation:crLeave 4.5s ease-in-out infinite}
.cr-chip.toast{display:flex;gap:10px;align-items:center;animation:crToast 6.4s ease-in-out infinite}
.cr-chip.toast i{flex:none;width:20px;height:20px;border-radius:50%;background:#FFB400;color:#13264F;font-style:normal;font-weight:800;font-size:11px;display:flex;align-items:center;justify-content:center}

/* ── PARTNER MODEL ── */
.cr-cmp{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:24px}
.cr-cmp-a{background:#fff;border:1px solid #E1E8F5;border-radius:14px;padding:36px}
.cr-cmp-b{background:#13264F;color:#fff;border-radius:14px;padding:36px;box-shadow:0 30px 60px -34px rgba(19,38,79,.7)}
.cr-list{margin-top:20px;font-size:15px;line-height:1.5;display:flex;flex-direction:column;gap:14px}
.cr-tick{color:#FFB400;font-weight:800}
.cr-fit{margin-top:32px;background:#EFF6FF;border-radius:14px;padding:30px 34px;font-size:16px;line-height:1.7;color:#26324A}

/* ── FAQ ── */
.cr-faq{max-width:820px;margin:0 auto}
.cr-q{border-top:1px solid #D8DADE;padding:26px 0;transition:padding-left .3s var(--ease)}
.cr-q:hover{padding-left:12px}
.cr-q:last-child{border-bottom:1px solid #D8DADE}
.cr-q h3{font-weight:700;font-size:18px;color:#13264F}

/* ── FINAL CTA ── */
.cr-final{position:relative;overflow:hidden;background:#13264F;border-radius:24px;padding:80px 40px;text-align:center;color:#fff}
.cr-final::before,.cr-final::after{content:"";position:absolute;border-radius:50%;pointer-events:none}
.cr-final::before{width:420px;height:420px;left:-120px;top:-160px;background:radial-gradient(circle,rgba(46,109,180,.5),transparent 70%);animation:crDrift 12s ease-in-out infinite}
.cr-final::after{width:360px;height:360px;right:-100px;bottom:-160px;background:radial-gradient(circle,rgba(255,180,0,.28),transparent 70%);animation:crDrift 14s ease-in-out infinite reverse}
.cr-final>*{position:relative;z-index:1}
.cr-final h2{margin:0 auto;font-size:44px;line-height:1.12;font-weight:800;letter-spacing:-.02em;max-width:720px;color:#fff}
.cr-final p{margin:18px auto 0;font-size:18px;line-height:1.6;color:#C9D6EE;max-width:600px}
.cr-spot{background:#fff;border:1px solid #E1E8F5;border-radius:20px;padding:32px;display:flex;flex-wrap:wrap;gap:40px;align-items:center}

/* ── SCROLL PROGRESS ── */
.cr-bar-top{position:fixed;top:0;left:0;right:0;height:4px;z-index:80;background:transparent;pointer-events:none}
.cr-bar-top span{display:block;height:100%;background:#FFB400;transform-origin:left;transform:scaleX(0)}

/* ── KEYFRAMES ── */
@keyframes crUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
@keyframes crFade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes crDraw{from{background-size:0 .3em}to{background-size:100% .3em}}
@keyframes crFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes crGlow{0%,38%,100%{border-color:#E1E8F5;background:#fff}10%,28%{border-color:#FFB400;background:#FFFBF0}}
@keyframes crMarq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes crPulse{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes crRing{0%{box-shadow:0 8px 20px -10px rgba(255,180,0,.8),0 0 0 0 rgba(255,180,0,.55)}70%,100%{box-shadow:0 8px 20px -10px rgba(255,180,0,.8),0 0 0 16px rgba(255,180,0,0)}}
@keyframes crShine{0%,55%{left:-60%}100%{left:130%}}
@keyframes crProg{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes crTap{0%,22%,100%{background:#F1F4FA;transform:none}8%,14%{background:#D9E6FA;transform:scale(.97)}}
@keyframes crLeave{0%{opacity:0;transform:translateX(-34px)}14%{opacity:1;transform:none}60%{opacity:1;transform:translateX(34px)}100%{opacity:0;transform:translateX(90px)}}
@keyframes crToast{0%{opacity:0;transform:translateY(16px) scale(.96)}8%,66%{opacity:1;transform:none}80%,100%{opacity:0;transform:translateY(-8px)}}
@keyframes crDrift{0%,100%{transform:translate(0,0)}50%{transform:translate(40px,30px)}}

/* ── RESPONSIVE ── */
@media (max-width:900px){
  .cr-shift2{grid-template-columns:1fr;gap:40px}
  .cr-stage{flex-direction:column;padding:36px 16px;min-height:0}
  .cr-chips{max-width:none;width:100%;max-width:300px}
}
@media (max-width:700px){
  .cr-wrap{padding:0 20px}
  .cr-s{padding:80px 0}
  .cr-h1{font-size:40px}
  .cr-h2,.cr-final h2{font-size:30px}
  .cr-head{margin-bottom:40px}
  .cr-hero{padding:32px 0 72px}
  .cr-final{padding:56px 24px}
  .cr-btn{width:100%;text-align:center}
  .cr-sh-copy h3{font-size:24px}
}
@media (prefers-reduced-motion:reduce){
  .cr *,.cr *::before,.cr *::after{animation:none!important;transition:none!important}
  .cr-chip{opacity:1}
}
`;

/* Reveals its element once, when it scrolls into view. */
function Reveal({ as: Tag = "div", delay = 0, className = "", style, children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`cr-rv ${shown ? "cr-in" : ""} ${className}`}
      style={{ "--d": `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function BookButton({ children, className = "cr-btn-navy" }) {
  return (
    <button
      type="button"
      className={`cr-btn ${className}`}
      data-cal-link={CAL_LINK}
      data-cal-namespace={CAL_NAMESPACE}
      data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
    >
      {children}
    </button>
  );
}

function ScrollBar() {
  const ref = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="cr-bar-top" aria-hidden="true">
      <span ref={ref} />
    </div>
  );
}

/* Before / after: auto-plays while on screen, tabs take over when clicked. */
function ShiftDemo() {
  const [mode, setMode] = useState("before");
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView) return;
    const id = setInterval(() => setMode((m) => (m === "before" ? "after" : "before")), 5400);
    return () => clearInterval(id);
  }, [auto, inView]);

  const pick = (m) => {
    setAuto(false);
    setMode(m);
  };
  const after = mode === "after";

  return (
    <div ref={rootRef} className="cr-shift2">
      <div>
        <div className="cr-tabs" role="tablist" aria-label="Before and after AI1team">
          <button type="button" role="tab" aria-selected={!after} className={`cr-tab ${!after ? "on" : ""}`} onClick={() => pick("before")}>
            Today
          </button>
          <button type="button" role="tab" aria-selected={after} className={`cr-tab ${after ? "on" : ""}`} onClick={() => pick("after")}>
            With AI1team
          </button>
        </div>
        {auto && inView && (
          <div className="cr-prog" key={`p-${mode}`} aria-hidden="true">
            <span />
          </div>
        )}
        <div key={mode} className={`cr-sh-copy ${after ? "good" : "bad"}`}>
          <h3>{after ? "Your audience buys from you." : "Your audience leaves."}</h3>
          <ul>
            {after ? (
              <>
                <li><b>✓</b>One link that opens your own storefront</li>
                <li><b>✓</b>Guides, courses and workshops with checkout built in</li>
                <li><b>✓</b>Payment and delivery set up for you</li>
              </>
            ) : (
              <>
                <li><b>↗</b>Every click takes your followers to someone else&apos;s store</li>
                <li><b>↗</b>There is no product of your own for them to buy</li>
                <li><b>↗</b>The trust you built ends up earning for other people</li>
              </>
            )}
          </ul>
        </div>
      </div>

      <div className="cr-stage">
        <div className="cr-phone2" aria-hidden="true">
          <div className="cr-prof">
            <div className="cr-av" style={{ background: after ? "#2E6DB4" : "#C9D6EE" }} />
            <div>
              <div className="cr-bar" />
              <div className="cr-bar2" />
            </div>
          </div>
          <div className={`cr-layer ${!after ? "on" : ""}`}>
            <div className="cr-link"><span>Hotel booking</span><span>↗</span></div>
            <div className="cr-link"><span>Partner app</span><span>↗</span></div>
            <div className="cr-link"><span>Tour deal</span><span>↗</span></div>
          </div>
          <div className={`cr-layer ${after ? "on" : ""}`}>
            <div style={{ background: "#EFF6FF", borderRadius: 16, padding: 12 }}>
              <div className="cr-cover"><i /><div style={{ fontSize: 14, fontWeight: 800 }}>Your signature guide</div></div>
            </div>
            <div className="cr-mini" style={{ background: "#FFB400", color: "#13264F", fontWeight: 800 }}>Get the guide</div>
            <div className="cr-mini" style={{ background: "#13264F", color: "#fff", fontWeight: 700 }}>Join the workshop</div>
            <div className="cr-sk" style={{ width: "86%" }} />
            <div className="cr-sk" style={{ width: "64%", animationDelay: ".6s" }} />
          </div>
        </div>

        <div className="cr-chips" key={`c-${mode}`} aria-hidden="true">
          {after ? (
            <>
              <div className="cr-chip-h">Your storefront, live</div>
              <div className="cr-chip toast"><i>✓</i>New order: Your signature guide</div>
              <div className="cr-chip toast" style={{ animationDelay: "1.6s" }}><i>✓</i>Payment received</div>
              <div className="cr-chip toast" style={{ animationDelay: "3.2s" }}><i>✓</i>Guide delivered to buyer</div>
            </>
          ) : (
            <>
              <div className="cr-chip-h">Your audience leaves</div>
              <div className="cr-chip leave">↗ Hotel booking site</div>
              <div className="cr-chip leave" style={{ animationDelay: "1.5s" }}>↗ Partner app</div>
              <div className="cr-chip leave" style={{ animationDelay: "3s" }}>↗ Tour company</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const calScript = `
(function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
Cal("init", "${CAL_NAMESPACE}", { origin: "https://app.cal.com" });
Cal.ns["${CAL_NAMESPACE}"]("ui", {
  "cssVarsPerTheme": { "light": { "cal-brand": "#3a5687" } },
  "hideEventTypeDetails": false,
  "layout": "month_view"
});
`;

const marqueeItems = [
  "No upfront fee",
  "Partner model, not a paid service",
  "Built end to end for you",
  "Your audience, your brand, your product",
];

export default function CreatorsPage() {
  const [ready, setReady] = useState(false);

  // Hide the site-wide Tawk chat widget on this page only, and bring it back
  // when the visitor navigates elsewhere. Nothing outside this file is changed.
  useEffect(() => {
    window.Tawk_API = window.Tawk_API || {};
    const api = window.Tawk_API;
    const prevOnLoad = api.onLoad;
    api.onLoad = function () {
      if (typeof prevOnLoad === "function") prevOnLoad.apply(this, arguments);
      if (typeof api.hideWidget === "function") api.hideWidget();
    };
    if (typeof api.hideWidget === "function") api.hideWidget();
    return () => {
      api.onLoad = prevOnLoad;
      if (typeof api.showWidget === "function") api.showWidget();
    };
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReady(!reduce);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <Script
        id="cal-free-creator-monetisation-call"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: calScript }}
      />

      <div className={`cr ${jakarta.variable} ${ready ? "cr-ready" : ""}`}>
        <ScrollBar />

        {/* HERO */}
        <div className="cr-wrap">
          <div className="cr-hero">
            <div className="cr-hero-l">
              <span className="cr-pill cr-up">For creators with an engaged audience</span>
              <h1 className="cr-h1 cr-up" style={{ animationDelay: ".12s" }}>
                Your audience already trusts you. Let&apos;s turn that trust into{" "}
                <span className="cr-hl">income.</span>
              </h1>
              <p className="cr-lead cr-up" style={{ animationDelay: ".26s" }}>
                We partner with creators to design, build and launch digital products their audience
                actually wants to buy. No upfront fee. We only earn when you earn.
              </p>
              <div className="cr-up" style={{ marginTop: 34, display: "flex", flexWrap: "wrap", gap: 14, animationDelay: ".4s" }}>
                <BookButton className="cr-btn-amber">Book a free call</BookButton>
                <a href="#how" className="cr-btn cr-btn-ghost">See how it works</a>
              </div>
              <p className="cr-note cr-up" style={{ marginTop: 18, animationDelay: ".52s" }}>
                Free monetisation plan first. A short call to talk it through. No pressure.
              </p>
            </div>
            <div className="cr-hero-r cr-up" style={{ animationDelay: ".3s" }}>
              <div className="cr-plan">
                <div className="cr-plan-top">
                  <div style={{ fontWeight: 700, fontSize: 15, color: "#13264F" }}>Your monetisation game plan</div>
                  <span className="cr-tag">Illustrative example</span>
                </div>
                <div className="cr-step">
                  <div className="cr-step-k">Step 1 · Starter product</div>
                  <div className="cr-step-t">A short guide built from your most-saved posts</div>
                  <div className="cr-step-d">Low ticket. Easy to say yes to. Warms your audience to buy from you.</div>
                </div>
                <div className="cr-step">
                  <div className="cr-step-k">Step 2 · Core offer</div>
                  <div className="cr-step-t">A self-paced course or workshop</div>
                  <div className="cr-step-d">Mid ticket. Solves the one problem your audience keeps asking you about.</div>
                </div>
                <div className="cr-step">
                  <div className="cr-step-k">Step 3 · Your storefront</div>
                  <div className="cr-step-t">One link in bio that sells your own work</div>
                  <div className="cr-step-d">Payments, delivery and follow-up handled for you.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MARQUEE STRIP */}
        <div className="cr-strip">
          <div className="cr-marq">
            {[0, 1].map((set) => (
              <div className="cr-marq-set" key={set} aria-hidden={set === 1 ? "true" : undefined}>
                {marqueeItems.concat(marqueeItems).map((t, i) => (
                  <div className="cr-marq-i" key={`${set}-${i}`}><span className="cr-dot" />{t}</div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* THE GAP */}
        <section className="cr-s">
          <div className="cr-wrap">
            <Reveal className="cr-head">
              <div className="cr-eyebrow">The gap</div>
              <h2 className="cr-h2">
                Most creators have the audience. Very few have the infrastructure to{" "}
                <span className="cr-hl">earn from it.</span>
              </h2>
            </Reveal>
            <div className="cr-grid3">
              <Reveal className="cr-card">
                <div className="cr-card-t">Followers who ask, with nothing to buy</div>
                <p className="cr-card-p">&quot;Where can I learn more from you?&quot; sits in your comments and DMs every week, and there is no clear place to send them.</p>
              </Reveal>
              <Reveal className="cr-card" delay={120}>
                <div className="cr-card-t">Income that depends on other people</div>
                <p className="cr-card-p">Brand deals and ad revenue pay when someone else decides to. A product of your own pays on your terms.</p>
              </Reveal>
              <Reveal className="cr-card" delay={240}>
                <div className="cr-card-t">A link in bio that sells for others</div>
                <p className="cr-card-p">Every click goes to someone else&apos;s app, store or tour. Your audience trusts you, but cannot buy from you yet.</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* THE SHIFT */}
        <section className="cr-s cr-alt">
          <div className="cr-wrap">
            <Reveal className="cr-head">
              <div className="cr-eyebrow">The shift</div>
              <h2 className="cr-h2">
                From a link in bio that sells for others, to a storefront that{" "}
                <span className="cr-hl">sells your own work.</span>
              </h2>
            </Reveal>
            <Reveal>
              <ShiftDemo />
              <p className="cr-note" style={{ marginTop: 20, textAlign: "center" }}>
                Illustrative example. Your storefront is built around your own products and brand.
              </p>
            </Reveal>
          </div>
        </section>

        {/* WHAT WE BUILD */}
        <section id="what" className="cr-s">
          <div className="cr-wrap">
            <Reveal className="cr-head">
              <div className="cr-eyebrow">What we build with you</div>
              <h2 className="cr-h2">
                Everything between &quot;I have an audience&quot; and &quot;I have a{" "}
                <span className="cr-hl">product that sells.</span>&quot;
              </h2>
            </Reveal>
            <div className="cr-grid4">
              <Reveal className="cr-soft"><span className="cr-num">01</span><div className="cr-soft-t">Monetisation game plan</div><p className="cr-card-p">An audit of your audience, content and offer potential. It shows what your audience would buy and where the opportunity is sitting right now.</p></Reveal>
              <Reveal className="cr-soft" delay={110}><span className="cr-num">02</span><div className="cr-soft-t">Product build</div><p className="cr-card-p">Guides, courses, workshops and templates built from what you already teach. You film or share your knowledge, we do the heavy lifting.</p></Reveal>
              <Reveal className="cr-soft" delay={220}><span className="cr-num">03</span><div className="cr-soft-t">Storefront and funnel</div><p className="cr-card-p">A clean place to sell, payments set up, and a path from your content to your offer with no hunting for links.</p></Reveal>
              <Reveal className="cr-soft" delay={330}><span className="cr-num">04</span><div className="cr-soft-t">Launch and growth</div><p className="cr-card-p">A launch plan, messaging and follow-up so your first sales happen on purpose, then a plan for what to build next.</p></Reveal>
            </div>
            <Reveal className="cr-cta-row">
              <BookButton>Book a free call</BookButton>
              <span className="cr-note">Free monetisation plan first. No upfront fee.</span>
            </Reveal>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="cr-s cr-alt">
          <div className="cr-wrap">
            <Reveal className="cr-head">
              <div className="cr-eyebrow">How it works</div>
              <h2 className="cr-h2">
                From first look to first sale, in <span className="cr-hl">four steps.</span>
              </h2>
            </Reveal>
            <div className="cr-grid4">
              <Reveal className="cr-how"><div className="cr-how-k">Step 1</div><div className="cr-how-t">We study your page</div><p className="cr-card-p" style={{ marginTop: 8 }}>We look at your content, your comments and your link page, then prepare a free monetisation plan for you.</p></Reveal>
              <Reveal className="cr-how" delay={160}><div className="cr-how-k">Step 2</div><div className="cr-how-t">We talk it through</div><p className="cr-card-p" style={{ marginTop: 8 }}>A short call to walk through the plan, answer your questions and agree if working together makes sense.</p></Reveal>
              <Reveal className="cr-how" delay={320}><div className="cr-how-k">Step 3</div><div className="cr-how-t">We build it together</div><p className="cr-card-p" style={{ marginTop: 8 }}>Your product, storefront and launch assets, built around your voice and your audience. You stay in control.</p></Reveal>
              <Reveal className="cr-how" delay={480}><div className="cr-how-k">Step 4</div><div className="cr-how-t">We launch and grow it</div><p className="cr-card-p" style={{ marginTop: 8 }}>Go live, learn from your first buyers, and decide what to build next.</p></Reveal>
            </div>
            <Reveal className="cr-cta-row">
              <BookButton className="cr-btn-amber">Start with a free plan</BookButton>
              <span className="cr-note">A short call to talk it through. No pressure.</span>
            </Reveal>
          </div>
        </section>

        {/* PARTNER MODEL */}
        <section id="model" className="cr-s">
          <div className="cr-wrap">
            <Reveal className="cr-head">
              <div className="cr-eyebrow">The partner model</div>
              <h2 className="cr-h2">
                We don&apos;t bill you. We build with you, and <span className="cr-hl">we earn when you do.</span>
              </h2>
            </Reveal>
            <div className="cr-cmp">
              <Reveal className="cr-cmp-a">
                <div style={{ fontWeight: 700, fontSize: 17, color: "#5B6578" }}>A typical agency</div>
                <div className="cr-list" style={{ color: "#3b4660" }}>
                  <div>✕&nbsp; Upfront fee before anything is built</div>
                  <div>✕&nbsp; Paid whether or not it sells</div>
                  <div>✕&nbsp; A strategy deck you implement yourself</div>
                  <div>✕&nbsp; Generic templates</div>
                </div>
              </Reveal>
              <Reveal className="cr-cmp-b" delay={160}>
                <div style={{ fontWeight: 700, fontSize: 17 }}>AI1team partnership</div>
                <div className="cr-list">
                  <div><span className="cr-tick">✓</span>&nbsp; No upfront fee</div>
                  <div><span className="cr-tick">✓</span>&nbsp; We only earn when your product earns</div>
                  <div><span className="cr-tick">✓</span>&nbsp; We build and set up the working system</div>
                  <div><span className="cr-tick">✓</span>&nbsp; Built around your audience and your voice</div>
                </div>
              </Reveal>
            </div>
            <Reveal>
              <p className="cr-note" style={{ marginTop: 24 }}>Terms are agreed openly on a call, before anything is built.</p>
              <div style={{ marginTop: 32 }}>
                <BookButton>Talk to us about partnering</BookButton>
              </div>
            </Reveal>
          </div>
        </section>

        {/* WHO IT'S FOR */}
        <section className="cr-s cr-alt">
          <div className="cr-wrap">
            <Reveal className="cr-head">
              <div className="cr-eyebrow">Who it&apos;s for</div>
              <h2 className="cr-h2">
                Creators whose audience already has a problem <span className="cr-hl">worth solving.</span>
              </h2>
            </Reveal>
            <div className="cr-grid3">
              <Reveal className="cr-card"><div className="cr-card-t" style={{ fontSize: 19 }}>Health</div><p className="cr-card-p">Fitness, nutrition, weight loss, recovery and everyday wellbeing.</p></Reveal>
              <Reveal className="cr-card" delay={120}><div className="cr-card-t" style={{ fontSize: 19 }}>Wealth</div><p className="cr-card-p">Career, side income, business, ecommerce and AI skills.</p></Reveal>
              <Reveal className="cr-card" delay={240}><div className="cr-card-t" style={{ fontSize: 19 }}>Relationships</div><p className="cr-card-p">Dating, parenting, family and personal growth.</p></Reveal>
            </div>
            <Reveal className="cr-fit">
              <b style={{ color: "#13264F" }}>A good fit if:</b> your audience engages, they trust you, and they keep asking you for more. You may have no product yet, or a product that is not selling as it should. Other niches are welcome too.
            </Reveal>
            <Reveal style={{ marginTop: 36 }}>
              <BookButton>See if you&apos;re a fit</BookButton>
            </Reveal>
          </div>
        </section>

        {/* CREATOR SPOTLIGHT: hidden until there is a real, approved creator story */}
        {SHOW_SPOTLIGHT && (
          <section className="cr-s">
            <div className="cr-wrap">
              <div className="cr-spot">
                <div style={{ flex: "1 1 360px", minWidth: 0 }}>
                  <div style={{ width: "100%", aspectRatio: "4 / 3", background: "#EFF6FF", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", color: "#5B6578", fontSize: 14, fontWeight: 600 }}>
                    Creator photo
                  </div>
                </div>
                <div style={{ flex: "1 1 360px", minWidth: 0 }}>
                  <div className="cr-eyebrow">Built with creators</div>
                  <h2 className="cr-h2" style={{ fontSize: 34, lineHeight: 1.15 }}>[Creator name] turned a loyal audience into a product.</h2>
                  <p style={{ margin: "16px 0 0", fontSize: 16, lineHeight: 1.7 }}>[One or two sentences about the product you built together.]</p>
                  <div style={{ marginTop: 20, fontSize: 14, fontWeight: 700, color: "#13264F" }}>[Creator name], [niche]</div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section id="faq" className="cr-s">
          <div className="cr-wrap">
            <div className="cr-faq">
              <Reveal className="cr-head">
                <div className="cr-eyebrow">Questions</div>
                <h2 className="cr-h2">Straight answers.</h2>
              </Reveal>
              <Reveal className="cr-q"><h3>Do I pay anything upfront?</h3><p className="cr-card-p" style={{ marginTop: 8 }}>No. We work as partners, so we earn when your product earns. The terms are agreed with you openly before we build anything.</p></Reveal>
              <Reveal className="cr-q" delay={80}><h3>What is the monetisation plan?</h3><p className="cr-card-p" style={{ marginTop: 8 }}>A short, personalised review of your audience, content and link page, with the kinds of products your audience is most likely to buy.</p></Reveal>
              <Reveal className="cr-q" delay={160}><h3>Will I lose control of my brand or audience?</h3><p className="cr-card-p" style={{ marginTop: 8 }}>No. The product carries your name and your voice, and your audience stays yours.</p></Reveal>
              <Reveal className="cr-q" delay={240}><h3>How much of my time does it take?</h3><p className="cr-card-p" style={{ marginTop: 8 }}>We keep your part focused: sharing what you know and approving the work. We handle the building, setup and launch mechanics.</p></Reveal>
              <Reveal className="cr-q" delay={320}><h3>I already sell something. Can you still help?</h3><p className="cr-card-p" style={{ marginTop: 8 }}>Yes. We review your offer and the path your audience takes to it, then show where it is leaking sales.</p></Reveal>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <div className="cr-wrap" style={{ paddingBottom: 112 }}>
          <Reveal className="cr-final">
            <h2>Your audience is ready. Let&apos;s give them something to buy from you.</h2>
            <p>Book a short call. We&apos;ll show you what we see in your page and what it could earn you.</p>
            <div style={{ marginTop: 36 }}>
              <BookButton className="cr-btn-amber">Book a free call</BookButton>
            </div>
            <p style={{ marginTop: 20, fontSize: 14 }}>
              Or write to <a href="mailto:hello@ai1team.com" style={{ color: "#fff", textDecoration: "underline" }}>hello@ai1team.com</a>
            </p>
          </Reveal>
        </div>
      </div>
    </>
  );
}
