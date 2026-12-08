# AI Developer Society (ADS) — Digital Ecosystem

> **"Imagine. Innovate. Build the Future."** · *"Where Curiosity Meets Innovation."*

A modular, futuristic, accessible React + TypeScript + Tailwind CSS frontend ecosystem built for a college-based **AI Developer Society**, designed for seamless transition to a production Node.js + PostgreSQL + Prisma backend.

---

## Core Modules Implemented (Frontend Milestone)

1. **Public Society Platform**
   - **Homepage**: Interactive 3D Three.js neural lattice hero (`NeuralCanvas3D` with 2D SVG fallback), GSAP scroll reveals, animated demonstration metrics, About preview, 9 Technical Domains, Upcoming Events, Featured Projects, Leadership Team, Innovation Gallery, Testimonials, Join CTA, and Footer.
   - **About Us**: Vision, mission, philosophy, objectives, interactive timeline, and faculty advisor details.
   - **Technical Domains (`/domains` & `/domains/:slug`)**: Dedicated pages for all 9 guilds (AI, ML, Web, App, Data Science, Robotics & IoT, Cybersecurity, Cloud & DevOps, UI/UX & Graphics) with Beginner/Intermediate/Advanced roadmaps, coordinators, resources, and related projects.
   - **Events & Hackathons (`/events` & `/events/:slug`)**: Filterable cards, Interactive Monthly Calendar, registration/cancellation, schedules, speakers, FAQs, and Zod-validated registration form.
   - **Project Showcase (`/projects` & `/projects/:slug`)**: Displays admin-approved/published projects only, with category filters and full technical case-study pages.
   - **Our Team (`/team`)**: Searchable organizational directory across executive, faculty, and guild teams.
   - **Resources & Learning Hub (`/resources`)**: Authorized resources across 10 categories plus 6 interactive career roadmaps with persistent milestone tracking.
   - **Recruitment Portal (`/recruitment`)**: Open positions, selection process, Zod-validated application form, and private application status lookup.
   - **Community Hub (`/community`)**: Authenticated discussion board, domain groups, likes, replies, and moderation reporting (no unrestricted anonymous posting).
   - **Innovation Gallery (`/gallery`)**: Masonry layout with category filters and lightbox viewer.
   - **Achievements, Leaderboard & Certificate Verification (`/achievements` & `/verify-certificate`)**: Gamified leaderboard and instant verification against the demo certificate registry (try `ADS-2026-NH-0042`).
   - **Contact Page (`/contact`)**: Configurable campus details and validated inquiry form.

2. **Role-Based Dashboards (Demo Mode)**
   - **Login & Registration (`/login`, `/register`)**: Demo role switcher (`Student`, `Admin`, `Super Admin`), password visibility toggle, forgot password flow, and public registration locked to `student` role.
   - **Student Dashboard (`/dashboard/student`)**: 13-section SaaS workspace including Overview, Digital Membership Card, Profile editor, Guild selector, Events, Projects, Project Submission (`Submitted -> Under Review -> Approved/Published`), Learning progress, Certificates, Achievements, Leaderboard, Notifications, and Settings.
   - **Admin Dashboard (`/dashboard/admin`)**: 16-section portal including Member Management + CSV export, Recruitment review, Event CRUD + CSV export, Project approval & homepage featuring, Domain/Team/Resource/Gallery/Announcement/Certificate managers, Community moderation, Recharts Analytics, Activity Logs, and **Website Appearance Studio**.
   - **Super Admin Console (`/dashboard/superadmin`)**: Administrator promotion/demotion, granular RBAC permissions matrix, global settings, Appearance Studio, and severity-filtered security audit logs.

3. **Differentiating Ecosystem Features**
   - **Website Appearance Studio**: Live-preview editor for Hero text/buttons, 3D & particle toggles, section visibility/reordering, and society branding—sanitized against script injection.
   - **Visitor Appearance Settings**: Floating browser-local preferences (Dark/Light theme, Accent spectrum, Reduced Motion respecting OS settings, Particle toggle, Layout density).
   - **ADS AI ASSISTANT**: Floating interactive chat widget with typing indicator, message history, and suggested quick questions.

---

## Setup & Installation

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Run unit & component tests
npm test

# 4. Typecheck and build production bundle
npm run typecheck
npm run build
```

Copy `.env.example` to `.env` when wiring future backend endpoints (`VITE_API_BASE_URL`).

---

## Demo Accounts & Verification

On `/login`, you can click any instant demo role button:
- **Student Member**: `student@ads.demo` (any 4+ character demo password)
- **Society Admin**: `admin@ads.demo`
- **Super Admin**: `superadmin@ads.demo`

> **Security Note**: Demo authentication and localStorage persistence are strictly for frontend prototyping. Production deployment (Phase 9) must implement server-side password hashing, secure HTTP-only sessions, rate limiting, and server-enforced RBAC.
