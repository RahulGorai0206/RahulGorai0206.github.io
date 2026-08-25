const functions = require('@google-cloud/functions-framework');

/* ─────────────────────────────────────────────────────────────────────────
   RAHUL GORAI — "THE CONTROL PLANE"
   A portfolio that runs like the infrastructure it describes.

   Single-file, zero-dependency HTML served from a Cloud Run function.
   Everything (CSS, JS, canvas engine, terminal) is inline and self-contained.
   See README.md for the full design rationale.
   ───────────────────────────────────────────────────────────────────────── */

const PORTRAIT_WEBP = 'https://storage.googleapis.com/static-public-bucket-asia/images/about-me-rahul/images/rahul.webp';
const PORTRAIT_JPG  = 'https://storage.googleapis.com/static-public-bucket-asia/images/about-me-rahul/images/rahul.jpg';

const html = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rahul Gorai — Cloud Engineer</title>

  <!-- Favicon -->
  <link rel="icon" type="image/webp" href="${PORTRAIT_WEBP}" />
  <link rel="apple-touch-icon" href="${PORTRAIT_WEBP}" />

  <!-- Primary Meta -->
  <meta name="title" content="Rahul Gorai — Cloud Engineer" />
  <meta name="description" content="4x Multi-Cloud Certified Cloud Engineer. Building resilient infrastructure with AWS, Kubernetes, Terraform, and Docker." />

  <!-- Open Graph / WhatsApp / Facebook -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://rahulgorai.dev/" />
  <meta property="og:title" content="Rahul Gorai — Cloud Engineer" />
  <meta property="og:description" content="4x Multi-Cloud Certified Cloud Engineer. Building resilient infrastructure with AWS, Kubernetes, Terraform, and Docker." />
  <meta property="og:image" content="${PORTRAIT_WEBP}" />
  <meta property="og:image:width" content="1205" />
  <meta property="og:image:height" content="2143" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Rahul Gorai — Cloud Engineer" />
  <meta name="twitter:description" content="4x Multi-Cloud Certified Cloud Engineer specializing in AWS, Kubernetes, and Terraform." />
  <meta name="twitter:image" content="${PORTRAIT_WEBP}" />

  <!-- Additive SEO -->
  <link rel="canonical" href="https://rahulgorai.dev/" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="author" content="Rahul Gorai" />
  <meta name="theme-color" content="#06060A" />
  <meta property="og:site_name" content="Rahul Gorai" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:image:alt" content="Rahul Gorai — Cloud Engineer" />

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Rahul Gorai",
    "url": "https://rahulgorai.dev/",
    "image": "${PORTRAIT_WEBP}",
    "jobTitle": "Cloud Engineer",
    "email": "mailto:rahulgorai0206@gmail.com",
    "telephone": "+91-8372924492",
    "description": "4x Multi-Cloud Certified Cloud Engineer. Building resilient infrastructure with AWS, Kubernetes, Terraform, and Docker.",
    "address": { "@type": "PostalAddress", "addressLocality": "Pune", "addressRegion": "Maharashtra", "addressCountry": "IN" },
    "worksFor": { "@type": "Organization", "name": "Sela" },
    "alumniOf": [
      { "@type": "CollegeOrUniversity", "name": "Bankura Unnayani Institute of Engineering" },
      { "@type": "CollegeOrUniversity", "name": "K. G. Engineering Institute, Bishnupur" }
    ],
    "knowsAbout": ["Google Cloud Platform","Amazon Web Services","Kubernetes","Docker","Terraform","Ansible","Helm","CI/CD","GitHub Actions","Cloud Run","GKE","Linux","Generative AI","Google Agent Development Kit"],
    "knowsLanguage": ["Bengali","English","Hindi"],
    "hasCredential": [
      { "@type": "EducationalOccupationalCredential", "name": "Google Cloud Certified Associate Cloud Engineer" },
      { "@type": "EducationalOccupationalCredential", "name": "HashiCorp Certified: Terraform Associate" },
      { "@type": "EducationalOccupationalCredential", "name": "Google Cloud Certified Generative AI Leader" },
      { "@type": "EducationalOccupationalCredential", "name": "AWS Certified Cloud Practitioner" }
    ],
    "sameAs": ["https://www.linkedin.com/in/rahulgorai0206"]
  }
  </script>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="preconnect" href="https://storage.googleapis.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

  <style>
  /* ══════════════════════════════════════════════════════════════════
     01 · TOKENS
     ══════════════════════════════════════════════════════════════════ */
  :root {
    --void:#06060A; --ink:#0B0B12; --slate:#14141E; --slate-2:#1B1B27;
    --bone:#EDE9E1; --bone-dim:#A7A39C; --bone-faint:#6B6862;
    --mint:#5FE9C9; --iris:#7B8CFF; --ember:#FF9E64;
    --line:rgba(237,233,225,.10); --line-strong:rgba(237,233,225,.18);
    --glass:rgba(20,20,30,.62);

    --serif:'Instrument Serif',Georgia,'Times New Roman',serif;
    --sans:'Space Grotesk',system-ui,-apple-system,sans-serif;
    --mono:'JetBrains Mono','SF Mono',Menlo,monospace;

    --ease-out:cubic-bezier(.16,1,.3,1);
    --ease-io:cubic-bezier(.65,0,.35,1);
    --ease-spring:cubic-bezier(.34,1.56,.64,1);
    --t-fast:180ms; --t-mid:420ms; --t-slow:900ms;

    --rail:88px;
    --gutter:clamp(1.25rem,5vw,5.5rem);
    --maxw:1280px;
  }

  [data-theme="light"] {
    --void:#F4F1EA; --ink:#FBF9F4; --slate:#FFFFFF; --slate-2:#F0EDE5;
    --bone:#14141B; --bone-dim:#55524C; --bone-faint:#8A867E;
    --mint:#0E9C7C; --iris:#4A5BD6; --ember:#C2571B;
    --line:rgba(20,20,27,.12); --line-strong:rgba(20,20,27,.22);
    --glass:rgba(255,255,255,.72);
  }

  /* ══════════════════════════════════════════════════════════════════
     02 · RESET
     ══════════════════════════════════════════════════════════════════ */
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
  body{
    background:var(--void);color:var(--bone);
    font-family:var(--sans);font-weight:300;font-size:16px;line-height:1.6;
    overflow-x:hidden;
    -webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;
    transition:background var(--t-mid) var(--ease-io),color var(--t-mid) var(--ease-io);
  }
  /* Only lock scrolling while the boot overlay is actually running. Without
     the :not(.no-js) guard a JS-disabled visitor is left unable to scroll. */
  body.is-booting:not(.no-js){overflow:hidden}
  img{max-width:100%;display:block}
  a{color:inherit;text-decoration:none}
  button{font:inherit;color:inherit;background:none;border:none;cursor:pointer}
  ul{list-style:none}
  ::selection{background:var(--mint);color:var(--void)}
  :focus-visible{outline:2px solid var(--mint);outline-offset:3px;border-radius:2px}

  /* ══════════════════════════════════════════════════════════════════
     03 · ATMOSPHERE — grain, aurora, grid
     ══════════════════════════════════════════════════════════════════ */
  .grain{
    position:fixed;inset:-50%;z-index:9997;pointer-events:none;opacity:.035;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    animation:grainShift 8s steps(6) infinite;
  }
  @keyframes grainShift{
    0%,100%{transform:translate(0,0)} 16%{transform:translate(-3%,2%)}
    33%{transform:translate(2%,-3%)} 50%{transform:translate(-2%,-2%)}
    66%{transform:translate(3%,1%)}  83%{transform:translate(-1%,3%)}
  }

  .aurora{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}
  .aurora span{
    position:absolute;border-radius:50%;filter:blur(120px);opacity:.20;
    will-change:transform;
  }
  .aurora .a1{width:60vw;height:60vw;background:var(--mint);top:-18vw;left:-12vw;animation:drift1 34s var(--ease-io) infinite}
  .aurora .a2{width:52vw;height:52vw;background:var(--iris);bottom:-16vw;right:-10vw;animation:drift2 42s var(--ease-io) infinite}
  .aurora .a3{width:34vw;height:34vw;background:var(--ember);top:44%;left:52%;opacity:.10;animation:drift3 50s var(--ease-io) infinite}
  [data-theme="light"] .aurora span{opacity:.26;filter:blur(140px)}
  @keyframes drift1{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(14vw,10vh) scale(1.18)}}
  @keyframes drift2{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-12vw,-9vh) scale(1.12)}}
  @keyframes drift3{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-9vw,12vh) scale(.86)}}

  .gridlines{
    position:fixed;inset:0;z-index:0;pointer-events:none;opacity:.4;
    background-image:
      linear-gradient(to right,var(--line) 1px,transparent 1px),
      linear-gradient(to bottom,var(--line) 1px,transparent 1px);
    background-size:96px 96px;
    mask-image:radial-gradient(ellipse 90% 70% at 50% 40%,#000 20%,transparent 78%);
    -webkit-mask-image:radial-gradient(ellipse 90% 70% at 50% 40%,#000 20%,transparent 78%);
  }

  /* ══════════════════════════════════════════════════════════════════
     04 · BOOT SEQUENCE
     ══════════════════════════════════════════════════════════════════ */
  #boot{
    position:fixed;inset:0;z-index:10000;background:var(--void);
    display:flex;align-items:center;justify-content:center;
    font-family:var(--mono);font-size:clamp(.68rem,1.5vw,.82rem);
    transition:opacity 620ms var(--ease-io),clip-path 900ms var(--ease-io);
    clip-path:inset(0 0 0 0);
  }
  #boot.done{opacity:0;pointer-events:none;clip-path:inset(0 0 100% 0)}
  .boot-inner{width:min(560px,86vw)}
  .boot-line{display:flex;gap:.7rem;opacity:0;transform:translateY(6px);margin-bottom:.42rem;line-height:1.5}
  .boot-line.in{animation:bootIn .34s var(--ease-out) forwards}
  @keyframes bootIn{to{opacity:1;transform:translateY(0)}}
  .boot-line .p{color:var(--mint);flex-shrink:0}
  .boot-line .t{color:var(--bone-dim)}
  .boot-line.ok .t{color:var(--bone)}
  .boot-bar{margin-top:1.6rem;height:1px;background:var(--line-strong);position:relative;overflow:hidden}
  .boot-bar i{position:absolute;inset:0 100% 0 0;background:var(--mint);animation:bootBar 1050ms var(--ease-io) forwards}
  @keyframes bootBar{to{right:0}}
  .boot-skip{margin-top:1rem;color:var(--bone-faint);font-size:.62rem;letter-spacing:.16em;text-transform:uppercase}

  /* ══════════════════════════════════════════════════════════════════
     05 · CURSOR
     ══════════════════════════════════════════════════════════════════ */
  .cur,.cur-dot{position:fixed;top:0;left:0;z-index:9998;pointer-events:none;border-radius:50%;
    mix-blend-mode:difference;opacity:0;transition:opacity .3s}
  .cur{width:36px;height:36px;border:1px solid rgba(255,255,255,.55);
    transition:width .3s var(--ease-spring),height .3s var(--ease-spring),
               background .3s,border-color .3s,opacity .3s}
  .cur-dot{width:4px;height:4px;background:#fff}
  body.cursor-on .cur,body.cursor-on .cur-dot{opacity:1}
  body.cursor-on{cursor:none}
  body.cursor-on a,body.cursor-on button,body.cursor-on [data-magnetic]{cursor:none}
  .cur.snap{width:60px;height:60px;background:rgba(255,255,255,.9);border-color:transparent}

  /* ══════════════════════════════════════════════════════════════════
     06 · SCROLL RAIL
     ══════════════════════════════════════════════════════════════════ */
  .rail{
    position:fixed;left:0;top:0;bottom:0;width:var(--rail);z-index:60;
    display:none;flex-direction:column;align-items:center;justify-content:center;
    border-right:1px solid var(--line);background:linear-gradient(180deg,transparent,var(--glass),transparent);
    backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);
  }
  .rail-head{position:absolute;top:1.6rem;font-family:var(--mono);font-size:.55rem;letter-spacing:.2em;
    color:var(--bone-faint);writing-mode:vertical-rl;text-transform:uppercase}
  .rail-list{display:flex;flex-direction:column;gap:.15rem}
  .rail-item{display:flex;align-items:center;gap:.55rem;padding:.42rem .3rem;font-family:var(--mono);
    font-size:.58rem;color:var(--bone-faint);position:relative;transition:color var(--t-fast)}
  .rail-item .rdot{width:5px;height:5px;border-radius:50%;background:currentColor;opacity:.4;
    transition:all var(--t-mid) var(--ease-spring)}
  .rail-item .rnum{width:1.1rem;text-align:right}
  .rail-item .rlabel{
    position:absolute;left:2.9rem;white-space:nowrap;padding:.28rem .6rem;background:var(--slate);
    border:1px solid var(--line-strong);border-radius:3px;letter-spacing:.12em;text-transform:uppercase;
    opacity:0;transform:translateX(-6px);transition:all var(--t-fast) var(--ease-out);pointer-events:none;font-size:.56rem}
  .rail-item:hover{color:var(--bone)}
  .rail-item:hover .rlabel{opacity:1;transform:translateX(0)}
  .rail-item.active{color:var(--mint)}
  .rail-item.active .rdot{opacity:1;background:var(--mint);box-shadow:0 0 0 3px rgba(95,233,201,.18);transform:scale(1.4)}
  .rail-foot{position:absolute;bottom:1.6rem;display:flex;flex-direction:column;align-items:center;gap:.9rem}
  .rail-prog{width:1px;height:56px;background:var(--line-strong);position:relative}
  .rail-prog i{position:absolute;top:0;left:0;width:100%;height:0;background:var(--mint)}
  .rail-pct{font-family:var(--mono);font-size:.55rem;color:var(--bone-faint)}
  @media(min-width:1200px){.rail{display:flex}body{padding-left:var(--rail)}}

  /* ══════════════════════════════════════════════════════════════════
     07 · TOP BAR
     ══════════════════════════════════════════════════════════════════ */
  .topbar{
    position:fixed;top:0;left:0;right:0;z-index:70;
    display:flex;align-items:center;justify-content:space-between;
    padding:1rem var(--gutter);font-family:var(--mono);font-size:.6rem;
    letter-spacing:.16em;text-transform:uppercase;color:var(--bone-dim);
    border-bottom:1px solid transparent;transition:all var(--t-mid) var(--ease-io);
  }
  .topbar.stuck{background:var(--glass);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom-color:var(--line)}
  @media(min-width:1200px){.topbar{left:var(--rail)}}
  .tb-left{display:flex;align-items:center;gap:.75rem}
  .live-dot{width:6px;height:6px;border-radius:50%;background:var(--mint);flex-shrink:0;
    animation:livePulse 2.2s var(--ease-io) infinite}
  /* Spread stays under the flex gap so the pulse never washes over the label. */
  @keyframes livePulse{0%,100%{box-shadow:0 0 0 0 rgba(95,233,201,.45)}70%{box-shadow:0 0 0 5px rgba(95,233,201,0)}}
  .tb-right{display:flex;align-items:center;gap:.5rem}
  .tb-btn{display:inline-flex;align-items:center;gap:.42rem;padding:.42rem .7rem;border:1px solid var(--line);
    border-radius:3px;font-size:.58rem;letter-spacing:.14em;text-transform:uppercase;color:var(--bone-dim);
    transition:all var(--t-fast) var(--ease-out)}
  .tb-btn:hover{color:var(--mint);border-color:var(--mint);background:rgba(95,233,201,.06)}
  .tb-btn kbd{font-family:var(--mono);font-size:.56rem;padding:0 .28rem;border:1px solid var(--line-strong);border-radius:2px}
  .tb-clock{font-variant-numeric:tabular-nums}
  @media(max-width:720px){.tb-clock,.tb-btn .lbl{display:none}}

  /* ══════════════════════════════════════════════════════════════════
     08 · SHARED LAYOUT
     ══════════════════════════════════════════════════════════════════ */
  main{position:relative;z-index:1}
  section{position:relative;padding:clamp(5rem,11vh,9rem) 0}
  .wrap{max-width:var(--maxw);margin:0 auto;padding:0 var(--gutter)}

  .eyebrow{
    display:inline-flex;align-items:center;gap:.6rem;font-family:var(--mono);font-size:.62rem;
    letter-spacing:.24em;text-transform:uppercase;color:var(--mint);margin-bottom:1.1rem;
  }
  .eyebrow::before{content:'';width:26px;height:1px;background:currentColor;opacity:.6}

  .h-sec{
    font-family:var(--serif);font-weight:400;
    font-size:clamp(2.4rem,6vw,4.6rem);line-height:.98;letter-spacing:-.015em;
    margin-bottom:clamp(2rem,5vw,3.4rem);
  }
  .h-sec em{font-style:italic;background:linear-gradient(100deg,var(--mint),var(--iris));
    -webkit-background-clip:text;background-clip:text;color:transparent}

  .lead{font-size:clamp(1rem,1.5vw,1.12rem);line-height:1.85;color:var(--bone-dim);max-width:62ch}

  /* Scroll reveal primitives */
  .rv{opacity:0;transform:translateY(28px);transition:opacity var(--t-slow) var(--ease-out),transform var(--t-slow) var(--ease-out)}
  .rv.in{opacity:1;transform:none}
  .rv-d1{transition-delay:80ms}.rv-d2{transition-delay:160ms}.rv-d3{transition-delay:240ms}
  .rv-d4{transition-delay:320ms}.rv-d5{transition-delay:400ms}.rv-d6{transition-delay:480ms}

  /* Word-by-word */
  .w{opacity:.16;transition:opacity .55s var(--ease-out),color .55s var(--ease-out)}
  .w.lit{opacity:1}

  /* ══════════════════════════════════════════════════════════════════
     09 · HERO
     ══════════════════════════════════════════════════════════════════ */
  .hero{min-height:100svh;display:flex;align-items:center;padding-top:5.5rem;padding-bottom:4rem;overflow:hidden}
  #mesh{position:absolute;inset:0;width:100%;height:100%;z-index:0;opacity:.9}
  .hero .wrap{position:relative;z-index:2;width:100%}
  .hero-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,.9fr);gap:clamp(2rem,5vw,4.5rem);align-items:center}

  .mast{position:relative}
  .mast-line{display:block;overflow:hidden}
  .mast-line span{
    display:inline-block;font-family:var(--serif);font-weight:400;
    font-size:clamp(3.6rem,13.5vw,11.5rem);line-height:.84;letter-spacing:-.03em;
    transform:translateY(110%);
    /* Pure-CSS safety net: the page heading must never depend on JS to
       become visible. .go just drops the delay when the boot ends. */
    animation:mastUp .95s var(--ease-out) 2.6s forwards;
  }
  .mast-line.go span{animation-delay:0s}
  .no-js .mast-line span{animation-delay:0s}
  @keyframes mastUp{to{transform:translateY(0)}}
  .mast-line.two span{
    font-style:italic;padding-right:.08em;
    background:linear-gradient(105deg,var(--mint) 0%,var(--iris) 52%,var(--ember) 100%);
    -webkit-background-clip:text;background-clip:text;color:transparent;
  }
  .mast-line.two.glitch span{animation:mastUp .95s var(--ease-out) forwards,glitch .5s steps(2) .95s 2}
  @keyframes glitch{
    0%{transform:translate(0,0)}25%{transform:translate(-3px,1px)}
    50%{transform:translate(2px,-2px)}75%{transform:translate(-1px,-1px)}100%{transform:translate(0,0)}
  }

  .hero-eyebrow{
    display:flex;flex-wrap:wrap;align-items:center;gap:.55rem;font-family:var(--mono);
    font-size:.62rem;letter-spacing:.22em;text-transform:uppercase;color:var(--bone-dim);
    margin-bottom:1.5rem;opacity:0;animation:fadeUp .8s var(--ease-out) .25s forwards;
  }
  .hero-eyebrow b{color:var(--mint);font-weight:500}
  .hero-eyebrow i{width:3px;height:3px;border-radius:50%;background:var(--bone-faint);display:inline-block}

  .hero-rule{height:1px;background:linear-gradient(90deg,var(--mint),var(--iris),transparent);
    margin:clamp(1.4rem,3vw,2.2rem) 0 1.4rem;transform:scaleX(0);transform-origin:left;
    animation:ruleIn 1.1s var(--ease-out) 1.05s forwards}
  @keyframes ruleIn{to{transform:scaleX(1)}}

  .hero-tag{font-size:clamp(.95rem,1.5vw,1.12rem);line-height:1.75;color:var(--bone-dim);max-width:46ch;
    opacity:0;animation:fadeUp .9s var(--ease-out) 1.2s forwards}
  .hero-tag b{color:var(--bone);font-weight:500}

  .hero-cta{display:flex;flex-wrap:wrap;gap:.8rem;margin-top:2.2rem;
    opacity:0;animation:fadeUp .9s var(--ease-out) 1.4s forwards}

  .btn{
    position:relative;display:inline-flex;align-items:center;gap:.6rem;
    padding:.92rem 1.6rem;border:1px solid var(--line-strong);border-radius:3px;
    font-family:var(--mono);font-size:.66rem;letter-spacing:.16em;text-transform:uppercase;
    color:var(--bone);overflow:hidden;transition:color var(--t-mid) var(--ease-out),border-color var(--t-mid);
  }
  .btn::before{content:'';position:absolute;inset:0;background:var(--mint);
    transform:translateY(101%);transition:transform var(--t-mid) var(--ease-out);z-index:-1}
  .btn>*{position:relative;z-index:1}
  .btn:hover{color:var(--void);border-color:var(--mint)}
  .btn:hover::before{transform:translateY(0)}
  .btn.solid{background:var(--mint);border-color:var(--mint);color:var(--void)}
  .btn.solid::before{background:var(--bone)}
  .btn.solid:hover{color:var(--void);border-color:var(--bone)}
  .btn svg{width:13px;height:13px;flex-shrink:0}

  /* Portrait */
  .portrait{position:relative;opacity:0;animation:portraitIn 1.2s var(--ease-out) .7s forwards}
  @keyframes portraitIn{from{opacity:0;transform:translateY(34px) scale(.96)}to{opacity:1;transform:none}}
  .portrait-frame{
    position:relative;aspect-ratio:4/5;border-radius:4px;overflow:hidden;
    border:1px solid var(--line-strong);background:var(--slate);
    box-shadow:0 40px 90px -30px rgba(0,0,0,.75),0 0 0 1px rgba(95,233,201,.08);
  }
  /* The source is a full-body street photo. Zoom to head-and-shoulders so the
     signage, lanterns and crowd fall outside the frame. */
  .portrait-frame img{
    width:100%;height:100%;object-fit:cover;object-position:center 47%;
    transform:scale(2.4);transform-origin:50% 48%;
    filter:grayscale(1) contrast(1.1) brightness(1.02);
    transition:filter .8s var(--ease-out),transform 1.1s var(--ease-out);
  }
  .portrait:hover .portrait-frame img{filter:grayscale(0) contrast(1) brightness(1);transform:scale(2.5)}
  /* Heavy vignette — pushes the street-scene background behind the subject. */
  .portrait-frame::after{
    content:'';position:absolute;inset:0;pointer-events:none;
    background:
      radial-gradient(64% 48% at 50% 47%,transparent 24%,rgba(6,6,10,.48) 62%,rgba(6,6,10,.94) 100%),
      linear-gradient(180deg,rgba(6,6,10,.78) 0%,rgba(6,6,10,.30) 28%,transparent 46%,rgba(6,6,10,.9) 100%),
      linear-gradient(115deg,rgba(95,233,201,.16),transparent 46%,rgba(123,140,255,.18));
  }
  [data-theme="light"] .portrait-frame::after{
    background:
      radial-gradient(64% 48% at 50% 47%,transparent 26%,rgba(20,20,27,.38) 64%,rgba(20,20,27,.84) 100%),
      linear-gradient(180deg,rgba(20,20,27,.64) 0%,rgba(20,20,27,.24) 28%,transparent 48%,rgba(20,20,27,.82) 100%),
      linear-gradient(115deg,rgba(14,156,124,.14),transparent 46%,rgba(74,91,214,.14));
  }
  .portrait-meta{
    position:absolute;left:0;right:0;bottom:0;padding:1.1rem;z-index:2;
    display:flex;justify-content:space-between;align-items:flex-end;gap:.6rem;
    font-family:var(--mono);font-size:.56rem;letter-spacing:.14em;text-transform:uppercase;color:#EDE9E1;
  }
  .portrait-meta .k{color:rgba(237,233,225,.5);display:block;margin-bottom:.18rem}
  .portrait-chip{
    position:absolute;right:-.6rem;top:1.4rem;z-index:3;
    display:inline-flex;align-items:center;gap:.42rem;padding:.42rem .72rem;
    background:var(--slate);border:1px solid var(--line-strong);border-radius:3px;
    font-family:var(--mono);font-size:.56rem;letter-spacing:.13em;text-transform:uppercase;
    box-shadow:0 12px 30px -10px rgba(0,0,0,.6);animation:floaty 5s var(--ease-io) infinite;
  }
  .portrait-chip.two{top:auto;bottom:5.2rem;right:auto;left:-.6rem;animation-delay:-2.5s}
  @keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}

  .hero-scroll{
    position:absolute;left:50%;bottom:1.6rem;transform:translateX(-50%);z-index:2;
    display:flex;flex-direction:column;align-items:center;gap:.6rem;
    font-family:var(--mono);font-size:.55rem;letter-spacing:.24em;text-transform:uppercase;
    color:var(--bone-faint);opacity:0;animation:fadeIn 1s ease 2s forwards;
  }
  .hero-scroll i{width:1px;height:44px;background:linear-gradient(var(--mint),transparent);
    animation:scrollPulse 2.2s var(--ease-io) infinite}
  @keyframes scrollPulse{0%,100%{opacity:1;transform:scaleY(1)}50%{opacity:.25;transform:scaleY(.6)}}

  @keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
  @keyframes fadeIn{to{opacity:1}}

  /* ══════════════════════════════════════════════════════════════════
     10 · TICKER
     ══════════════════════════════════════════════════════════════════ */
  .ticker{border-block:1px solid var(--line);padding:.95rem 0;overflow:hidden;
    background:var(--ink);position:relative;z-index:2}
  .ticker-track{display:flex;width:max-content;animation:marquee 42s linear infinite;will-change:transform}
  .ticker:hover .ticker-track{animation-play-state:paused}
  @keyframes marquee{to{transform:translate3d(-50%,0,0)}}
  .ticker-track span{display:inline-flex;align-items:center;gap:1.6rem;padding-right:1.6rem;
    font-family:var(--mono);font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;color:var(--bone-dim);white-space:nowrap}
  .ticker-track span::after{content:'◆';color:var(--mint);font-size:.5rem}

  /* ══════════════════════════════════════════════════════════════════
     11 · ABOUT
     ══════════════════════════════════════════════════════════════════ */
  .about-grid{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(2rem,6vw,5rem);align-items:start}
  .about-aside{position:sticky;top:7rem}
  .quote{
    font-family:var(--serif);font-style:italic;font-size:clamp(1.25rem,2.2vw,1.75rem);
    line-height:1.42;color:var(--bone);border-left:2px solid var(--mint);padding-left:1.3rem;margin-top:2rem;
  }
  .quote-by{display:block;margin-top:.9rem;font-family:var(--mono);font-style:normal;font-size:.58rem;
    letter-spacing:.2em;text-transform:uppercase;color:var(--bone-faint)}
  .about-body p{font-size:clamp(1rem,1.4vw,1.1rem);line-height:1.92;color:var(--bone-dim);margin-bottom:1.5rem}
  .about-body strong{color:var(--bone);font-weight:500}
  .about-body .hl{color:var(--mint);font-weight:400}

  .fact-strip{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:2rem}
  .fact{display:inline-flex;align-items:center;gap:.45rem;padding:.42rem .78rem;border:1px solid var(--line);
    border-radius:99px;font-family:var(--mono);font-size:.58rem;letter-spacing:.12em;text-transform:uppercase;
    color:var(--bone-dim);transition:all var(--t-fast) var(--ease-out)}
  .fact:hover{border-color:var(--mint);color:var(--mint);transform:translateY(-2px)}

  /* ══════════════════════════════════════════════════════════════════
     12 · IMPACT
     ══════════════════════════════════════════════════════════════════ */
  .impact{background:var(--ink);border-block:1px solid var(--line)}
  .metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line)}
  .metric{background:var(--ink);padding:clamp(1.6rem,3.5vw,2.6rem) clamp(1rem,2vw,1.6rem);
    position:relative;overflow:hidden;transition:background var(--t-mid)}
  .metric:hover{background:var(--slate)}
  .metric::after{content:'';position:absolute;left:0;bottom:0;width:0;height:2px;
    background:linear-gradient(90deg,var(--mint),var(--iris));transition:width .7s var(--ease-out)}
  .metric.in::after{width:100%}
  .metric-n{font-family:var(--serif);font-size:clamp(2.4rem,5.5vw,4.2rem);line-height:1;
    letter-spacing:-.02em;display:flex;align-items:baseline;gap:.06em}
  .metric-n .suf{font-family:var(--mono);font-size:.32em;letter-spacing:.02em;color:var(--mint)}
  .metric-l{font-family:var(--mono);font-size:.58rem;letter-spacing:.16em;text-transform:uppercase;
    color:var(--bone-faint);margin-top:.7rem;line-height:1.6}

  /* ══════════════════════════════════════════════════════════════════
     13 · EXPERIENCE
     ══════════════════════════════════════════════════════════════════ */
  .tl{position:relative;padding-left:clamp(1.2rem,3vw,2.4rem)}
  .tl::before{content:'';position:absolute;left:0;top:.6rem;bottom:.6rem;width:1px;background:var(--line-strong)}
  .tl::after{content:'';position:absolute;left:0;top:.6rem;width:1px;height:0;
    background:linear-gradient(var(--mint),var(--iris));transition:height 1.4s var(--ease-out)}
  .tl.lit::after{height:calc(100% - 1.2rem)}

  .job{position:relative;padding:0 0 clamp(2.4rem,5vw,3.6rem) clamp(1.4rem,3vw,2.4rem);
    display:grid;grid-template-columns:minmax(0,1fr);gap:1rem;
    opacity:0;transform:translateX(-18px);transition:opacity .8s var(--ease-out),transform .8s var(--ease-out)}
  .job.in{opacity:1;transform:none}
  .job:last-child{padding-bottom:0}
  .job-aside{display:flex;flex-wrap:wrap;align-items:center;gap:.7rem}
  .job-main{min-width:0}
  @media(min-width:1024px){
    .job{grid-template-columns:210px minmax(0,1fr);gap:clamp(1.6rem,3.5vw,3.2rem)}
    .job-aside{flex-direction:column;align-items:flex-start;gap:.55rem;padding-top:.5rem}
  }
  .job-node{position:absolute;left:calc(-1 * clamp(1.2rem,3vw,2.4rem) - 5px);top:.42rem;
    width:11px;height:11px;border-radius:50%;background:var(--void);border:1px solid var(--line-strong);
    transition:all var(--t-mid) var(--ease-spring)}
  .job.in .job-node{border-color:var(--mint);background:var(--mint);box-shadow:0 0 0 4px rgba(95,233,201,.14)}
  .job.current .job-node{animation:livePulse 2.2s var(--ease-io) infinite}

  .job-co{font-family:var(--mono);font-size:.66rem;letter-spacing:.2em;text-transform:uppercase;color:var(--mint)}
  .job-when{font-family:var(--mono);font-size:.6rem;letter-spacing:.1em;color:var(--bone-faint)}
  .job-role{font-family:var(--serif);font-size:clamp(1.5rem,3vw,2.2rem);line-height:1.12;margin-bottom:.9rem}
  .job-loc{font-family:var(--mono);font-size:.58rem;letter-spacing:.14em;text-transform:uppercase;
    color:var(--bone-faint)}
  .job-pts{display:grid;gap:.55rem;max-width:70ch}
  .job-pts li{position:relative;padding-left:1.15rem;font-size:.94rem;line-height:1.72;color:var(--bone-dim)}
  .job-pts li::before{content:'';position:absolute;left:0;top:.62em;width:5px;height:1px;background:var(--iris)}
  .job-pts strong{color:var(--bone);font-weight:500}
  .job-pts .num{color:var(--ember);font-weight:500}

  .status{display:inline-flex;align-items:center;gap:.45rem;padding:.26rem .62rem;border-radius:99px;
    border:1px solid var(--line-strong);font-family:var(--mono);font-size:.54rem;letter-spacing:.14em;
    text-transform:uppercase;color:var(--bone-faint);transition:all var(--t-mid) var(--ease-out)}
  .status .sd{width:5px;height:5px;border-radius:50%;background:currentColor}
  .status[data-s="Running"]{color:var(--mint);border-color:rgba(95,233,201,.4);background:rgba(95,233,201,.07)}
  .status[data-s="ContainerCreating"]{color:var(--iris);border-color:rgba(123,140,255,.4)}
  .status[data-s="Completed"]{color:var(--bone-dim);border-color:var(--line-strong)}

  .job-tags{display:flex;flex-wrap:wrap;gap:.36rem;margin-top:1rem}
  .tag{font-family:var(--mono);font-size:.55rem;letter-spacing:.1em;text-transform:uppercase;
    padding:.24rem .55rem;border:1px solid var(--line);border-radius:2px;color:var(--bone-faint);
    transition:all var(--t-fast)}
  .tag:hover{border-color:var(--iris);color:var(--iris)}

  /* ══════════════════════════════════════════════════════════════════
     14 · STACK
     ══════════════════════════════════════════════════════════════════ */
  .stack{background:var(--ink);border-block:1px solid var(--line)}
  .filters{display:flex;flex-wrap:wrap;gap:.42rem;margin-bottom:2.2rem}
  .filter{padding:.48rem .95rem;border:1px solid var(--line);border-radius:99px;
    font-family:var(--mono);font-size:.58rem;letter-spacing:.14em;text-transform:uppercase;
    color:var(--bone-faint);transition:all var(--t-fast) var(--ease-out)}
  .filter:hover{color:var(--bone);border-color:var(--line-strong)}
  .filter.on{background:var(--mint);border-color:var(--mint);color:var(--void)}

  .domains{display:grid;grid-template-columns:repeat(auto-fill,minmax(268px,1fr));gap:1px;background:var(--line);border:1px solid var(--line)}
  .domain{background:var(--ink);padding:1.6rem;position:relative;overflow:hidden;
    transition:background var(--t-mid) var(--ease-out),opacity var(--t-mid),transform var(--t-mid)}
  .domain:hover{background:var(--slate)}
  .domain.dim{opacity:.22}
  .domain-h{display:flex;align-items:center;justify-content:space-between;gap:.6rem;margin-bottom:1rem}
  .domain-t{font-family:var(--mono);font-size:.62rem;letter-spacing:.18em;text-transform:uppercase;color:var(--mint)}
  .domain-c{font-family:var(--mono);font-size:.55rem;color:var(--bone-faint)}
  .chips{display:flex;flex-wrap:wrap;gap:.34rem}
  .chip{display:inline-block;padding:.34rem .68rem;border:1px solid var(--line);border-radius:3px;
    font-size:.78rem;color:var(--bone-dim);transition:all var(--t-fast) var(--ease-out);will-change:transform}
  .chip:hover{border-color:var(--mint);color:var(--bone);background:rgba(95,233,201,.07);transform:translateY(-2px)}

  /* ══════════════════════════════════════════════════════════════════
     15 · PROJECTS
     ══════════════════════════════════════════════════════════════════ */
  .projects-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:1.4rem}
  .proj{
    position:relative;padding:clamp(1.6rem,3.4vw,2.6rem);border:1px solid var(--line);border-radius:5px;
    background:var(--ink);overflow:hidden;transform-style:preserve-3d;
    transition:border-color var(--t-mid),box-shadow var(--t-mid),transform 220ms var(--ease-out);
  }
  .proj::before{
    content:'';position:absolute;inset:0;opacity:0;transition:opacity var(--t-mid);pointer-events:none;
    background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),rgba(95,233,201,.13),transparent 62%);
  }
  .proj:hover{border-color:var(--line-strong);box-shadow:0 30px 70px -34px rgba(0,0,0,.8)}
  .proj:hover::before{opacity:1}
  .proj-i{font-family:var(--mono);font-size:.58rem;letter-spacing:.2em;color:var(--bone-faint);margin-bottom:1.1rem;display:block}
  .proj-t{font-family:var(--serif);font-size:clamp(1.5rem,2.6vw,2.1rem);line-height:1.14;margin-bottom:.9rem}
  .proj-d{font-size:.95rem;line-height:1.78;color:var(--bone-dim);margin-bottom:1.3rem}
  .proj-d strong{color:var(--bone);font-weight:500}
  .proj-arch{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem;margin-bottom:1.2rem;
    font-family:var(--mono);font-size:.56rem;letter-spacing:.1em;text-transform:uppercase;color:var(--bone-faint)}
  .proj-arch b{color:var(--iris);font-weight:400}
  .proj-arch em{color:var(--bone-faint);font-style:normal}

  /* ══════════════════════════════════════════════════════════════════
     16 · CREDENTIALS
     ══════════════════════════════════════════════════════════════════ */
  .creds{background:var(--ink);border-block:1px solid var(--line)}
  .cert-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:1rem;margin-bottom:2rem}
  .cert{position:relative;padding:1.5rem 1.3rem;border:1px solid var(--line);border-radius:4px;
    background:var(--void);overflow:hidden;transition:transform 220ms var(--ease-out),border-color var(--t-mid)}
  .cert::before{content:'';position:absolute;inset:0;opacity:0;transition:opacity var(--t-mid);pointer-events:none;
    background:radial-gradient(300px circle at var(--mx,50%) var(--my,50%),rgba(123,140,255,.15),transparent 60%)}
  .cert:hover{border-color:var(--iris)}
  .cert:hover::before{opacity:1}
  .cert-badge{width:34px;height:34px;border-radius:50%;border:1px solid var(--line-strong);
    display:grid;place-items:center;margin-bottom:1rem;font-family:var(--mono);font-size:.6rem;color:var(--mint)}
  .cert-n{font-size:.98rem;font-weight:400;line-height:1.42;margin-bottom:.5rem}
  .cert-i{font-family:var(--mono);font-size:.55rem;letter-spacing:.16em;text-transform:uppercase;color:var(--bone-faint)}
  .prog-note{font-family:var(--mono);font-size:.58rem;letter-spacing:.18em;text-transform:uppercase;
    color:var(--bone-faint);margin-bottom:.9rem}

  /* ══════════════════════════════════════════════════════════════════
     17 · EDUCATION
     ══════════════════════════════════════════════════════════════════ */
  .edu-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1.2rem;margin-bottom:2.6rem}
  .edu{padding:1.8rem;border:1px solid var(--line);border-radius:4px;background:var(--ink);position:relative;overflow:hidden;
    transition:border-color var(--t-mid),transform var(--t-mid) var(--ease-out)}
  .edu:hover{border-color:var(--line-strong);transform:translateY(-3px)}
  .edu::after{content:'';position:absolute;left:0;bottom:0;height:2px;width:100%;
    background:linear-gradient(90deg,var(--mint),transparent);transform:scaleX(0);transform-origin:left;
    transition:transform .8s var(--ease-out)}
  .edu.in::after{transform:scaleX(1)}
  .edu-y{font-family:var(--mono);font-size:.58rem;letter-spacing:.18em;color:var(--mint);margin-bottom:.7rem}
  .edu-d{font-family:var(--serif);font-size:1.35rem;line-height:1.24;margin-bottom:.4rem}
  .edu-s{font-size:.88rem;color:var(--bone-dim);margin-bottom:1rem}
  .edu-g{display:inline-flex;align-items:baseline;gap:.4rem;font-family:var(--mono);font-size:.6rem;
    letter-spacing:.12em;text-transform:uppercase;color:var(--bone-faint)}
  .edu-g b{font-family:var(--serif);font-size:1.5rem;letter-spacing:0;color:var(--bone);text-transform:none}

  .langs{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1.4rem}
  .lang-n{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:.55rem;
    font-family:var(--mono);font-size:.6rem;letter-spacing:.14em;text-transform:uppercase}
  .lang-n b{color:var(--bone);font-weight:400}
  .lang-n span{color:var(--bone-faint);font-size:.54rem}
  .lang-bar{height:2px;background:var(--line);position:relative;overflow:hidden}
  .lang-bar i{position:absolute;inset:0 100% 0 0;background:linear-gradient(90deg,var(--mint),var(--iris));
    transition:right 1.2s var(--ease-out)}

  /* ══════════════════════════════════════════════════════════════════
     18 · CONTACT
     ══════════════════════════════════════════════════════════════════ */
  .contact{text-align:center;padding-block:clamp(6rem,14vh,10rem);position:relative;overflow:hidden}
  .contact-h{font-family:var(--serif);font-size:clamp(2.8rem,9vw,7rem);line-height:.96;letter-spacing:-.025em;margin-bottom:1.4rem}
  .contact-h em{font-style:italic;background:linear-gradient(105deg,var(--mint),var(--iris),var(--ember));
    -webkit-background-clip:text;background-clip:text;color:transparent}
  .contact-sub{font-size:clamp(.95rem,1.5vw,1.1rem);line-height:1.8;color:var(--bone-dim);max-width:52ch;margin:0 auto 2.8rem}
  .contact-links{display:flex;flex-wrap:wrap;justify-content:center;gap:.8rem;margin-bottom:3rem}
  .contact-meta{display:flex;flex-wrap:wrap;justify-content:center;gap:1px;background:var(--line);
    border:1px solid var(--line);max-width:760px;margin:0 auto}
  .cm{flex:1 1 190px;background:var(--void);padding:1.15rem 1rem;text-align:left;transition:background var(--t-mid)}
  .cm:hover{background:var(--ink)}
  .cm .k{display:block;font-family:var(--mono);font-size:.53rem;letter-spacing:.2em;text-transform:uppercase;
    color:var(--bone-faint);margin-bottom:.4rem}
  .cm .v{font-size:.88rem;color:var(--bone);word-break:break-word}
  .cm a:hover .v{color:var(--mint)}

  .toast{position:fixed;left:50%;bottom:2rem;transform:translate(-50%,calc(100% + 4rem));z-index:9996;
    padding:.7rem 1.2rem;background:var(--mint);color:var(--void);border-radius:3px;
    font-family:var(--mono);font-size:.6rem;letter-spacing:.16em;text-transform:uppercase;
    transition:transform .5s var(--ease-spring)}
  .toast.up{transform:translate(-50%,0)}

  /* ══════════════════════════════════════════════════════════════════
     19 · FOOTER
     ══════════════════════════════════════════════════════════════════ */
  footer{border-top:1px solid var(--line);background:var(--ink);position:relative;z-index:2}
  .foot{max-width:var(--maxw);margin:0 auto;padding:1.5rem var(--gutter);
    display:flex;flex-wrap:wrap;gap:.9rem;justify-content:space-between;align-items:center;
    font-family:var(--mono);font-size:.56rem;letter-spacing:.14em;text-transform:uppercase;color:var(--bone-faint)}
  .foot b{color:var(--mint);font-weight:400}
  .foot-hint{display:inline-flex;align-items:center;gap:.4rem}
  .foot-hint kbd{padding:.1rem .34rem;border:1px solid var(--line-strong);border-radius:2px;color:var(--bone-dim)}

  /* ══════════════════════════════════════════════════════════════════
     20 · TERMINAL
     ══════════════════════════════════════════════════════════════════ */
  .term-wrap{position:fixed;inset:0;z-index:9995;display:none;align-items:flex-start;justify-content:center;
    padding:clamp(1rem,8vh,6rem) 1rem;background:rgba(6,6,10,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
  .term-wrap.open{display:flex;animation:fadeIn .22s ease forwards;opacity:0}
  .term{width:min(720px,100%);max-height:min(560px,80vh);display:flex;flex-direction:column;
    background:var(--slate);border:1px solid var(--line-strong);border-radius:6px;overflow:hidden;
    box-shadow:0 50px 110px -32px rgba(0,0,0,.85);animation:termIn .34s var(--ease-out) forwards}
  @keyframes termIn{from{transform:translateY(-16px) scale(.985);opacity:0}to{transform:none;opacity:1}}
  .term-bar{display:flex;align-items:center;gap:.5rem;padding:.65rem .9rem;border-bottom:1px solid var(--line);
    background:var(--slate-2);font-family:var(--mono);font-size:.56rem;letter-spacing:.14em;text-transform:uppercase;color:var(--bone-faint)}
  .term-bar .dots{display:flex;gap:.34rem;margin-right:.4rem}
  .term-bar .dots i{width:9px;height:9px;border-radius:50%;display:block}
  .term-bar .dots i:nth-child(1){background:var(--ember)}
  .term-bar .dots i:nth-child(2){background:#F2CB6B}
  .term-bar .dots i:nth-child(3){background:var(--mint)}
  .term-bar .x{margin-left:auto;cursor:pointer;padding:.1rem .4rem;border-radius:2px}
  .term-bar .x:hover{color:var(--bone);background:var(--line)}
  .term-body{flex:1;overflow-y:auto;padding:1rem;font-family:var(--mono);font-size:.74rem;line-height:1.75;
    scrollbar-width:thin;scrollbar-color:var(--line-strong) transparent}
  .term-body::-webkit-scrollbar{width:6px}
  .term-body::-webkit-scrollbar-thumb{background:var(--line-strong);border-radius:3px}
  .term-body .l{white-space:pre-wrap;word-break:break-word;color:var(--bone-dim)}
  .term-body .l.cmd{color:var(--bone)}
  .term-body .l.cmd::before{content:'rahul@controlplane ~ % ';color:var(--mint)}
  .term-body .l.ok{color:var(--mint)}
  .term-body .l.acc{color:var(--iris)}
  .term-body .l.warn{color:var(--ember)}
  .term-body .l.head{color:var(--bone);font-weight:700;letter-spacing:.06em}
  .term-in{display:flex;align-items:center;gap:.5rem;padding:.75rem 1rem;border-top:1px solid var(--line);
    background:var(--slate-2);font-family:var(--mono);font-size:.76rem}
  .term-in .ps{color:var(--mint);white-space:nowrap}
  .term-in input{flex:1;background:none;border:none;outline:none;color:var(--bone);font:inherit;caret-color:var(--mint);min-width:0}

  /* ══════════════════════════════════════════════════════════════════
     21 · RESPONSIVE
     ══════════════════════════════════════════════════════════════════ */
  @media(max-width:1024px){
    .hero-grid{grid-template-columns:1fr;gap:2.6rem}
    .portrait{max-width:330px;margin-inline:auto;width:100%}
    .about-grid{grid-template-columns:1fr;gap:2.4rem}
    .about-aside{position:static}
    .metrics{grid-template-columns:repeat(2,1fr)}
  }
  @media(max-width:768px){
    .hero{padding-top:6rem;min-height:auto}
    .hero-scroll{display:none}
    .portrait-chip{display:none}
    .contact-meta{flex-direction:column}
    .foot{justify-content:center;text-align:center}
  }
  @media(max-width:480px){
    .metrics{grid-template-columns:1fr}
    .mast-line span{font-size:clamp(3rem,17vw,5rem)}
    .btn{padding:.85rem 1.15rem;font-size:.6rem}
    .term-body{font-size:.68rem}
  }

  /* ══════════════════════════════════════════════════════════════════
     22 · REDUCED MOTION
     ══════════════════════════════════════════════════════════════════ */
  @media(prefers-reduced-motion:reduce){
    *,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;
      transition-duration:.001ms!important;scroll-behavior:auto!important}
    .rv,.job,.mast-line span,.hero-eyebrow,.hero-tag,.hero-cta,.portrait{opacity:1!important;transform:none!important}
    .w{opacity:1!important}
    .grain,.aurora span{animation:none!important}
    .cur,.cur-dot{display:none}
  }
  /* No JS: the boot overlay can never be dismissed, so never show it. */
  .no-js #boot{display:none}
  .no-js .rv,.no-js .job,.no-js .w{opacity:1;transform:none}
  </style>
</head>
<body class="is-booting no-js">

<a href="#about" class="btn" style="position:absolute;left:-9999px;top:0;z-index:10001" onfocus="this.style.left='1rem';this.style.top='1rem'" onblur="this.style.left='-9999px'">Skip to content</a>

<!-- ══════ BOOT ══════ -->
<div id="boot" role="status" aria-label="Loading">
  <div class="boot-inner">
    <div class="boot-line"><span class="p">$</span><span class="t">terraform init &amp;&amp; terraform apply -auto-approve</span></div>
    <div class="boot-line"><span class="p">›</span><span class="t">Initializing provider plugins · google · aws · kubernetes</span></div>
    <div class="boot-line"><span class="p">$</span><span class="t">kubectl config use-context rahul-gorai@control-plane</span></div>
    <div class="boot-line ok"><span class="p">✓</span><span class="t">Switched to context "rahul-gorai@control-plane"</span></div>
    <div class="boot-line"><span class="p">$</span><span class="t">reconcile --desired-state ./portfolio.yaml</span></div>
    <div class="boot-line ok"><span class="p">✓</span><span class="t">9 resources reconciled · cluster healthy</span></div>
    <div class="boot-bar"><i></i></div>
    <div class="boot-skip">Press any key to skip</div>
  </div>
</div>

<div class="grain" aria-hidden="true"></div>
<div class="aurora" aria-hidden="true"><span class="a1"></span><span class="a2"></span><span class="a3"></span></div>
<div class="gridlines" aria-hidden="true"></div>
<div class="cur" aria-hidden="true"></div>
<div class="cur-dot" aria-hidden="true"></div>

<!-- ══════ RAIL ══════ -->
<nav class="rail" aria-label="Section navigation">
  <span class="rail-head">Control Plane</span>
  <ul class="rail-list">
    <li><a class="rail-item" href="#index"><span class="rnum">01</span><span class="rdot"></span><span class="rlabel">Index</span></a></li>
    <li><a class="rail-item" href="#about"><span class="rnum">02</span><span class="rdot"></span><span class="rlabel">About</span></a></li>
    <li><a class="rail-item" href="#impact"><span class="rnum">03</span><span class="rdot"></span><span class="rlabel">Impact</span></a></li>
    <li><a class="rail-item" href="#experience"><span class="rnum">04</span><span class="rdot"></span><span class="rlabel">Experience</span></a></li>
    <li><a class="rail-item" href="#stack"><span class="rnum">05</span><span class="rdot"></span><span class="rlabel">Stack</span></a></li>
    <li><a class="rail-item" href="#projects"><span class="rnum">06</span><span class="rdot"></span><span class="rlabel">Projects</span></a></li>
    <li><a class="rail-item" href="#credentials"><span class="rnum">07</span><span class="rdot"></span><span class="rlabel">Credentials</span></a></li>
    <li><a class="rail-item" href="#education"><span class="rnum">08</span><span class="rdot"></span><span class="rlabel">Education</span></a></li>
    <li><a class="rail-item" href="#contact"><span class="rnum">09</span><span class="rdot"></span><span class="rlabel">Contact</span></a></li>
  </ul>
  <div class="rail-foot">
    <div class="rail-prog"><i id="railProg"></i></div>
    <span class="rail-pct" id="railPct">00</span>
  </div>
</nav>

<!-- ══════ TOP BAR ══════ -->
<header class="topbar" id="topbar">
  <div class="tb-left"><span class="live-dot"></span><span>Cluster&nbsp;Healthy</span><span class="tb-clock" id="clock"></span></div>
  <div class="tb-right">
    <button class="tb-btn" id="termBtn" aria-label="Open terminal"><kbd>\`</kbd><span class="lbl">Terminal</span></button>
    <button class="tb-btn" id="themeBtn" aria-label="Toggle colour theme"><span id="themeIcon">◐</span><span class="lbl" id="themeLbl">Night&nbsp;Ops</span></button>
  </div>
</header>

<main>

<!-- ══════ 01 · HERO ══════ -->
<section class="hero" id="index">
  <canvas id="mesh" aria-hidden="true"></canvas>
  <div class="wrap">
    <div class="hero-grid">
      <div>
        <p class="hero-eyebrow">
          <b>Cloud Engineer</b><i></i><span>Sela</span><i></i><span>Pune, IN</span><i></i><b>4× Certified</b>
        </p>
        <h1 class="mast">
          <span class="mast-line one"><span>Rahul</span></span>
          <span class="mast-line two"><span>Gorai</span></span>
        </h1>
        <div class="hero-rule"></div>
        <p class="hero-tag">
          I build cloud infrastructure that <b>disappears</b> — the kind nobody notices,
          because it simply never fails. Kubernetes, Terraform and a stubborn refusal to
          ship anything I can't rebuild from scratch.
        </p>
        <div class="hero-cta">
          <a class="btn solid" href="#experience" data-magnetic>
            <span>View the work</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
          <a class="btn" href="mailto:rahulgorai0206@gmail.com" data-magnetic>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            <span>Get in touch</span>
          </a>
        </div>
      </div>

      <div class="portrait">
        <div class="portrait-chip"><span class="live-dot"></span>Available</div>
        <div class="portrait-chip two">GCP · AWS</div>
        <div class="portrait-frame">
          <picture>
            <source srcset="${PORTRAIT_WEBP}" type="image/webp" />
            <img src="${PORTRAIT_JPG}" width="1205" height="2143" alt="Portrait of Rahul Gorai, Cloud Engineer" fetchpriority="high" decoding="async" />
          </picture>
          <div class="portrait-meta">
            <div><span class="k">Operator</span>Rahul Gorai</div>
            <div style="text-align:right"><span class="k">Region</span>asia-south1</div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="hero-scroll"><i></i><span>Scroll</span></div>
</section>

<!-- ══════ TICKER ══════ -->
<div class="ticker" aria-hidden="true">
  <div class="ticker-track" id="ticker"></div>
</div>

<!-- ══════ 02 · ABOUT ══════ -->
<section id="about">
  <div class="wrap">
    <div class="about-grid">
      <div class="about-aside">
        <p class="eyebrow rv">02 — About</p>
        <h2 class="h-sec rv rv-d1">From concrete<br/>to <em>clusters</em></h2>
        <blockquote class="quote rv rv-d2">
          The best infrastructure is invisible. You only ever learn its name the night it breaks.
          <span class="quote-by">— Working principle</span>
        </blockquote>
      </div>
      <div class="about-body">
        <p class="reveal-words">I started out engineering structures you could touch. A diploma in Civil Engineering in Bishnupur, West Bengal — load paths, tolerances, foundations that have to hold for fifty years. Then I found systems that carry more weight than any bridge I could have drawn, and I never went back.</p>
        <p class="reveal-words">The vocabulary transferred perfectly. Blueprints became Terraform. Load-bearing became load balancing. Factor of safety became replica count. I pivoted into Computer Science, finished with an 8.93 CGPA, and started building the kind of architecture you cannot photograph.</p>
        <p class="reveal-words">Today I design highly available environments on Google Cloud — GKE, Cloud Run, Cloud SQL, Memorystore — and I have taken monoliths apart and rebuilt them cloud-native for a 40% cut in run cost. I write Terraform because a system you cannot recreate from a file is not a system, it is a liability.</p>
        <p class="reveal-words">And when the terminal closes, I run Linux workshops for juniors and peers. Every engineer I have learned from gave their time away freely. That debt only settles one direction.</p>
        <div class="fact-strip rv">
          <span class="fact">Bishnupur → Pune</span>
          <span class="fact">Bengali · English · Hindi</span>
          <span class="fact">Linux workshop host</span>
          <span class="fact">IaC absolutist</span>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ══════ 03 · IMPACT ══════ -->
<section class="impact" id="impact">
  <div class="wrap">
    <p class="eyebrow rv">03 — Impact</p>
    <h2 class="h-sec rv rv-d1">Numbers that <em>held up</em></h2>
    <div class="metrics">
      <div class="metric"><div class="metric-n"><span data-count="40">40</span><span class="suf">%</span></div><div class="metric-l">Run-cost cut by<br/>cloud-native rebuild</div></div>
      <div class="metric"><div class="metric-n"><span data-count="4">4</span><span class="suf">×</span></div><div class="metric-l">Multi-cloud<br/>certifications held</div></div>
      <div class="metric"><div class="metric-n"><span data-count="3">3</span><span class="suf">yrs</span></div><div class="metric-l">Shipping production<br/>cloud infrastructure</div></div>
      <div class="metric"><div class="metric-n"><span data-count="893" data-div="100" data-dec="2">8.93</span></div><div class="metric-l">B.Tech CGPA<br/>Computer Science</div></div>
    </div>
  </div>
</section>

<!-- ══════ 04 · EXPERIENCE ══════ -->
<section id="experience">
  <div class="wrap">
    <p class="eyebrow rv">04 — Experience</p>
    <h2 class="h-sec rv rv-d1">Where the work<br/><em>actually shipped</em></h2>

    <div class="tl" id="tl">

      <article class="job current">
        <span class="job-node"></span>
        <div class="job-aside">
          <span class="job-co">Sela</span>
          <span class="job-when">Feb 2026 — Present</span>
          <span class="job-loc">Pune, Maharashtra · India</span>
          <span class="status" data-s="Running"><span class="sd"></span>Running</span>
        </div>
        <div class="job-main">
        <h3 class="job-role">Cloud Engineer</h3>
        <ul class="job-pts">
          <li>Architecting and operating cloud environments end to end — provisioning, networking, delivery and day-2 reliability.</li>
          <li>Carrying multi-cloud practice across <strong>GCP</strong> and <strong>AWS</strong>, with Kubernetes as the common substrate.</li>
          <li>Extending into <strong>GenAI platform work</strong> — agent runtimes, RAG pipelines and MCP tooling on managed infrastructure.</li>
        </ul>
        <div class="job-tags"><span class="tag">GCP</span><span class="tag">AWS</span><span class="tag">Kubernetes</span><span class="tag">Terraform</span><span class="tag">GenAI</span></div>
        </div>
      </article>

      <article class="job">
        <span class="job-node"></span>
        <div class="job-aside">
          <span class="job-co">Searce Inc</span>
          <span class="job-when">Aug 2024 — Jan 2026</span>
          <span class="job-loc">Mumbai, Maharashtra · India</span>
          <span class="status" data-s="Completed"><span class="sd"></span>Completed</span>
        </div>
        <div class="job-main">
        <h3 class="job-role">Cloud Engineer</h3>
        <ul class="job-pts">
          <li>Designed and shipped highly available, scalable infrastructure on <strong>Google Cloud</strong> — GCE, GKE, Cloud SQL, GCS, Cloud Run, Cloud Functions and Memorystore.</li>
          <li>Transformed monolithic applications into cloud-native services, landing a <span class="num">40% cost saving</span> through sharper resource utilisation.</li>
          <li>Built and maintained CI/CD on <strong>GitHub Actions</strong> and <strong>Cloud Build</strong> for continuous, hands-off delivery.</li>
          <li>Engineered multi-region deployment strategy with <strong>Terraform</strong> and <strong>Ansible</strong> for seamless, repeatable rollouts.</li>
          <li>Ran containerisation with <strong>Docker</strong> and orchestration with <strong>Kubernetes</strong>, lifting application performance and density.</li>
          <li>Operated core networking — <strong>VPC</strong>, subnets and load balancers — for secure, resilient environments.</li>
        </ul>
        <div class="job-tags"><span class="tag">GKE</span><span class="tag">Cloud Run</span><span class="tag">Cloud Build</span><span class="tag">Ansible</span><span class="tag">Docker</span><span class="tag">VPC</span></div>
        </div>
      </article>

      <article class="job">
        <span class="job-node"></span>
        <div class="job-aside">
          <span class="job-co">Searce Inc</span>
          <span class="job-when">Mar 2024 — Jul 2024</span>
          <span class="job-loc">Mumbai, Maharashtra · India</span>
          <span class="status" data-s="Completed"><span class="sd"></span>Completed</span>
        </div>
        <div class="job-main">
        <h3 class="job-role">Cloud Engineer Analyst</h3>
        <ul class="job-pts">
          <li>Entered the cloud practice on delivery work — environment builds, migration support and infrastructure analysis.</li>
          <li>Established version-control discipline across repositories: branching, merging and group permissions on <strong>Git</strong> and <strong>GitHub</strong>.</li>
        </ul>
        <div class="job-tags"><span class="tag">Git</span><span class="tag">GCP</span><span class="tag">Migration</span></div>
        </div>
      </article>

      <article class="job">
        <span class="job-node"></span>
        <div class="job-aside">
          <span class="job-co">Anudip Foundation</span>
          <span class="job-when">Sep 2023 — Jan 2024</span>
          <span class="job-loc">India</span>
          <span class="status" data-s="Completed"><span class="sd"></span>Completed</span>
        </div>
        <div class="job-main">
        <h3 class="job-role">Cloud Engineer</h3>
        <ul class="job-pts">
          <li>First professional cloud role — foundations in Linux administration, networking and AWS service fundamentals.</li>
          <li>Completed the <strong>AWS Certified Cloud Practitioner</strong> track alongside delivery, and graduated <strong>AWS re/Start</strong>.</li>
        </ul>
        <div class="job-tags"><span class="tag">AWS</span><span class="tag">Linux</span><span class="tag">Networking</span></div>
        </div>
      </article>

    </div>
  </div>
</section>

<!-- ══════ 05 · STACK ══════ -->
<section class="stack" id="stack">
  <div class="wrap">
    <p class="eyebrow rv">05 — Stack</p>
    <h2 class="h-sec rv rv-d1">The tools, and<br/>what I do <em>with them</em></h2>

    <div class="filters rv rv-d2" role="tablist" aria-label="Filter stack by discipline">
      <button class="filter on" data-f="all">All</button>
      <button class="filter" data-f="infra">Infrastructure</button>
      <button class="filter" data-f="deliver">Delivery</button>
      <button class="filter" data-f="code">Code &amp; Data</button>
      <button class="filter" data-f="ai">GenAI</button>
    </div>

    <div class="domains rv rv-d3" id="domains">
      <div class="domain" data-g="infra">
        <div class="domain-h"><span class="domain-t">Cloud Platforms</span><span class="domain-c">02</span></div>
        <div class="chips"><span class="chip">Google Cloud</span><span class="chip">AWS</span></div>
      </div>
      <div class="domain" data-g="infra">
        <div class="domain-h"><span class="domain-t">Orchestration</span><span class="domain-c">03</span></div>
        <div class="chips"><span class="chip">Kubernetes</span><span class="chip">Docker</span><span class="chip">Helm</span></div>
      </div>
      <div class="domain" data-g="infra">
        <div class="domain-h"><span class="domain-t">Infrastructure as Code</span><span class="domain-c">03</span></div>
        <div class="chips"><span class="chip">Terraform</span><span class="chip">Ansible</span><span class="chip">HCL</span></div>
      </div>
      <div class="domain" data-g="deliver">
        <div class="domain-h"><span class="domain-t">CI/CD &amp; Version Control</span><span class="domain-c">05</span></div>
        <div class="chips"><span class="chip">GitHub Actions</span><span class="chip">Cloud Build</span><span class="chip">Jenkins</span><span class="chip">GitLab</span><span class="chip">Git</span></div>
      </div>
      <div class="domain" data-g="infra">
        <div class="domain-h"><span class="domain-t">Networking</span><span class="domain-c">05</span></div>
        <div class="chips"><span class="chip">VPC &amp; Subnets</span><span class="chip">Load Balancing</span><span class="chip">DNS</span><span class="chip">TCP/IP</span><span class="chip">HTTP/HTTPS</span></div>
      </div>
      <div class="domain" data-g="code">
        <div class="domain-h"><span class="domain-t">Languages</span><span class="domain-c">04</span></div>
        <div class="chips"><span class="chip">Python</span><span class="chip">Bash</span><span class="chip">Java</span><span class="chip">C</span></div>
      </div>
      <div class="domain" data-g="code">
        <div class="domain-h"><span class="domain-t">Data &amp; Systems</span><span class="domain-c">04</span></div>
        <div class="chips"><span class="chip">MySQL</span><span class="chip">Memorystore</span><span class="chip">Linux</span><span class="chip">macOS</span></div>
      </div>
      <div class="domain" data-g="ai">
        <div class="domain-h"><span class="domain-t">Generative AI</span><span class="domain-c">05</span></div>
        <div class="chips"><span class="chip">Agent Dev Kit</span><span class="chip">Multi-Agent</span><span class="chip">RAG</span><span class="chip">MCP</span><span class="chip">LLMs</span></div>
      </div>
    </div>
  </div>
</section>

<!-- ══════ 06 · PROJECTS ══════ -->
<section id="projects">
  <div class="wrap">
    <p class="eyebrow rv">06 — Projects</p>
    <h2 class="h-sec rv rv-d1">Things I built<br/>because they <em>needed building</em></h2>

    <div class="projects-grid">
      <article class="proj rv rv-d2" data-tilt>
        <span class="proj-i">PROJECT 01 / DELIVERY</span>
        <h3 class="proj-t">Multi-Cloud Delivery Pipeline</h3>
        <p class="proj-d">A multi-stage, multi-cloud CI/CD pipeline in <strong>GitHub Actions</strong> that deploys several applications from one control surface — running on <strong>self-hosted ARC runners inside a GKE cluster</strong>, so build capacity scales with the cluster instead of against a hosted-runner quota.</p>
        <div class="proj-arch"><b>GitHub Actions</b><em>›</em><b>ARC Runners</b><em>›</em><b>GKE</b><em>›</em><b>Multi-Cloud</b></div>
        <div class="job-tags"><span class="tag">CI/CD</span><span class="tag">Kubernetes</span><span class="tag">Autoscaling</span><span class="tag">Multi-Cloud</span></div>
      </article>

      <article class="proj rv rv-d3" data-tilt>
        <span class="proj-i">PROJECT 02 / GENAI</span>
        <h3 class="proj-t">Multi-Agent Assistant Platform</h3>
        <p class="proj-d">A multi-agent chatbot built on the <strong>Google Agent Development Kit</strong>, combining <strong>RAG</strong> retrieval, custom agent tools and an <strong>MCP server</strong> for capability exposure. Served from <strong>Cloud Run</strong> behind a load balancer — scales to zero between conversations, scales out under load.</p>
        <div class="proj-arch"><b>Google ADK</b><em>›</em><b>RAG</b><em>›</em><b>MCP Server</b><em>›</em><b>Cloud Run + LB</b></div>
        <div class="job-tags"><span class="tag">GenAI</span><span class="tag">Agents</span><span class="tag">Serverless</span><span class="tag">Python</span></div>
      </article>
    </div>
  </div>
</section>

<!-- ══════ 07 · CREDENTIALS ══════ -->
<section class="creds" id="credentials">
  <div class="wrap">
    <p class="eyebrow rv">07 — Credentials</p>
    <h2 class="h-sec rv rv-d1">Certified, and<br/><em>four times over</em></h2>

    <div class="cert-grid">
      <article class="cert rv rv-d1" data-tilt>
        <div class="cert-badge">GC</div>
        <h3 class="cert-n">Associate Cloud Engineer</h3>
        <p class="cert-i">Google Cloud</p>
      </article>
      <article class="cert rv rv-d2" data-tilt>
        <div class="cert-badge">TF</div>
        <h3 class="cert-n">Terraform Associate</h3>
        <p class="cert-i">HashiCorp</p>
      </article>
      <article class="cert rv rv-d3" data-tilt>
        <div class="cert-badge">AI</div>
        <h3 class="cert-n">Generative AI Leader</h3>
        <p class="cert-i">Google Cloud</p>
      </article>
      <article class="cert rv rv-d4" data-tilt>
        <div class="cert-badge">AW</div>
        <h3 class="cert-n">Certified Cloud Practitioner</h3>
        <p class="cert-i">Amazon Web Services</p>
      </article>
    </div>

    <p class="prog-note rv">Programmes completed</p>
    <div class="fact-strip rv rv-d1" style="margin-top:0">
      <span class="fact">AWS re/Start Graduate</span>
      <span class="fact">Rapid Migration &amp; Modernization</span>
      <span class="fact">Gen AI: Navigate the Landscape</span>
      <span class="fact">Gen AI: Beyond the Chatbot</span>
    </div>
  </div>
</section>

<!-- ══════ 08 · EDUCATION ══════ -->
<section id="education">
  <div class="wrap">
    <p class="eyebrow rv">08 — Education</p>
    <h2 class="h-sec rv rv-d1">The <em>foundations</em>,<br/>poured early</h2>

    <div class="edu-grid">
      <article class="edu rv rv-d1">
        <p class="edu-y">2021 — 2024</p>
        <h3 class="edu-d">B.Tech, Computer Science &amp; Engineering</h3>
        <p class="edu-s">Bankura Unnayani Institute of Engineering · Bankura, West Bengal</p>
        <p class="edu-g"><b>8.93</b> CGPA</p>
      </article>
      <article class="edu rv rv-d2">
        <p class="edu-y">2018 — 2021</p>
        <h3 class="edu-d">Diploma, Civil Engineering</h3>
        <p class="edu-s">K. G. Engineering Institute · Bishnupur, West Bengal</p>
        <p class="edu-g"><b>8.5</b> CGPA</p>
      </article>
    </div>

    <p class="prog-note rv">Languages</p>
    <div class="langs rv rv-d1" id="langs">
      <div><div class="lang-n"><b>Bengali</b><span>Native</span></div><div class="lang-bar"><i data-lvl="100"></i></div></div>
      <div><div class="lang-n"><b>English</b><span>Bilingual</span></div><div class="lang-bar"><i data-lvl="95"></i></div></div>
      <div><div class="lang-n"><b>Hindi</b><span>Professional</span></div><div class="lang-bar"><i data-lvl="80"></i></div></div>
    </div>
  </div>
</section>

<!-- ══════ 09 · CONTACT ══════ -->
<section class="contact" id="contact">
  <div class="wrap">
    <p class="eyebrow rv" style="justify-content:center">09 — Contact</p>
    <h2 class="contact-h rv rv-d1">Got a cluster<br/>to <em>keep alive?</em></h2>
    <p class="contact-sub rv rv-d2">Greenfield build, legacy migration, or a pipeline that has quietly become everyone's problem — I am always up for the conversation.</p>
    <div class="contact-links rv rv-d3">
      <a class="btn solid" href="mailto:rahulgorai0206@gmail.com" data-magnetic>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
        <span>Send an email</span>
      </a>
      <a class="btn" href="https://www.linkedin.com/in/rahulgorai0206" target="_blank" rel="noopener noreferrer" data-magnetic>
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
        <span>LinkedIn</span>
      </a>
      <a class="btn" href="tel:+918372924492" data-magnetic>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.63 3.36 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.7A16 16 0 0 0 16 16.73l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span>Call</span>
      </a>
    </div>

    <div class="contact-meta rv rv-d4">
      <div class="cm"><button id="copyMail" style="text-align:left;width:100%" data-magnetic><span class="k">Email — click to copy</span><span class="v">rahulgorai0206@gmail.com</span></button></div>
      <div class="cm"><a href="tel:+918372924492"><span class="k">Phone</span><span class="v">+91 83729 24492</span></a></div>
      <div class="cm"><span class="k">Based in</span><span class="v">Pune, Maharashtra, India</span></div>
    </div>
  </div>
</section>

</main>

<footer>
  <div class="foot">
    <span>© <span id="yr">2026</span> Rahul Gorai — <b>Cloud Engineer</b></span>
    <span class="foot-hint">Press <kbd>\`</kbd> or <kbd>Ctrl</kbd>+<kbd>K</kbd> for the terminal</span>
    <span>Node · Cloud Run · <b>asia-south1</b></span>
  </div>
</footer>

<div class="toast" id="toast">Copied to clipboard</div>

<!-- ══════ TERMINAL ══════ -->
<div class="term-wrap" id="termWrap" role="dialog" aria-modal="true" aria-label="Interactive terminal">
  <div class="term">
    <div class="term-bar">
      <span class="dots"><i></i><i></i><i></i></span>
      <span>rahul@controlplane — zsh — 80×24</span>
      <span class="x" id="termX" role="button" tabindex="0" aria-label="Close terminal">esc</span>
    </div>
    <div class="term-body" id="termBody"></div>
    <div class="term-in">
      <span class="ps">rahul@controlplane ~ %</span>
      <input id="termIn" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal input" />
    </div>
  </div>
</div>

<script>
(function(){
  'use strict';
  var doc = document, body = doc.body;
  body.classList.remove('no-js');

  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TOUCH = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  var $  = function(s,c){ return (c||doc).querySelector(s); };
  var $$ = function(s,c){ return Array.prototype.slice.call((c||doc).querySelectorAll(s)); };
  var clamp = function(v,a,b){ return v<a?a:v>b?b:v; };

  /* ══════ BOOT ══════════════════════════════════════════════════ */
  (function boot(){
    var el = $('#boot'), lines = $$('.boot-line'), done = false;
    var seen = false;
    try { seen = sessionStorage.getItem('rg_booted') === '1'; } catch(e){}

    function finish(){
      if (done) return; done = true;
      try { sessionStorage.setItem('rg_booted','1'); } catch(e){}
      el.classList.add('done');
      body.classList.remove('is-booting');
      setTimeout(function(){ if (el.parentNode) el.parentNode.removeChild(el); }, 950);
      startHero();
      doc.removeEventListener('keydown', finish);
      el.removeEventListener('click', finish);
    }

    if (seen || RM) { el.style.display = 'none'; body.classList.remove('is-booting'); startHero(); return; }

    lines.forEach(function(l,i){ setTimeout(function(){ l.classList.add('in'); }, 90 + i*115); });
    setTimeout(finish, 1250);
    doc.addEventListener('keydown', finish);
    el.addEventListener('click', finish);
  })();

  function startHero(){
    var a = $('.mast-line.one'), b = $('.mast-line.two');
    if (a) a.classList.add('go');
    if (b) { b.classList.add('go'); if (!RM) b.classList.add('glitch'); }
  }

  /* ══════ THEME ═════════════════════════════════════════════════ */
  (function theme(){
    var btn = $('#themeBtn'), icon = $('#themeIcon'), lbl = $('#themeLbl'), meta = $('meta[name="theme-color"]');
    var saved = null;
    try { saved = localStorage.getItem('rg_theme'); } catch(e){}
    var start = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    apply(start);

    function apply(t){
      doc.documentElement.setAttribute('data-theme', t);
      icon.textContent = t === 'dark' ? '◐' : '◑';
      lbl.innerHTML = t === 'dark' ? 'Night&nbsp;Ops' : 'Day&nbsp;Ops';
      if (meta) meta.setAttribute('content', t === 'dark' ? '#06060A' : '#F4F1EA');
      try { localStorage.setItem('rg_theme', t); } catch(e){}
    }
    window.__rgTheme = function(){
      apply(doc.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
      return doc.documentElement.getAttribute('data-theme');
    };
    btn.addEventListener('click', window.__rgTheme);
  })();

  /* ══════ CLOCK ═════════════════════════════════════════════════ */
  (function clock(){
    var el = $('#clock'); if (!el) return;
    function pad(n){ return (n<10?'0':'') + n; }
    function tick(){
      var d = new Date();
      // IST = UTC+5:30
      var t = d.getTime() + d.getTimezoneOffset()*60000 + 19800000;
      var i = new Date(t);
      el.textContent = '· ' + pad(i.getHours()) + ':' + pad(i.getMinutes()) + ':' + pad(i.getSeconds()) + ' IST';
    }
    tick(); setInterval(tick, 1000);
  })();

  $('#yr').textContent = String(new Date().getFullYear());

  /* ══════ TICKER ════════════════════════════════════════════════ */
  (function ticker(){
    var el = $('#ticker'); if (!el) return;
    var items = ['Google Cloud','Kubernetes','Terraform','Docker','GKE','Cloud Run','GitHub Actions','Ansible',
                 'Helm','AWS','Cloud Build','Linux','Python','MySQL','Memorystore','VPC','Load Balancing',
                 'Google ADK','RAG','MCP','Jenkins','GitLab','Cloud SQL','Bash'];
    var one = items.map(function(t){ return '<span>' + t + '</span>'; }).join('');
    el.innerHTML = one + one;
  })();

  /* ══════ CURSOR ════════════════════════════════════════════════ */
  (function cursor(){
    if (TOUCH || RM) return;
    var ring = $('.cur'), dot = $('.cur-dot');
    var mx = innerWidth/2, my = innerHeight/2, rx = mx, ry = my, on = false;

    doc.addEventListener('mousemove', function(e){
      mx = e.clientX; my = e.clientY;
      if (!on){ on = true; body.classList.add('cursor-on'); rx = mx; ry = my; }
      dot.style.transform = 'translate(' + (mx-2) + 'px,' + (my-2) + 'px)';
    }, {passive:true});
    doc.addEventListener('mouseleave', function(){ body.classList.remove('cursor-on'); on = false; });

    (function loop(){
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      var s = ring.classList.contains('snap') ? 30 : 18;
      ring.style.transform = 'translate(' + (rx-s) + 'px,' + (ry-s) + 'px)';
      requestAnimationFrame(loop);
    })();

    var hot = 'a,button,[data-magnetic],.chip,.fact,.tag,.filter,.rail-item,.metric,.proj,.cert';
    doc.addEventListener('mouseover', function(e){ if (e.target.closest(hot)) ring.classList.add('snap'); });
    doc.addEventListener('mouseout',  function(e){ if (e.target.closest(hot)) ring.classList.remove('snap'); });
  })();

  /* ══════ MAGNETIC ══════════════════════════════════════════════ */
  (function magnetic(){
    if (TOUCH || RM) return;
    $$('[data-magnetic]').forEach(function(el){
      el.addEventListener('mousemove', function(e){
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width/2) * 0.22;
        var y = (e.clientY - r.top - r.height/2) * 0.32;
        el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
      el.addEventListener('mouseleave', function(){
        el.style.transition = 'transform .45s cubic-bezier(.34,1.56,.64,1)';
        el.style.transform = '';
        setTimeout(function(){ el.style.transition = ''; }, 460);
      });
    });
  })();

  /* ══════ TILT ══════════════════════════════════════════════════ */
  (function tilt(){
    $$('[data-tilt]').forEach(function(el){
      el.addEventListener('pointermove', function(e){
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', (px*100) + '%');
        el.style.setProperty('--my', (py*100) + '%');
        if (TOUCH || RM) return;
        el.style.transform = 'perspective(900px) rotateY(' + ((px-.5)*7).toFixed(2) + 'deg) rotateX(' + ((.5-py)*7).toFixed(2) + 'deg) translateY(-4px)';
      });
      el.addEventListener('pointerleave', function(){ el.style.transform = ''; });
    });
  })();

  /* ══════ REVEAL ENGINE ═════════════════════════════════════════
     IntersectionObserver drives the staggered entrances, but it cannot be
     trusted alone: a fast scroll (End key, scrollbar drag, a restored scroll
     position) outruns IO delivery and strands elements at opacity 0 forever.
     A throttled scroll sweep backs it up so every element always lands. */
  var Reveal = (function(){
    var items = [];
    var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function(en){
      en.forEach(function(e){ if (e.isIntersecting) fire(e.target); });
    }, {threshold:0.1, rootMargin:'0px 0px -6% 0px'}) : null;

    function fire(el){
      for (var i = 0; i < items.length; i++){
        var it = items[i];
        if (it.el === el && !it.fired){
          it.fired = true;
          if (io) io.unobserve(el);
          it.fn(el);
          return;
        }
      }
    }
    function add(el, fn){
      if (!el) return;
      if (!io){ fn(el); return; }          // no IO support → just show it
      items.push({el:el, fn:fn, fired:false});
      io.observe(el);
    }
    var raf = 0;
    function sweep(){
      raf = 0;
      var lim = innerHeight;
      for (var i = 0; i < items.length; i++){
        var it = items[i];
        if (!it.fired && it.el.getBoundingClientRect().top < lim) fire(it.el);
      }
    }
    function schedule(){ if (!raf) raf = requestAnimationFrame(sweep); }
    addEventListener('scroll', schedule, {passive:true});
    addEventListener('resize', schedule, {passive:true});
    setTimeout(sweep, 1600);               // covers a restored scroll position
    return {add:add};
  })();

  $$('.rv,.job,.metric,.edu').forEach(function(el){
    Reveal.add(el, function(e){ e.classList.add('in'); });
  });
  Reveal.add($('#tl'), function(e){ e.classList.add('lit'); });

  /* ══════ WORD-BY-WORD ══════════════════════════════════════════ */
  (function words(){
    var nodes = $$('.reveal-words');
    if (!nodes.length) return;

    if (RM){ return; }

    nodes.forEach(function(p){
      var frag = doc.createDocumentFragment();
      p.innerHTML.split(/(\\s+)/).forEach(function(tok){
        if (/^\\s+$/.test(tok)){ frag.appendChild(doc.createTextNode(tok)); return; }
        if (!tok) return;
        var s = doc.createElement('span');
        s.className = 'w'; s.innerHTML = tok;
        frag.appendChild(s);
      });
      p.innerHTML = ''; p.appendChild(frag);
    });

    var all = $$('.w');
    var raf = 0;
    function paint(){
      raf = 0;
      var mid = innerHeight * 0.72;
      for (var i=0;i<all.length;i++){
        var r = all[i].getBoundingClientRect();
        if (r.top < mid) all[i].classList.add('lit');
        else all[i].classList.remove('lit');
      }
    }
    addEventListener('scroll', function(){ if (!raf) raf = requestAnimationFrame(paint); }, {passive:true});
    addEventListener('resize', paint, {passive:true});
    paint();
  })();

  /* ══════ COUNTERS ══════════════════════════════════════════════
     The true value ships in the HTML so no-JS visitors and crawlers see
     the real number. It is only zeroed once we know we can animate it. */
  (function counters(){
    if (!('IntersectionObserver' in window)) return;
    $$('[data-count]').forEach(function(el){
      el.textContent = '0';
      Reveal.add(el, function(){
        var target = parseFloat(el.getAttribute('data-count'));
        var div = parseFloat(el.getAttribute('data-div') || '1');
        var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
        var final = (target / div).toFixed(dec);
        if (RM){ el.textContent = final; return; }
        var t0 = performance.now(), dur = 1500;
        (function step(now){
          var p = clamp((now - t0) / dur, 0, 1);
          var e2 = 1 - Math.pow(1 - p, 3);
          el.textContent = ((target * e2) / div).toFixed(dec);
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = final;
        })(t0);
      });
    });
  })();

  /* ══════ LANGUAGE BARS ═════════════════════════════════════════ */
  Reveal.add($('#langs'), function(box){
    $$('.lang-bar i', box).forEach(function(bar, i){
      setTimeout(function(){
        bar.style.right = (100 - parseInt(bar.getAttribute('data-lvl'), 10)) + '%';
      }, RM ? 0 : i * 140);
    });
  });

  /* ══════ STACK FILTER ══════════════════════════════════════════ */
  (function filters(){
    var btns = $$('.filter'), doms = $$('.domain');
    btns.forEach(function(b){
      b.addEventListener('click', function(){
        btns.forEach(function(x){ x.classList.remove('on'); });
        b.classList.add('on');
        var f = b.getAttribute('data-f');
        doms.forEach(function(d){ d.classList.toggle('dim', f !== 'all' && d.getAttribute('data-g') !== f); });
      });
    });
  })();

  /* ══════ SCROLL RAIL + TOPBAR ══════════════════════════════════ */
  (function rail(){
    var items = $$('.rail-item');
    var ids = items.map(function(a){ return a.getAttribute('href').slice(1); });
    var bar = $('#topbar'), prog = $('#railProg'), pct = $('#railPct');
    var raf = 0;

    function paint(){
      raf = 0;
      var y = scrollY || pageYOffset;
      var h = doc.documentElement.scrollHeight - innerHeight;
      var p = h > 0 ? clamp(y/h, 0, 1) : 0;
      if (prog) prog.style.height = (p*100) + '%';
      if (pct) pct.textContent = (p*100 < 10 ? '0' : '') + Math.round(p*100);
      bar.classList.toggle('stuck', y > 40);

      var best = 0;
      for (var i=0;i<ids.length;i++){
        var s = doc.getElementById(ids[i]);
        if (s && s.getBoundingClientRect().top <= innerHeight*0.36) best = i;
      }
      items.forEach(function(a,i){ a.classList.toggle('active', i === best); });
    }
    addEventListener('scroll', function(){ if (!raf) raf = requestAnimationFrame(paint); }, {passive:true});
    addEventListener('resize', paint, {passive:true});
    paint();
  })();

  /* ══════ SCRAMBLE ══════════════════════════════════════════════ */
  (function scramble(){
    if (RM || TOUCH) return;
    var GLYPHS = '!<>-_\\\\/[]{}—=+*^?#________';
    $$('.eyebrow,.domain-t,.job-co').forEach(function(el){
      var real = el.textContent, busy = false;
      el.addEventListener('mouseenter', function(){
        if (busy) return; busy = true;
        var f = 0, total = 26;
        var id = setInterval(function(){
          f++;
          var out = '';
          for (var i=0;i<real.length;i++){
            if (i < (f/total)*real.length) out += real[i];
            else if (real[i] === ' ') out += ' ';
            else out += GLYPHS[(Math.random()*GLYPHS.length)|0];
          }
          el.textContent = out;
          if (f >= total){ clearInterval(id); el.textContent = real; busy = false; }
        }, 16);
      });
    });
  })();

  /* ══════ COPY EMAIL ════════════════════════════════════════════ */
  (function copy(){
    var btn = $('#copyMail'), toast = $('#toast');
    function flash(msg){
      toast.textContent = msg; toast.classList.add('up');
      setTimeout(function(){ toast.classList.remove('up'); }, 1900);
    }
    window.__rgToast = flash;
    if (!btn) return;
    btn.addEventListener('click', function(){
      var mail = 'rahulgorai0206@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(mail).then(function(){ flash('Email copied'); },
                                                 function(){ flash(mail); });
      } else { flash(mail); }
    });
  })();

  /* ══════ HERO MESH — a self-healing cluster ════════════════════
     Nodes are scheduled, linked and pass traffic. Every few seconds
     one genuinely fails: it turns ember, drops its edges, and the
     scheduler places a replacement. That is the whole job, drawn.
     ═════════════════════════════════════════════════════════════ */
  (function mesh(){
    var cv = $('#mesh'); if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var W = 0, H = 0, DPR = 1;
    var nodes = [], packets = [], mouse = {x:-9999, y:-9999};
    var running = true, last = 0, killAt = 0;
    var LINK = 190;

    function palette(){
      var light = doc.documentElement.getAttribute('data-theme') === 'light';
      return light
        ? {mint:'14,156,124', iris:'74,91,214', ember:'194,87,27', edge:'20,20,27'}
        : {mint:'95,233,201', iris:'123,140,255', ember:'255,158,100', edge:'237,233,225'};
    }
    var C = palette();

    function count(){
      if (W < 620) return 12;
      if (W < 1024) return 18;
      return 26;
    }

    function spawn(pending){
      return {
        x: Math.random()*W, y: Math.random()*H,
        vx: (Math.random()-.5)*0.22, vy: (Math.random()-.5)*0.22,
        r: 1.6 + Math.random()*1.9,
        state: pending ? 'pending' : 'running',
        t: pending ? 0 : 1,
        ph: Math.random()*Math.PI*2
      };
    }

    function resize(){
      var r = cv.getBoundingClientRect();
      DPR = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = Math.max(1, (W*DPR)|0);
      cv.height = Math.max(1, (H*DPR)|0);
      ctx.setTransform(DPR,0,0,DPR,0,0);
      LINK = W < 620 ? 130 : 190;
      var want = count();
      while (nodes.length < want) nodes.push(spawn(false));
      while (nodes.length > want) nodes.pop();
    }

    function fail(){
      var live = nodes.filter(function(n){ return n.state === 'running'; });
      if (live.length < 6) return;
      var v = live[(Math.random()*live.length)|0];
      v.state = 'failing'; v.t = 1;
    }

    function step(dt){
      // schedule a failure roughly every 4.5s
      killAt -= dt;
      if (killAt <= 0){ fail(); killAt = 3800 + Math.random()*2600; }

      for (var i = nodes.length-1; i >= 0; i--){
        var n = nodes[i];
        n.x += n.vx * dt * 0.06;
        n.y += n.vy * dt * 0.06;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        n.x = clamp(n.x, 0, W); n.y = clamp(n.y, 0, H);
        n.ph += dt * 0.0016;

        // gentle pull toward the pointer
        var dx = mouse.x - n.x, dy = mouse.y - n.y;
        var d2 = dx*dx + dy*dy;
        if (d2 < 62500 && d2 > 1){
          var f = (1 - Math.sqrt(d2)/250) * 0.0012 * dt;
          n.x += dx * f; n.y += dy * f;
        }

        if (n.state === 'pending'){
          n.t += dt/900;
          if (n.t >= 1){ n.t = 1; n.state = 'running'; }
        } else if (n.state === 'failing'){
          n.t -= dt/700;
          if (n.t <= 0){ nodes.splice(i,1); nodes.push(spawn(true)); }
        }
      }

      // traffic
      if (packets.length < 14 && Math.random() < dt/260){
        var a = nodes[(Math.random()*nodes.length)|0];
        var pool = nodes.filter(function(b){
          if (b === a || b.state !== 'running' || a.state !== 'running') return false;
          var ddx = a.x-b.x, ddy = a.y-b.y;
          return ddx*ddx + ddy*ddy < LINK*LINK;
        });
        if (pool.length) packets.push({a:a, b:pool[(Math.random()*pool.length)|0], p:0, s:0.00075 + Math.random()*0.0011});
      }
      for (var k = packets.length-1; k >= 0; k--){
        var pk = packets[k];
        pk.p += pk.s * dt;
        if (pk.p >= 1 || pk.a.state !== 'running' || pk.b.state !== 'running' ||
            nodes.indexOf(pk.a) < 0 || nodes.indexOf(pk.b) < 0) packets.splice(k,1);
      }
    }

    function draw(){
      ctx.clearRect(0,0,W,H);

      // edges
      for (var i=0;i<nodes.length;i++){
        for (var j=i+1;j<nodes.length;j++){
          var a = nodes[i], b = nodes[j];
          var dx = a.x-b.x, dy = a.y-b.y;
          var d2 = dx*dx + dy*dy;
          if (d2 > LINK*LINK) continue;
          var d = Math.sqrt(d2);
          var health = Math.min(a.t, b.t);
          var broken = a.state === 'failing' || b.state === 'failing';
          var alpha = (1 - d/LINK) * 0.30 * health;
          if (alpha <= 0.002) continue;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = 'rgba(' + (broken ? C.ember : C.edge) + ',' + alpha.toFixed(3) + ')';
          ctx.lineWidth = broken ? 0.9 : 0.6;
          ctx.stroke();
        }
      }

      // packets
      for (var k=0;k<packets.length;k++){
        var pk = packets[k];
        var x = pk.a.x + (pk.b.x - pk.a.x) * pk.p;
        var y = pk.a.y + (pk.b.y - pk.a.y) * pk.p;
        var fade = Math.sin(pk.p * Math.PI);
        ctx.beginPath(); ctx.arc(x, y, 1.7, 0, 6.2832);
        ctx.fillStyle = 'rgba(' + C.mint + ',' + (0.85*fade).toFixed(3) + ')';
        ctx.fill();
      }

      // nodes
      for (var n2=0;n2<nodes.length;n2++){
        var n = nodes[n2];
        var col = n.state === 'failing' ? C.ember : (n.state === 'pending' ? C.iris : C.mint);
        var pulse = 0.55 + 0.45 * Math.sin(n.ph);

        if (n.state === 'pending'){
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 12 * (1 - n.t), 0, 6.2832);
          ctx.strokeStyle = 'rgba(' + col + ',' + (0.5 * n.t).toFixed(3) + ')';
          ctx.lineWidth = 1; ctx.stroke();
        }
        if (n.state === 'failing'){
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 10 * (1 - n.t), 0, 6.2832);
          ctx.strokeStyle = 'rgba(' + col + ',' + (0.55 * n.t).toFixed(3) + ')';
          ctx.lineWidth = 1; ctx.stroke();
        }

        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * (0.85 + 0.2*pulse), 0, 6.2832);
        ctx.fillStyle = 'rgba(' + col + ',' + (0.9 * Math.max(n.t, 0)).toFixed(3) + ')';
        ctx.fill();

        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 4.2, 0, 6.2832);
        ctx.fillStyle = 'rgba(' + col + ',' + (0.07 * Math.max(n.t,0) * pulse).toFixed(3) + ')';
        ctx.fill();
      }
    }

    var queued = false;
    function frame(now){
      queued = false;
      if (!running) return;
      var dt = Math.min(now - last, 50) || 16;
      last = now;
      step(dt); draw();
      queue();
    }
    function queue(){
      if (queued || !running) return;
      queued = true;
      requestAnimationFrame(frame);
    }
    // Single guarded entry point — stops duplicate rAF chains when the
    // visibility and intersection observers both try to resume at once.
    function resume(){
      if (running) return;
      running = true; last = performance.now(); queue();
    }

    resize();
    // Paint one frame synchronously. rAF never fires in a hidden tab, so
    // without this the canvas can sit blank until the tab is first shown.
    step(16); draw();
    addEventListener('resize', resize, {passive:true});
    doc.addEventListener('mousemove', function(e){
      var r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    }, {passive:true});
    doc.addEventListener('mouseleave', function(){ mouse.x = -9999; mouse.y = -9999; });

    if (RM) return;

    var onScreen = true;
    doc.addEventListener('visibilitychange', function(){
      if (doc.hidden) running = false;
      else if (onScreen) resume();
    });

    // pause when the hero scrolls away — no point burning frames off-screen
    new IntersectionObserver(function(en){
      en.forEach(function(e){
        onScreen = e.isIntersecting;
        if (onScreen && !doc.hidden) resume();
        else if (!onScreen) running = false;
      });
    }, {threshold:0.01}).observe(cv);

    new MutationObserver(function(){
      C = palette();
      if (!running) draw(); // repaint immediately if the theme flips while paused
    }).observe(doc.documentElement, {attributes:true, attributeFilter:['data-theme']});

    last = performance.now();
    queue();
  })();

  /* ══════ TERMINAL ══════════════════════════════════════════════ */
  (function terminal(){
    var wrap = $('#termWrap'), bodyEl = $('#termBody'), input = $('#termIn'), openBtn = $('#termBtn'), x = $('#termX');
    var hist = [], hi = -1, primed = false;

    function w(text, cls){
      var d = doc.createElement('div');
      d.className = 'l' + (cls ? ' ' + cls : '');
      d.textContent = text;
      bodyEl.appendChild(d);
      bodyEl.scrollTop = bodyEl.scrollHeight;
    }
    function wl(arr, cls){ arr.forEach(function(t){ w(t, cls); }); }

    function banner(){
      wl(['  ██████   █████  ██   ██ ██    ██ ██     ',
          '  ██   ██ ██   ██ ██   ██ ██    ██ ██     ',
          '  ██████  ███████ ███████ ██    ██ ██     ',
          '  ██   ██ ██   ██ ██   ██ ██    ██ ██     ',
          '  ██   ██ ██   ██ ██   ██  ██████  ███████'], 'acc');
      w('');
      w('Rahul Gorai · Cloud Engineer @ Sela · 4× multi-cloud certified', 'ok');
      w('Type "help" for available commands. Esc to close.', 'warn');
      w('');
    }

    var CMD = {
      help: function(){
        w('AVAILABLE COMMANDS', 'head');
        wl([
          '  whoami         identity and current posting',
          '  about          the short version of the story',
          '  experience     employment history (kubectl-style)',
          '  skills         the full technology stack',
          '  projects       what I have built',
          '  certs          certifications and programmes',
          '  education      degrees and grades',
          '  contact        how to reach me',
          '  terraform      plan the desired state',
          '  neofetch       system information',
          '  theme          toggle night / day ops',
          '  clear          clear the buffer',
          '  exit           close this terminal'
        ]);
      },
      whoami: function(){
        wl(['rahul', '', 'uid=1000(rahul) gid=1000(engineering)'], 'ok');
        wl(['groups=cloud,kubernetes,terraform,linux,genai',
            'role=Cloud Engineer   org=Sela   region=asia-south1 (Pune, IN)',
            'certifications=4      tenure=~3y']);
      },
      about: function(){
        w('cat about.md', 'head');
        wl(['',
            'Started in Civil Engineering — a diploma in Bishnupur, West Bengal.',
            'Discovered that the structures I actually wanted to build were the',
            'ones you cannot photograph. Pivoted to Computer Science (8.93 CGPA)',
            'and have been designing cloud infrastructure ever since.',
            '',
            'Rebuilt monoliths as cloud-native services for a 40% run-cost cut.',
            'Write Terraform on principle: if you cannot recreate it from a file,',
            'it is not a system, it is a liability.',
            '',
            'Runs Linux workshops for juniors. That debt only settles one way.']);
      },
      experience: function(){
        w('kubectl get experience -o wide', 'head');
        w('');
        w('NAME                     ORG               STATUS      AGE     LOCATION', 'acc');
        wl(['cloud-engineer           sela              Running     7m      pune-in',
            'cloud-engineer           searce-inc        Completed   18m     mumbai-in',
            'cloud-engineer-analyst   searce-inc        Completed   5m      mumbai-in',
            'cloud-engineer           anudip-foundation Completed   5m      india']);
        w('');
        w('Highlights: HA GCP builds (GCE/GKE/Cloud SQL/GCS/Cloud Run/Functions/Memorystore),');
        w('40% cost reduction, GitHub Actions + Cloud Build CI/CD, multi-region Terraform +');
        w('Ansible rollouts, Docker/Kubernetes orchestration, VPC and load balancer operations.');
      },
      skills: function(){
        w('STACK', 'head');
        wl(['  cloud        Google Cloud · AWS',
            '  orchestrate  Kubernetes · Docker · Helm',
            '  iac          Terraform · Ansible · HCL',
            '  cicd         GitHub Actions · Cloud Build · Jenkins · GitLab · Git',
            '  network      VPC · Subnets · Load Balancing · DNS · TCP/IP · HTTP/HTTPS · OSI',
            '  languages    Python · Bash · Java · C',
            '  data         MySQL · Memorystore',
            '  systems      Linux · Windows · macOS · Android',
            '  genai        Google Agent Dev Kit · Multi-Agent · RAG · MCP · LLMs']);
      },
      projects: function(){
        w('PROJECTS', 'head');
        w('');
        w('[01] Multi-Cloud Delivery Pipeline', 'ok');
        wl(['     Multi-stage, multi-cloud CI/CD in GitHub Actions deploying multiple',
            '     applications through self-hosted ARC runners on a GKE cluster.',
            '     stack: GitHub Actions › ARC Runners › GKE › Multi-Cloud']);
        w('');
        w('[02] Multi-Agent Assistant Platform', 'ok');
        wl(['     Multi-agent chatbot on the Google Agent Development Kit with RAG,',
            '     agent tools and an MCP server. Cloud Run behind a load balancer.',
            '     stack: Google ADK › RAG › MCP Server › Cloud Run + LB']);
      },
      certs: function(){
        w('CERTIFICATIONS', 'head');
        wl(['  ✓ Google Cloud Certified — Associate Cloud Engineer',
            '  ✓ HashiCorp Certified — Terraform Associate',
            '  ✓ Google Cloud Certified — Generative AI Leader',
            '  ✓ AWS Certified — Cloud Practitioner'], 'ok');
        w('');
        w('PROGRAMMES', 'head');
        wl(['  · AWS re/Start Graduate',
            '  · Rapid Migration & Modernization Program',
            '  · Gen AI: Navigate the Landscape',
            '  · Gen AI: Beyond the Chatbot']);
      },
      education: function(){
        w('EDUCATION', 'head');
        wl(['  2021–2024  B.Tech, Computer Science & Engineering      8.93 CGPA',
            '             Bankura Unnayani Institute of Engineering',
            '  2018–2021  Diploma, Civil Engineering                   8.50 CGPA',
            '             K. G. Engineering Institute, Bishnupur',
            '',
            '  languages  Bengali (native) · English (bilingual) · Hindi (professional)']);
      },
      contact: function(){
        w('CONTACT', 'head');
        wl(['  email     rahulgorai0206@gmail.com',
            '  phone     +91 83729 24492',
            '  linkedin  linkedin.com/in/rahulgorai0206',
            '  based     Pune, Maharashtra, India'], 'ok');
      },
      terraform: function(){
        w('terraform plan', 'head');
        w('');
        wl(['Terraform will perform the following actions:', '']);
        wl(['  # career.opportunity will be created', '  + resource "career" "opportunity" {'], 'ok');
        wl(['      + role          = "Cloud Engineer"',
            '      + availability  = "open to interesting problems"',
            '      + stack         = ["gcp", "aws", "kubernetes", "terraform"]',
            '      + response_time = "fast"',
            '    }']);
        w('');
        w('Plan: 1 to add, 0 to change, 0 to destroy.', 'warn');
        w('Apply? Run: contact', 'acc');
      },
      neofetch: function(){
        // Plain ASCII only — box-drawing glyphs fall back to a proportional
        // face on some systems and the diagram loses alignment.
        wl(['  +-----+ +-----+ +-----+    rahul@controlplane',
            '  | pod | | pod | | pod |    ---------------------------',
            '  +--+--+ +--+--+ +--+--+    OS        Linux (daily driver)',
            '     |       |       |       Role      Cloud Engineer @ Sela',
            '     +-------+-------+       Uptime    ~3 years in production',
            '             |               Shell     bash - zsh',
            '      +------+------+        Cloud     GCP - AWS',
            '      |   control   |        IaC       Terraform - Ansible',
            '      |    plane    |        Orch      Kubernetes - Docker - Helm',
            '      +-------------+        Certs     4x multi-cloud',
            '                             Region    asia-south1'], 'acc');
      },
      theme: function(){
        var t = window.__rgTheme ? window.__rgTheme() : 'dark';
        w('theme → ' + t, 'ok');
      },
      clear: function(){ bodyEl.innerHTML = ''; },
      exit: function(){ close(); }
    };

    var ALIAS = {
      ls:'help', '?':'help', man:'help', h:'help',
      cv:'experience', resume:'experience', work:'experience', jobs:'experience',
      stack:'skills', tech:'skills',
      email:'contact', hire:'contact', reach:'contact',
      me:'whoami', id:'whoami',
      cert:'certs', certifications:'certs',
      edu:'education', school:'education',
      tf:'terraform', plan:'terraform',
      cls:'clear', quit:'exit', q:'exit'
    };

    function run(raw){
      var line = raw.trim();
      w(line, 'cmd');
      if (!line) return;
      hist.unshift(line); hi = -1;

      var key = line.toLowerCase().split(/\\s+/)[0];
      if (key === 'sudo'){ w('rahul is not in the sudoers file. This incident has been reported.', 'warn'); return; }
      if (key === 'cat'){
        var f = line.toLowerCase().split(/\\s+/)[1] || '';
        if (f.indexOf('about') === 0){ CMD.about(); return; }
        w('cat: ' + (f || 'missing operand') + ': No such file or directory', 'warn'); return;
      }
      if (key === 'kubectl'){ CMD.experience(); return; }
      if (key === 'rm'){ w('Nice try. This cluster has deletion protection enabled.', 'warn'); return; }
      if (key === 'echo'){ w(line.slice(5)); return; }

      var fn = CMD[key] || CMD[ALIAS[key]];
      if (fn) fn();
      else {
        w('command not found: ' + key, 'warn');
        w('Type "help" to see what is available.');
      }
      w('');
    }

    function open(seed){
      wrap.classList.add('open');
      if (!primed){ primed = true; banner(); }
      if (seed) input.value = seed;
      setTimeout(function(){ input.focus(); }, 60);
    }
    function close(){ wrap.classList.remove('open'); input.blur(); }
    window.__rgTerm = open;

    openBtn.addEventListener('click', function(){ open(); });
    x.addEventListener('click', close);
    x.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') close(); });
    wrap.addEventListener('click', function(e){ if (e.target === wrap) close(); });

    input.addEventListener('keydown', function(e){
      if (e.key === 'Enter'){ run(input.value); input.value = ''; }
      else if (e.key === 'Escape'){ close(); }
      else if (e.key === 'ArrowUp'){ e.preventDefault(); if (hi < hist.length-1){ hi++; input.value = hist[hi]; } }
      else if (e.key === 'ArrowDown'){ e.preventDefault(); if (hi > 0){ hi--; input.value = hist[hi]; } else { hi = -1; input.value = ''; } }
      else if (e.key === 'Tab'){
        e.preventDefault();
        var v = input.value.toLowerCase();
        if (!v) return;
        var keys = Object.keys(CMD);
        for (var i=0;i<keys.length;i++){ if (keys[i].indexOf(v) === 0){ input.value = keys[i]; break; } }
      }
    });

    doc.addEventListener('keydown', function(e){
      var open_ = wrap.classList.contains('open');
      if (e.key === 'Escape' && open_){ close(); return; }
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)){ e.preventDefault(); open_ ? close() : open(); return; }
      if (open_) return;

      var t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === '\`' || e.key === '~'){ e.preventDefault(); open(); return; }
      // start typing a letter anywhere and the terminal catches it
      if (/^[a-z]$/i.test(e.key)) open(e.key);
    });
  })();

})();
</script>
</body>
</html>`;

functions.http('aboutMe', (req, res) => {
  res.set('Content-Type', 'text/html; charset=utf-8');
  res.set('Cache-Control', 'public, max-age=3600');
  res.set('X-Content-Type-Options', 'nosniff');
  res.status(200).send(html);
});
