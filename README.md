# Rahul Gorai — Portfolio

**Concept: "THE CONTROL PLANE"**
A portfolio that doesn't *describe* what a cloud engineer does — it *runs* like one.

---

## 0. The problem with the current site

The existing `index.js` is competent but generic. It is a cream-paper editorial template with a
navy block, a circular avatar and a gold accent. You could swap the name for a lawyer, an
architect or a wedding photographer and nothing would break. That is the tell: **nothing in the
design knows what Rahul does for a living.**

It also has three concrete defects:

| # | Defect | Evidence |
|---|--------|----------|
| 1 | `og:image` + favicon are **dead** | LinkedIn CDN signed token `e=1778112000` expired **2026‑05‑07**; URL returns **HTTP 403**. Every WhatsApp / LinkedIn / Twitter share preview is currently broken. |
| 2 | Content is thin and partly stale | No projects, no certifications, no metrics, no GCP work — despite GCP being the current day job. Copy says "focus on AWS" while the résumé is GCP-led. |
| 3 | Animation is decorative, not communicative | Four `fadeUp` keyframes and one IntersectionObserver. Motion adds polish but carries zero meaning. |

---

## 1. The idea

> **The site is a live cluster. Scrolling through it is a reconciliation loop.**

Rahul's craft is *orchestration*: declaring desired state and letting the system converge on it.
Self-healing. Reconciliation. Infrastructure that is invisible precisely because it works. That
metaphor is not decoration here — it is the site's actual operating principle, expressed in four
places:

1. **The hero background is a real, running service mesh.** Canvas-rendered nodes are scheduled,
   linked, and pass traffic. Every few seconds a node genuinely *fails* — turns ember-red, drops
   its edges — and the mesh **reschedules it**: a replacement spawns, links re-form, traffic
   resumes. It is a working demonstration of self-healing infrastructure sitting behind his name.
   Nobody's portfolio does this.
2. **Experience entries deploy rather than fade in.** Each timeline item enters as a rollout:
   `Pending → ContainerCreating → Running`, with a connector line that draws itself downward. The
   status pill is real state, driven by the scroll position.
3. **The scroll rail is a resource list.** A fixed left rail renders sections as cluster resources
   with live-updating readiness (`3/3`), so scroll progress reads as `kubectl get` output.
4. **A real terminal is built in.** Press `` ` `` or `Ctrl+K` — or just start typing — and a
   command palette drops in. `whoami`, `kubectl get experience`, `terraform plan`, `cat about.md`,
   `certs`, `theme`. It is the easter egg a cloud engineer *should* have, and it doubles as the
   fastest keyboard navigation on the page.

Everything else — type, colour, motion — serves that spine.

---

## 2. Art direction

### 2.1 The tension

High-contrast **editorial serif** against **technical monospace**. Luxury magazine masthead meets
terminal buffer. That collision is the whole visual identity: the *human* (serif, warm, italic,
enormous) and the *machine* (mono, small, uppercase, tracked-out). Neither wins. The page
alternates between them deliberately — serif for what Rahul thinks, mono for what the system says.

### 2.2 Type stack

| Role | Face | Why |
|------|------|-----|
| Display | **Instrument Serif** (400 + italic) | Genuinely beautiful high-contrast serif with real personality. Almost nobody uses it. Set at `clamp(4rem, 13vw, 12rem)` it is architecture, not text. The italic is the signature move. |
| UI / body | **Space Grotesk** (300–700) | Neo-grotesque with quirks (that `g`, that `a`). Technical without being cold. Pairs with a serif better than Inter ever will. |
| Data / system | **JetBrains Mono** (400–700) | Every label, status pill, coordinate, timestamp, terminal line. Wide, legible, unmistakably engineering. |

Loaded as one Google Fonts request, `display=swap`, behind `preconnect`.

### 2.3 Palette — "Aurora on Obsidian"

Not another navy-and-gold portfolio. A near-black base lets three luminous accents behave like
light sources rather than paint.

```
--void      #06060A   near-black base
--ink       #0B0B12   elevated surface
--slate     #14141E   cards, wells
--bone      #EDE9E1   warm off-white — primary text (never pure #fff)
--mint      #5FE9C9   PRIMARY  · healthy state, links, focus
--iris      #7B8CFF   SECONDARY · data, edges, traffic
--ember     #FF9E64   TERTIARY  · failure state, warnings, emphasis
```

The trio is deliberately semantic, not arbitrary: **mint = healthy, iris = in-flight, ember =
failing.** The cluster animation, the deploy pills and the terminal all use the same three
colours to mean the same three things, so the palette teaches itself.

**Light mode** ("day ops") inverts to warm paper `#F4F1EA` with darkened accents — a genuine
second design, not a CSS filter. Toggle persists to `localStorage`, respects
`prefers-color-scheme` on first visit.

### 2.4 Texture

- Film grain via inline SVG `feTurbulence`, ~3.5 % opacity, fixed overlay.
- Aurora bloom: two enormous blurred radial gradients drifting on a 30 s loop.
- Hairline grid at 4 % opacity — the graph paper an architect works on.

---

## 3. Motion system

Every animation obeys one budget and one curve set. No exceptions.

| Token | Value | Used for |
|-------|-------|----------|
| `--ease-out` | `cubic-bezier(.16,1,.3,1)` | Entrances. Fast start, long glide. |
| `--ease-io` | `cubic-bezier(.65,0,.35,1)` | State changes. |
| `--ease-spring` | `cubic-bezier(.34,1.56,.64,1)` | Overshoot — pills, badges, cursor. |
| Durations | 180 / 420 / 900 ms | Micro / standard / cinematic. |

**Signature interactions**

1. **Boot sequence** — ≤ 1.1 s reconciliation log, wipes away on a mask reveal. Skippable by any
   key or click. Never shown twice in a session (`sessionStorage`).
2. **Kinetic masthead** — "RAHUL GORAI" reveals per-character from a clip mask, 22 ms stagger,
   with a 3-frame glitch on the italic `GORAI`.
3. **Magnetic cursor** — custom reticle that eases toward the pointer and *snaps* to buttons,
   scaling and inverting over them. Disabled on touch.
4. **Scroll-linked text reveal** — the About paragraph brightens word-by-word as it crosses the
   viewport centre. Driven by `IntersectionObserver` + per-word spans, not scroll listeners.
5. **Text scramble** — nav and section labels shuffle through glyphs on hover, ~400 ms to settle.
6. **3D tilt** — project and certification cards tilt on pointer with a specular sheen that
   tracks the cursor.
7. **Counters** — metrics count up with an ease-out ramp when they enter view.
8. **Infinite marquee** — duplicated track, `translate3d`, pauses on hover.

**Discipline:** all of it collapses under `@media (prefers-reduced-motion: reduce)` — canvas
freezes on a static frame, reveals become instant, marquee stops. Canvas also pauses on
`visibilitychange` and drops to ~30 fps and half the node count on narrow viewports. Motion is a
luxury, not a tax on the battery.

---

## 4. Page architecture

```
┌─ BOOT          reconciliation log → mask wipe                    (≤1.1s, once)
├─ RAIL          fixed left resource list, live readiness          (persistent)
├─ 01 HERO       kinetic masthead · self-healing mesh canvas · portrait
├─ ── TICKER     infinite marquee of the certified stack
├─ 02 ABOUT      editorial 2-col · sticky serif pull-quote · word-by-word reveal
├─ 03 IMPACT     four counters — 40% cost, 4× certified, 2.5 yrs, 8.93 CGPA
├─ 04 EXPERIENCE deployment timeline, 4 roles, rollout status animation
├─ 05 STACK      filterable capability matrix, 7 domains, magnetic chips
├─ 06 PROJECTS   2 feature cards, 3D tilt + specular sheen
├─ 07 CREDENTIALS 4 certifications + 4 programmes, badge wall
├─ 08 EDUCATION  2 cards + languages
├─ 09 CONTACT    oversized CTA, magnetic buttons, click-to-copy email
└─ FOOTER        build stamp · terminal hint
   TERMINAL      overlay, summoned by ` / Ctrl+K / typing
```

---

## 5. Content — sourced strictly from résumé + LinkedIn

Where the two disagree, **LinkedIn wins** (it is current; the résumé still says "Searce —
Present").

**Identity** · Rahul Gorai · Cloud Engineer @ Sela · 4× Multi-Cloud Certified · Pune, MH, India ·
from Bishnupur, West Bengal · `rahulgorai0206@gmail.com` · +91 83729 24492 ·
`linkedin.com/in/rahulgorai0206`

**Experience**

| Role | Company | Period | Where |
|------|---------|--------|-------|
| Cloud Engineer | Sela | Feb 2026 – Present | Pune |
| Cloud Engineer | Searce Inc | Aug 2024 – Jan 2026 | Mumbai |
| Cloud Engineer Analyst | Searce Inc | Mar 2024 – Jul 2024 | Mumbai |
| Cloud Engineer | Anudip Foundation | Sep 2023 – Jan 2024 | India |

Highlights carried from the résumé: HA/scalable GCP builds on GCE, GKE, Cloud SQL, GCS, Cloud
Run, Cloud Functions, Memorystore · monolith → cloud-native at **40 % cost saving** · CI/CD on
GitHub Actions + Cloud Build · multi-region IaC with Terraform + Ansible · Docker/K8s
orchestration · VPC, subnets, load balancers.

**Stack** — Cloud: GCP, AWS · Orchestration: Kubernetes, Docker, Helm · IaC: Terraform, Ansible,
HCL · CI/CD: GitHub Actions, Cloud Build, Jenkins, GitLab, Git · Languages: Python, Bash, Java, C
· Data: MySQL, Memorystore · Networking: OSI, TCP/IP, DNS, HTTP/HTTPS, load balancing · GenAI:
Google ADK, agents, RAG, MCP, LLMs · Systems: Linux, Windows, macOS, Android

**Projects**
1. **Multi-Cloud Delivery Pipeline** — multi-stage, multi-cloud CI/CD in GitHub Actions deploying
   multiple applications through **self-hosted ARC runners on GKE**.
2. **Multi-Agent Assistant** — multi-agent chatbot on **Google Agent Development Kit** with RAG,
   agent tools and an **MCP server**, served from Cloud Run behind a load balancer.

**Credentials** — Google Cloud Associate Cloud Engineer · HashiCorp Terraform Associate · Google
Cloud Generative AI Leader · AWS Certified Cloud Practitioner. Programmes: AWS re/Start Graduate ·
Rapid Migration & Modernization · Gen AI: Navigate the Landscape · Gen AI: Beyond the Chatbot.

**Education** — B.Tech CSE, Bankura Unnayani Institute of Engineering, 2021–2024, **8.93 CGPA** ·
Diploma Civil Engineering, K. G. Engineering Institute Bishnupur, 2018–2021, **8.5 CGPA**

**Languages** — Bengali (native) · English (bilingual) · Hindi (professional)

**Narrative thread** — the civil-engineering diploma is not a detour to hide, it is the best line
in the story: *he started by engineering structures you can touch, and moved to ones you can't.*
Foundations, load-bearing, blueprints, failure tolerance — the vocabulary transfers exactly. The
About section is built on that pivot, closing on the Linux workshops he runs for juniors.

---

## 6. SEO — preserve first, then add

**Rule: not one character of existing meta *text* changes.** The current page ranks; the copy in
`title`, `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description` is
reproduced verbatim, including the em-dashes.

**Two image URLs are repaired**, because they are hard-404s, not ranking assets:

```
favicon + og:image + twitter:image
  media.licdn.com/…?e=1778112000…   ← HTTP 403, token expired 2026-05-07
→ storage.googleapis.com/static-public-bucket-asia/images/about-me-rahul/images/rahul.webp
```

**Additive only** (no removals): `canonical`, `robots`, `theme-color`, `og:site_name`,
`og:locale`, `og:image:alt`, `twitter:card` upgraded `summary` → `summary_large_image` (bigger
share card, same content), and a **JSON-LD `Person` schema** carrying job title, employer, alumni,
skills, credentials and `sameAs` — the single highest-leverage structured-data addition for a
personal brand query like "Rahul Gorai cloud engineer".

Also: semantic landmarks, one `<h1>`, ordered headings, alt text on the portrait, `lang="en"`,
`Cache-Control: public, max-age=3600`.

---

## 7. Engineering constraints

Target is an existing **Cloud Run function** (`@google-cloud/functions-framework`, target
`aboutMe`). Deployment path must not change.

- **Single file, zero new dependencies.** `index.js` keeps exporting `functions.http('aboutMe',…)`
  and returns one self-contained HTML string. `package.json` untouched.
- **No frameworks, no CDN scripts.** Every line of CSS and JS is inline. One external request
  total (Google Fonts) plus the portrait. Nothing to break, nothing to rate-limit, cold start
  stays flat.
- **All animation is vanilla** — Canvas 2D, `requestAnimationFrame`, `IntersectionObserver`,
  CSS custom properties. No GSAP, no Three.js.
- **Escaping** — the HTML lives in a JS template literal, so every backtick and `${` inside CSS
  or JS content must be escaped. Terminal output strings are built with array joins to avoid it.
- **Graceful degradation** — no JS → all content still readable and styled; no canvas → aurora
  gradient fallback; touch → cursor system disabled entirely.

**Budgets:** < 200 KB HTML uncompressed · < 1.5 s to interactive on 4G · 60 fps desktop / ≥ 30 fps
mobile · Lighthouse ≥ 95 across the board · WCAG AA contrast on every text pair, visible focus
rings, full keyboard reachability.

---

## 8. Build order

1. Document skeleton, meta block (verbatim + additive), JSON-LD, font loading
2. Design tokens, reset, both themes, grain/aurora/grid layers
3. Boot sequence + mask wipe
4. Cursor, scroll rail, theme toggle
5. Hero: masthead, portrait, mesh canvas (schedule → traffic → fail → reschedule)
6. Ticker, About + word reveal, Impact counters
7. Experience rollout timeline
8. Stack matrix, Projects tilt cards, Credentials wall, Education
9. Contact + copy-to-clipboard, footer
10. Terminal / command palette
11. Reduced-motion, responsive (1440 / 1024 / 768 / 480 / 360), a11y pass
12. Local verification with `functions-framework`

---

## 9. Run it

```bash
npm install
npm run dev     # http://localhost:8080
```

Deploy is unchanged — same entry point, same runtime, same command you already use.

---

## 10. Verification

`verify.js` checks the **rendered output**, not the source. That distinction matters: the
whole page is one JS template literal, so the inline `<script>` is escaped twice and
`node --check index.js` cannot see inside it. A broken escape ships as a runtime
`SyntaxError` that kills every interaction while the page still looks fine to a linter.
That exact bug happened during the build and this is what caught it.

```bash
npm run verify
```

28 assertions: inline script parses, JSON-LD is valid, every ranking-bearing meta tag is
byte-identical, no dead LinkedIn URLs remain, one `<h1>`, all nine sections present,
portrait has alt text, payload under budget.

**Bugs found and fixed during build-out** — each caught by testing, not by reading:

| # | Bug | Impact |
|---|-----|--------|
| 1 | `\'` inside terminal ASCII art collapsed to a bare `'` in the outer template literal | Runtime `SyntaxError` — **every** interaction dead |
| 2 | Fast scroll outran IntersectionObserver delivery | 3 of 4 jobs and 6 of 35 elements stranded at `opacity: 0` **permanently** |
| 3 | Boot overlay never dismissed without JS | JS-disabled visitors saw a black screen, scroll locked |
| 4 | Masthead waited on a JS-added class | The `<h1>` — the name itself — invisible without JS |
| 5 | Counters shipped as `0` in the HTML | No-JS and crawlers read "0%" instead of "40%" |
| 6 | Toast `translateY(140%)` under-shot its own height | "Copied to clipboard" permanently visible in the corner |
| 7 | Live-dot pulse spread exceeded the flex gap | Ring washed over the "C" of "Cluster Healthy" |
| 8 | Box-drawing glyphs in `neofetch` | Fell back to a proportional face, diagram lost alignment |

The reveal system now pairs IntersectionObserver with a throttled scroll sweep, so no
element can be stranded regardless of scroll speed. Verified against the worst case —
a single instant jump to the bottom of the page — with **35/35 reveals and 4/4 jobs**.

Also verified: no horizontal overflow at 360 / 390 / 480 / 600 / 768 / 860 / 1024 / 1280 /
1440 px; `prefers-reduced-motion` collapses every animation with all content visible;
JS disabled still renders the complete page.

**One judgement call to check:** the "3 yrs" impact metric counts from Anudip Foundation
(Sep 2023) through today. Counting only from the Searce Cloud Engineer role (Mar 2024) it
is ~2.5. Change the `data-count` on that metric if you would rather state the shorter figure.
