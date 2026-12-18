# Fable Culture — Project Context (Master)

## What it is

Fable Culture is a school-based educational website designed to showcase world cultures and related learning in a visual, engaging way for students and staff.

It supports classroom learning and SMSC by presenting:

- Region/continent pages (hero + intro + timeline + structured learning sections)
- A global gallery to showcase work (photos/videos)
- Celebration board galleries (monthly/dated displays)
- A moderated student upload system

---

## Core goals

- Easy for staff/students to navigate
- Easy to add new content each term
- Reliable on Vercel (Linux/case-sensitive file system)
- Reusable components without over-engineering
- Safe access controls for gallery content
- Visually engaging but still school-friendly

---

## Tech Stack (WITH PURPOSE)

### Next.js (framework)

- The main framework running the site

👉 Purpose:

- Handles page routing (e.g. `/south-asia/[country]`)
- Manages server + client rendering
- Improves performance and structure

---

### React (UI library)

- Used inside Next.js to build the interface

👉 Purpose:

- Creates reusable components (Fact File, Timeline, layouts)
- Keeps UI consistent and modular

---

### TypeScript (programming language)

- Strongly typed version of JavaScript

👉 Purpose:

- Prevents errors in structured data (e.g. country objects)
- Makes large datasets safer and easier to manage
- Improves long-term maintainability

---

### Tailwind CSS (styling framework)

- Utility-first CSS system used directly in components

👉 Purpose:

- Fast and consistent styling
- No need for separate CSS files
- Keeps design system uniform

---

### Firebase (backend platform)

#### Firestore (database)

- Stores structured data

👉 Purpose:

- Stores facts, submissions, and metadata
- Enables dynamic content

#### Firebase Storage (file storage)

- Stores uploaded images

👉 Purpose:

- Handles image uploads separately from data
- Scales easily for user content

---

### Vercel (hosting & deployment platform)

- Hosts and deploys the website

👉 Purpose:

- Automatically deploys from GitHub
- Handles production environment
- Important:
  - Uses Linux → case-sensitive file system

---

### Git (version control system)

- Tracks code changes locally

👉 Purpose:

- Allows safe editing and rollback
- Supports branching workflow

---

### GitHub (code hosting platform)

- Stores your repository online

👉 Purpose:

- Enables collaboration
- Connects to Vercel for deployment
- Manages branches (main / dev / feature)

---

### Namecheap (domain provider)

- Manages your domain name

👉 Purpose:

- Controls domain (fable-culture.co.uk)
- Connects domain to Vercel

---

## Project structure (SIMPLIFIED DIRECTION)

- Shared components → global reusable components
- Region-specific components → grouped by region

Example (South Asia used as first clean model):

src/
components/
regions/
south-asia/
SouthAsiaFactFile.tsx
SouthAsiaTimeline.tsx (planned)

👉 Important:
This structure is NOT limited to South Asia — it is the pattern for ALL regions.

---

## Region system (GENERAL PATTERN)

Each region (e.g. South Asia, Africa, Europe) follows:

- Landing page
- Country pages (dynamic routing)
- Shared structure

Example:

- `/south-asia/[country]` (example only — applies to all regions)

---

## Data-driven country page system (IMPORTANT)

Country pages are built using a single shared dynamic route:

- `/south-asia/[country]`

Each country is rendered using a structured data object.

This data includes:

- content (text, facts, descriptions)
- theme (colours, styling)
- image paths (matching the image folder system)

---

### Purpose

- Avoids creating separate pages for each country
- Ensures consistency across all country pages
- Makes it easy to scale to new countries and regions
- Allows layout and structure to remain reusable while content changes

---

### Key concept

The page is fixed.

The data changes.

👉 This is a core architectural pattern used across regions.

## Image system (IMPORTANT — GENERAL RULE)

Images are stored using a consistent structure so components can remain reusable.

Example structure:

public/images/continents/{region}/countries/{country}/

Example (South Asia only as reference):
public/images/continents/south-asia/countries/india/

---

### Rules (CRITICAL)

- filenames must be lowercase
- no spaces in filenames
- file paths must EXACTLY match data file
- consistent folder structure across all countries

---

### Why this exists

This system ensures:

- images load correctly in production (Vercel is case-sensitive)
- no 404 errors from mismatched paths
- components can dynamically load content without special logic

---

### Key concept

This is NOT country-specific logic.

It is a **repeatable structure applied to ALL countries and regions**.

## 👉 Example pattern:

## Timeline System (NEW SHARED FEATURE)

### Overview

A reusable timeline system has been introduced to improve how historical content is displayed across all regions.

### Structure

- Timeline component is shared:

  - `components/shared/Timeline.tsx`

- Timeline data is separated by region:

  - Example: `/data/southAsia/timelines.ts`

---

### Timeline capabilities

Each timeline item supports:

- Year or time range (e.g. 1947–2000)
- Title (event or theme)
- Descriptive text
- Optional emoji (visual cue)
- Guided questions (student thinking prompts)
- Research gaps (areas for enquiry)

---

### Purpose

- Make timelines easier to follow for students
- Encourage critical thinking and discussion
- Move away from static “fact-only” timelines
- Support classroom use and SMSC engagement

---

### Timeline submission system (planned)

A shared submission system will allow:

- Students to submit ideas about timeline periods
- Submissions stored in Firestore
- Moderation via admin interface

This will follow the same pattern as:

- Fact submission system
- Student upload system

---

### Key design rule

The timeline system is:

- NOT region-specific
- Built once
- Reused across ALL regions

## 👉 This prevents duplication and ensures consistency across the site

## 🌏 South Asia Implementation (REFERENCE MODEL)

South Asia is now the first fully implemented region following the intended system design.

It acts as the **reference model for future regions**.

### What has been implemented

- Region landing page (`/south-asia`)
- Dynamic country routing:
  - `/south-asia/[country]`
- Data-driven country pages
- Shared layout structure across all countries

---

### Country page structure (CURRENT STANDARD)

Each country page now includes:

- Overview section (top of page, replaces heavy hero reliance)
- Quick facts section:
  - Population
  - Capital
  - Languages
  - Currency
- Timeline (shared component)
- Fact File Visual Section:
  - Capital
  - Food
  - Culture
  - Wildlife
- Facts section:
  - Static facts (from data file)
  - Dynamic facts (Firestore submissions)

---

### Key UX changes introduced

- Reduced reliance on large hero images
- Moved towards **content-first layout**
- Improved readability and flow
- Replaced gallery-first approach with structured learning sections
- Introduced clickable intro cards for deeper exploration

---

### Timeline system (UPDATED IMPLEMENTATION)

The timeline system has now been visually enhanced:

- Alternating left/right layout
- Central vertical timeline line
- Year-based structure (required in data)
- Designed for readability and classroom discussion

---

### Facts system (CONFIRMED PATTERN)

Facts now follow a hybrid model:

- Static facts defined in data files
- Dynamic facts submitted by students (Firestore)
- Combined at render level

👉 This pattern is now the standard across all regions.

---

### Navigation update (REQUIRED)

South Asia now needs a **clear entry point on the homepage**.

👉 This establishes the pattern:

- Homepage → Region → Country → Content

This navigation structure will apply to all future regions.

---

## ⚠️ Known limitations (POST-LAUNCH)

- Timeline depth is currently uneven across countries
- Some country timelines are too shallow (e.g. Bhutan, Maldives)
- Intro deep-dive pages are placeholders:
  - `/south-asia/geography`
  - `/south-asia/culture`
  - `/south-asia/importance`
- Image selection is functional but not optimised for learning

---

## 🎯 Next development phase

The next phase focuses on **content depth and educational quality**, not system building.

Priority order:

1. Improve region timeline content (South Asia)
2. Deepen weakest country timelines:
   - Bhutan
   - Maldives
   - Afghanistan
   - Nepal
3. Build out intro deep-dive pages:
   - Geography
   - Culture
   - Importance
4. Improve image quality and consistency
5. Add homepage entry points for regions

---

## 🧠 Key architectural confirmation

The following systems are now **proven and stable**:

- Data-driven country pages
- Shared timeline component
- Hybrid facts system (static + Firestore)
- Region-based component structure

👉 These should now be reused for all future regions without redesign.

## Timeline System — Compatibility Layer (IMPORTANT UPDATE)

The timeline system now supports **two data formats**:

### Legacy format (older regions)

```ts
{ year: string, event: string }
```

### New format (current standard)

```ts
{
  year: string,
  title: string,
  text: string,
  periodKey: string
}
```

---

### How this is handled

A **normalisation layer** has been introduced in `RegionContent`:

- Converts legacy timeline items into the new format
- Prevents breaking existing regions (e.g. Middle East)
- Allows gradual migration without rewriting all data

---

### Purpose

- Maintain backward compatibility
- Avoid rushed refactors
- Support stable deployment while improving systems

---

## Timeline Depth Standard (NEW RULE)

All country timelines should now:

- Include **minimum 10 events**
- Follow clear chronological order
- Use student-friendly language
- Include:

  - emoji (visual cue)
  - guided questions
  - research gap at the end

---

### Purpose

- Improve educational value
- Encourage discussion and critical thinking
- Move beyond surface-level timelines

---

## South Asia — Confirmed Reference Model (UPDATED)

South Asia is now the **fully implemented reference model** for the entire platform.

It demonstrates:

- Data-driven country pages
- Fully structured timelines (10+ events)
- Hybrid facts system (static + Firebase)
- Content-first layout design
- Improved UX and readability

---

### Key implication

All future regions must:

- Follow the South Asia structure
- Match its content depth
- Reuse its component patterns

---

## Post-Launch Reality (CONFIRMED)

The system is now:

- Stable
- Scalable
- Reusable across regions

---

### Focus has shifted to:

- Content quality
- Educational depth
- Visual clarity
- Consistency across regions

---

## Key architectural confirmation (UPDATED)

The following systems are now **fully proven**:

- Data-driven country pages
- Shared timeline component (with compatibility support)
- Hybrid facts system (static + Firestore)
- Region-based component structure
- Timeline depth model (10+ structured events)

---

👉 These systems should now be reused without redesign across all future regions.

## Branching & Workflow (IMPORTANT)

This project follows a structured Git workflow to keep development safe, clean, and scalable.

### Core branches

- `main` → Production (live site on Vercel)
- `dev` → Main development branch (staging before production)

---

### Region branches

Each region has its own working branch:

- `south-asia`
- `africa`
- `europe`
- etc.

👉 Purpose:

- Acts as a **development branch for that specific region**
- All feature work for that region branches from here

---

### Feature branches

All new work is created from the relevant region branch:

Example:

- `feature/geography-page`
- `feature/culture-page`
- `feature/image-updates`

Workflow:

1. Branch from region branch (e.g. `south-asia`)
2. Complete the feature
3. Merge back into the region branch
4. Delete the feature branch after completion

---

### Cleanup branches

If small tweaks or fixes are needed after a feature is merged:

- Create a short-lived cleanup branch:

  `cleanup/...`

👉 Purpose:

- Avoid keeping old feature branches alive
- Keep repository clean and organised

---

### Merge flow

Final flow of work:

feature → region (e.g. south-asia) → dev → main

---

### Critical rules

- NEVER work directly on `main`
- NEVER skip `dev` when promoting changes
- ALWAYS branch from the correct region branch
- DELETE feature branches after merging
- Use cleanup branches instead of keeping old branches alive

---

### Sync rule (VERY IMPORTANT)

Before starting any new work:

👉 Ensure `main` and `dev` are at the SAME level

This prevents:

- merge conflicts
- missing features in production
- deployment inconsistencies

## 🛠️ Admin & Moderation Systems (SHARED ARCHITECTURE)

### Overview

Fable Culture includes multiple admin systems that allow **safe student contribution and content moderation** across the platform.

These systems follow a **shared moderation pattern** and are designed to be reused across all regions and content types.

---

## Core Principle (IMPORTANT)

All admin systems follow the same workflow:

1. User submits content → stored in Firestore with `status: "pending"`
2. Admin reviews content via admin interface
3. Admin can:

   - Approve → content becomes visible on the site
   - Delete → content is permanently removed

4. UI updates instantly (no page reload)

---

## 1️⃣ Student Upload System (Gallery Moderation)

### What it does

- Allows students to upload images to the platform

### Data flow

- Image → Firebase Storage
- Metadata → Firestore (`gallerySubmissions`)

### Stored fields include:

- title
- description
- imageUrl
- storagePath
- region
- submittedAt
- status (`pending` / `approved`)

---

### Admin capabilities

- View pending submissions
- Approve uploads → visible in public gallery
- Delete uploads:

  - Removes image from Storage
  - Removes document from Firestore

---

### Key purpose

- Enables student participation
- Maintains safe, moderated gallery content
- Prevents inappropriate uploads from being public

---

## 2️⃣ Facts System (Fact Moderation)

### What it does

- Allows users to submit cultural or regional facts

### Data stored in:

- Firestore collection: `regionFacts`

### Structure includes:

- fact
- continent
- regionKey
- status (`pending` / `approved`)

---

### Admin capabilities

- View pending facts
- Approve → displayed on region/country pages
- Delete → removed permanently

---

### Rendering pattern

Facts displayed on pages are a combination of:

- Static facts (from data files)
- Approved dynamic facts (from Firestore)

---

### Key purpose

- Expands content dynamically
- Encourages student contribution
- Keeps information moderated and accurate

---

## 3️⃣ Timeline Submission System (ADVANCED SYSTEM)

### What it does

- Allows students to submit ideas for timeline events

### Data stored in Firestore includes:

- title
- explanation
- student name
- region
- country
- periodKey
- createdAt
- status (`pending` / `approved`)

---

### Admin capabilities

- Approve / delete submissions
- Filter by:

  - status
  - region
  - country
  - periodKey

- Search by:

  - title
  - explanation
  - student name

- Sort:

  - newest first

- View submission counts
- Instant UI updates (no reload)

---

### Integration with timeline

- Approved submissions are injected into timeline items
- Enhances timelines with real student contributions

---

### Key purpose

- Turns timelines into interactive learning tools
- Encourages research and engagement
- Maintains quality through moderation

---

## 🧠 Shared System Pattern (CRITICAL DESIGN RULE)

All admin systems:

- Use Firestore as the source of truth
- Use a `status` field for moderation control
- Separate submission from public display
- Require admin approval before visibility

---

## 🔁 Reusability

This moderation system is:

- NOT feature-specific
- NOT region-specific

👉 It is a **reusable pattern** that can be applied to:

- future regions
- new content types
- additional student interaction features

---

## 🚀 Future Expansion Potential

The admin system can be extended to support:

- Timeline editing tools
- Bulk moderation actions
- Content quality indicators
- Teacher/admin dashboards
- Additional submission types (e.g. quizzes, resources)

---

## 🧠 Architectural Significance

This system transforms Fable Culture from:

- A static educational website

into:

- A **moderated, student-driven content platform**

---

👉 This is now a core part of the project architecture and should be maintained across all future development.

## 🚨 Production vs Local Behaviour (CRITICAL SYSTEM RULE)

### Overview

Fable Culture runs in two different environments:

- Local development (your machine)
- Production (Vercel)

These environments behave differently due to **Next.js caching**.

---

### Key Issue

By default, Next.js may **cache pages at build time** in production.

This means:

- Data is fetched once during deployment
- The page does NOT update when Firestore data changes

---

### Real Example (IMPORTANT)

Admin pages previously:

- Showed old data on live site
- Did NOT show new submissions
- Appeared “broken” despite working locally

---

### Root Cause

Pages were being **statically cached by Vercel**

---

### Solution (MANDATORY RULE FOR ADMIN)

ALL admin pages MUST include:

```ts
export const dynamic = "force-dynamic";
```

---

### Why this matters

This forces:

- Fresh data on every request
- No caching
- Live data always matches Firestore

---

### Where this MUST be used

| Page Type                    | Rule               |
| ---------------------------- | ------------------ |
| Admin pages (`/admin/...`)   | ✅ ALWAYS dynamic  |
| Moderation pages             | ✅ ALWAYS dynamic  |
| Student-driven content views | ⚠️ Usually dynamic |
| Static region pages          | ❌ DO NOT use      |

---

### Key Principle

👉 **If data can change without a deploy, DO NOT cache it**

---

### Developer Rule (IMPORTANT)

Before debugging live issues:

- Always consider caching
- Always compare local vs production behaviour

---

👉 This rule prevents:

- “Works locally but not live” bugs
- Stale admin data
- Moderation failures

---

## 🎯 Admin System Stability Rule (NEW)

To prevent production issues:

- Admin systems MUST always use dynamic rendering
- Admin UI must reflect real-time Firestore data
- No admin functionality should rely on cached pages

---

👉 This ensures:

- Safe moderation
- Reliable student submissions
- Accurate live data

---

## 🌍 Region Expansion Strategy (NEW)

### Core Principle

New regions are NOT built from scratch.

They are created using the **South Asia reference model**.

---

### Build Approach

Each new region should follow:

1. Reuse existing components
2. Reuse data structure
3. Reuse page layouts
4. Focus on content, not system building

---

### Development Phases (MANDATORY)

#### 🟢 Phase 1 — Structure First (FAST BUILD)

- Create region landing page
- Create dynamic country pages
- Add base facts
- Add initial timelines
- Use existing components only

👉 Goal: **Get region live quickly**

---

#### 🟡 Phase 2 — Content Enhancement

- Improve descriptions
- Add better images
- Add video content (YouTube embeds etc.)
- Improve educational value

---

#### 🔴 Phase 3 — Interactivity (ADVANCED)

- Audio/music features
- Interactive maps
- Student activities

⚠️ WARNING:

- This phase is time-heavy
- Must NOT block Phase 1 completion

---

### Key Rule

👉 **Do NOT introduce new systems during Phase 1**

---

### Time Expectation

Compared to South Asia:

- Region setup is significantly faster
- System work is already complete

---

👉 Focus shifts from **building** → **expanding**

## 🌟 Student Discoveries System (NEW FEATURE)

### Overview

The Student Discoveries system allows students to contribute useful external resources (websites) to support learning across regions.

It introduces a new type of content:

👉 student-led research and shared resources

---

### How it works (Current Implementation)

- Discoveries are stored in region-specific data files
- Rendered using a shared reusable component
- Displayed on region landing pages

---

### Data Structure

Each discovery item includes:

- title
- description
- topic (e.g. Geography, Culture)
- country
- href (external link or placeholder)

---

### Dual-purpose design

The system supports two types of entries:

#### 🟢 Real Discoveries

- Student finds a useful website
- Link is added to the page
- Other students can access it

#### 🟡 Guided Discovery Tasks

- Placeholder prompts (e.g. “Find a website about rivers”)
- Encourages independent research
- Supports classroom activities

---

### Component Architecture (IMPORTANT)

Shared component:

components/shared/StudentDiscoveries.tsx

Region-specific data:

data/southAsia/discoveries.ts
data/caribbean/discoveries.ts

---

### Key Design Rule

- Component MUST remain fully reusable
- NO region-specific content inside component
- ALL content must come from data files

- Follows the same architectural pattern as Timeline:
  - shared component
  - data-driven content
  - no region-specific logic inside component

---

### Purpose

- Encourage independent research
- Increase student engagement
- Allow students to contribute beyond facts and uploads
- Build a shared bank of learning resources

---

### Future Expansion (Planned)

The system may evolve into:

- Firestore-backed submissions
- Student-submitted links
- Admin moderation (approve/delete)
- Filtering by topic or country

---

### Educational Impact

This system supports:

- curiosity
- research skills
- ownership of learning
- collaborative knowledge building

---

## 🔗 Global Navigation — Logo Link (NEW UX RULE)

### Overview

A clickable logo has been added to pages to improve navigation and usability.

---

### Behaviour

- Logo appears at the top of pages
- Clicking the logo returns the user to the Homepage (Landing Page)

---

### Implementation (Current)

- Added to South Asia country pages
- Positioned above the hero section
- Styled for visibility and consistency

---

### Purpose

- Provides a clear navigation reset point
- Prevents users getting lost in deep page navigation
- Improves usability for:

  - students
  - staff
  - SEND learners

---

### Design Rule (IMPORTANT)

- Logo should be:

  - visible
  - consistent across pages
  - clickable

- Must always link to: /

---

### Future Improvement

The logo should be moved into a shared component:

components/shared/Header.tsx

This will allow:

- reuse across all regions
- consistent global navigation
- easier maintenance

---

### UX Principle

👉 Users should always have a simple way back to the start

## Caribbean Region System (Current Expansion)

The Caribbean region is now being developed using a more advanced, data-driven structure inspired by the South Asia rebuild.

### Current architecture direction

- Dynamic country routing via:

  - `/caribbean/[country]`

- Shared typed country data structure:

  - `src/data/caribbean/caribbeanCountries.ts`

- Topic/deep-dive pages separated from country routes:
  - `/caribbean/topics/carnival`
  - future:
    - `/caribbean/topics/windrush`
    - `/caribbean/topics/music`

This prevents conflicts between dynamic country pages and fixed educational topic pages.

### Caribbean design direction

The Caribbean pages are shifting toward:

- immersive cultural storytelling
- museum/exhibit-style educational layouts
- visually rich section design
- layered gradients and themed visuals
- stronger emotional and historical storytelling

The Carnival page established a new visual direction using:

- floating circular image cards
- rotated colourful character layouts
- dynamic gradients
- cultural storytelling sections
- UK/local Caribbean cultural connections

### Educational direction

The Caribbean content focuses on:

- identity
- resistance
- celebration
- oral traditions
- cultural preservation
- migration and diaspora connections

rather than purely tourism-style country summaries.

### Planned Caribbean systems

Planned reusable systems include:

- fact file layouts
- timeline integration
- discoveries integration
- themed country pages
- local cultural connections
- interactive student experiences

### Interactive concepts being explored

Potential future interactive features include:

- “Design Your Own Mas” Carnival activity
- clickable Carnival maps
- character exploration systems
- culture/storytelling interaction pages

## 🌍 Caribbean Region — Educational & Visual Standards (NEW)

### Core Direction

The Caribbean region now follows a stronger educational storytelling approach focused on:

- identity
- resistance
- celebration
- migration
- music
- colonial history
- cultural preservation

The goal is to avoid shallow tourism-style summaries.

---

## 🧠 Country Identity Rule (IMPORTANT)

Each country must have a clear and distinct identity.

Country pages should avoid:

- repeated wildlife
- repeated visuals
- generic “beaches and culture” summaries
- interchangeable fact file content

Instead, each country should highlight:

- unique history
- recognisable landmarks
- important cultural traditions
- famous people
- distinct environmental features
- educational talking points

---

## 🖼️ Image Philosophy (MAJOR UPDATE)

Images are no longer treated as simple decoration.

They are now considered:

👉 educational storytelling tools

### Image goals

Images should:

- feel cinematic and immersive
- support educational understanding
- visually communicate country identity
- work well across responsive layouts
- avoid low-quality tourist stock imagery

---

## 📁 Image Naming Convention (CRITICAL RULE)

Generic filenames are no longer allowed.

❌ BAD:

```txt
history.jpg
culture.jpg
food.jpg
```

✅ GOOD:

```txt
pitons-landscape.jpg
spice-market.jpg
vincy-mas-costumes.jpg
green-fig-saltfish.jpg
```

### Key rule

Filenames should match:

👉 what would realistically be searched into Google

---

## 🧱 Fact File System (UPDATED ARCHITECTURE)

Fact File cards are now flexible.

The system is no longer restricted to:

- capital
- food
- wildlife
- culture

Countries may now include:

- history
- environment
- identity
- music
- independence
- industry
- geography

### Purpose

Allows stronger country distinctiveness and avoids repetitive layouts.

---

## 🎨 Visual Distinctiveness Rule

Each country page should feel visually unique.

Examples:

- Grenada → spice markets / nutmeg / colour
- Trinidad → Carnival / steelpan / energy
- Saint Lucia → volcanic elegance / rainforest
- Saint Vincent → sailing / volcanoes / adventure

---

## 🧭 Country Build Workflow (NEW STANDARD)

Each country should now be completed in this order:

1. Dataset
2. Hero image
3. Fact file images
4. Places images
5. Influential figures images

👉 Complete the FULL country before moving to the next one.

---

## 🖼️ Image Selection Standards

Preferred image traits:

- wide landscape composition
- cinematic framing
- educational focus
- clear subjects
- strong colour balance
- recognisable landmarks/features

Avoid:

- blurry images
- screenshots
- portrait crops for landscape cards
- oversaturated AI-looking edits
- low-resolution photos

---

## 🧠 Educational Content Rule

Descriptions should now include:

- historical context
- cultural significance
- why the subject matters
- stronger educational detail

Avoid:

- shallow one-line descriptions
- filler content
- repeated phrasing across countries

---

## 🌟 Caribbean Expansion Direction

The Caribbean region now acts as the most visually ambitious region on the platform.

Focus areas include:

- exhibit-style storytelling
- cultural immersion
- layered educational sections
- emotional and historical connection
- stronger visual identity between countries

## 🌍 Student Discoveries System (NEW)

Fable Culture now includes a moderated student resource contribution system designed to allow students to help expand educational content across regions.

---

### Purpose

The system is designed to:

- encourage independent research
- allow students to contribute educational resources
- build collaborative learning
- expand region content organically over time
- keep all resources teacher-reviewed before publication

The feature is intended to feel like:

- a curated educational discovery platform
- not a generic comments or forum system

---

## 🧠 Resource Philosophy

Student Discoveries should only contain:

- real educational resources
- accessible websites
- museum pages
- articles
- videos
- cultural archives
- music/history resources
- safe learning content

The section should NOT contain:

- placeholder cards
- fake tasks
- empty “idea” boxes
- non-clickable content
- generic prompts pretending to be resources

All visible discovery cards should link to real external resources.

---

## 🔥 Moderation Pipeline

Resource flow:

Student Submission
↓
Firestore `resourceSubmissions`
↓
Admin moderation
↓
Approved resources become publicly visible

Only approved resources appear publicly.

---

## 📁 Firestore Collection

Collection:

```txt
resourceSubmissions
```

# Create Your Look System

## Purpose

Create Your Look is a reusable interactive game system for Fable Culture.

The aim is for students to explore cultural clothing, costumes, masks, accessories, traditions, and celebrations by creating their own designs using drag-and-drop elements.

Rather than building a separate game for each country or region, the system should be powered by datasets and images so the same game engine can be reused across the website.

Examples:

- Caribbean Carnival Mask Creator
- Australian Festival Outfit Creator
- African Traditional Dress Creator
- South Asian Celebration Creator

The game should be educational while remaining fun and creative.

## Current Structure

create-your-look/

- CreateYourLook.tsx
- PreviewCanvas.tsx
- OptionGroup.tsx
- MultiOptionGroup.tsx
- types.ts

## Features Working

- Base selection
- Multiple accessory selection
- Drag and drop positioning
- Resize accessories
- Rotate accessories
- Layer ordering (Forward / Back)
- Randomise design
- Reset design

## Features Removed

- Colour Energy system

This was removed because it added complexity without meaningfully improving the experience.

## Export Status

Save My Look was attempted using html2canvas.

The feature currently experiences colour parsing issues caused by Tailwind CSS gradients using lab/oklab colour functions.

Export functionality is currently paused until a more reliable solution is implemented.

## Long-Term Vision

The final system should support:

- Data-driven content
- Country-specific assets
- Reusable architecture
- Student creativity
- Cultural learning

Future features include:

- Background selection
- Uploading a photo of the user
- Placing masks/costumes over uploaded photos
- Saving creations
- Submitting creations to Firebase
- Admin approval workflow
- Public gallery of approved designs

The system should become a reusable Fable Culture game engine rather than a one-off Caribbean feature.

# Fable Culture — Master Architecture Update

**26 November 2026**

This update supersedes earlier statements where architectural decisions, implementation status or security requirements have changed.

---

## 1. Platform evolution

Fable Culture is evolving from a regional educational website into an interactive, collaborative learning platform.

The platform now supports:

- Cultural exploration.
- Interactive geography.
- Historical investigations.
- Museum-style educational experiences.
- Independent pupil research.
- Moderated pupil contributions.
- Collaborative knowledge building.
- Creative educational games.
- Recognition of pupil achievements.

The long-term goal is for pupils to actively contribute to educational resources that future pupils can use.

## 2. Reusable engines and regional datasets

### Critical architectural rule

Separate the functionality of an educational experience from its regional content.

**Shared engine:**

- Components.
- Interaction logic.
- Navigation.
- Submission handling.
- Validation.
- Moderation.
- Publication.
- Feedback.
- Reusable TypeScript types.

**Regional dataset:**

- Historical information.
- Cultural information.
- Geographical locations.
- Images.
- Flag information.
- Questions.
- Annotation coordinates.
- Colour themes.
- Educational explanations.

Build the functionality once and reuse it across regions.

Do not create separate versions of an entire system simply because the educational content changes.

Before building a new feature, investigate whether an existing engine can support it.

## 3. Oceania development

Oceania represents a more advanced stage of the Fable Culture platform.

Development includes:

- Regional homepage.
- Interactive geographical map.
- Country pages.
- Distinct country colour themes.
- Map comparison activities.
- History Expedition.
- Flag Museum.

Oceania should establish reusable patterns for future interactive educational experiences.

### Geographical consistency

Geographical scope must be considered across:

- Interactive maps.
- Country pages.
- History activities.
- Flag museums.
- Regional navigation.
- Educational datasets.

Do not introduce or remove countries and territories from individual activities without considering the wider regional experience.

Where geographical coverage differs, provide a clear educational reason.

Distinguish independent countries, territories and self-governing states accurately.

## 4. History Expedition engine

The History Expedition introduces interactive historical storytelling.

Rather than simply reading a timeline, pupils explore historical events through journeys, visual scenes and investigations.

### Components developed

- HistoryExpedition.tsx
- HistoryVoyageMap.tsx
- HistoryEncounterScene.tsx
- HistoryPerspectiveChallenge.tsx

### Regional data

- `src/data/history/oceania.ts`
- `src/data/history/oceaniaEncounter.ts`

### Educational capabilities

- Interactive historical journeys.
- Geographical expedition stops.
- Historical encounter scenes.
- Clickable visual clues.
- Guided investigation questions.
- Historical perspective challenges.
- Explanatory feedback.

### Long-term direction

The History Expedition should become a reusable educational engine.

Other regions should be able to provide their own historical journeys, images, encounters and questions without rebuilding the underlying functionality.

Historical content should encourage pupils to consider different perspectives rather than presenting history exclusively from the viewpoint of explorers or colonial powers.

## 5. Flag Museum engine

The Flag Museum is a reusable interactive educational museum.

Its purpose is to teach pupils about national and territorial flags, their symbolism, historical origins and cultural significance.

### Core experience

- Museum entrance.
- Geographical exhibition rooms.
- Framed flag displays.
- Individual flag exhibits.
- Interactive symbol annotations.
- Flag adoption dates.
- Research investigations.
- Pupil curator contributions.

### Exhibit types

1. Completed exhibits.
2. Partially completed exhibits.
3. Unfinished exhibits.

Teachers can use unfinished exhibits to encourage independent research.

### Oceania implementation

The museum contains 22 flags across four exhibition rooms:

- Australia and New Zealand.
- Melanesia.
- Polynesia.
- Micronesia.

Fiji is the completed demonstration exhibit.

Tonga is the unfinished demonstration exhibit.

Further annotations should be developed following staff feedback about which research opportunities should be left for pupils.

### Shared component architecture

`src/components/shared/flag-museum/`

- FlagMuseum.tsx
- FlagGallery.tsx
- FlagExhibit.tsx
- CuratorContribution.tsx
- flagExhibitTypes.ts

### Regional data architecture

`src/data/oceania/flagMuseum/`

- regions.ts
- flags.ts
- exhibits.ts
- flagDates.ts

### Architecture improvement outstanding

The shared exhibit currently references Oceania-specific adoption dates directly.

This should eventually be replaced by passing dates through regional data or component properties.

Shared components should remain region-neutral.

## 6. Museum Curator contribution system

Pupils become museum curators by researching unfinished flag annotations.

The workflow is:

1. Select an unfinished annotation.
2. Research its historical or cultural meaning.
3. Write an explanation in their own words.
4. Record research sources.
5. Enter initials.
6. Submit research.
7. Teacher reviews and edits the contribution.
8. Teacher approves publication.
9. Approved research becomes part of the museum.

### Essential publication requirements

Published research must support:

- Approved explanation.
- Authorised pupil initials.
- Reviewed research sources.

These are core educational requirements, not optional interface decorations.

Sources must be retained throughout submission, moderation and publication.

Initials should only be publicly displayed when appropriately authorised.

### Educational purpose

- Independent research.
- Paraphrasing.
- Source evaluation.
- Cultural understanding.
- Ownership of learning.
- Recognition of pupil achievement.
- Collaborative educational resource building.

## 7. Private and public database separation

### New architectural standard

Private pupil submissions and public educational content should be stored separately.

The public website should not need access to private pupil records.

### Private collection

`flagContributions`

Contains:

- Original research.
- Pupil initials.
- Research sources.
- Moderation status.
- Submission timestamps.
- Review information.

Access must be restricted to authorised staff, except for validated creation of pending submissions.

### Public collection

`flagExplanations`

Contains:

- Region identifier.
- Flag identifier.
- Annotation identifier.
- Approved explanation.
- Reviewed sources.
- Authorised published initials.
- Publication timestamps.

Only information specifically approved for public display should enter this collection.

### Deterministic document identifiers

Published explanations use:

`regionId__flagId__annotationId`

Example:

`oceania__tonga__red-background`

This ensures a consistent publication location for each annotation.

### Transactions

Firestore transactions are used during approval to coordinate changes to private contributions and public explanations.

A transaction allows related database operations to succeed together rather than leaving the system partially updated.

This pattern should be considered for other moderation systems.

## 8. Firebase repository architecture

Database operations should increasingly be separated from visual components.

Current Flag Museum repositories:

- `src/lib/flag-museum/contributionRepository.ts`
- `src/lib/flag-museum/moderationRepository.ts`
- `src/lib/flag-museum/publicationRepository.ts`

### Responsibilities

Contribution repository:

- Validate and submit pupil research.

Moderation repository:

- Review, approve and reject submissions.
- Coordinate publication transactions.

Publication repository:

- Retrieve published educational content.
- Subscribe to live database changes.

### Purpose

- Keep components manageable.
- Reduce duplicated database logic.
- Improve testability.
- Make security responsibilities clearer.
- Support future regional expansion.

Avoid unnecessary abstraction, but separate responsibilities when files become difficult to maintain.

## 9. Admin system evolution

The existing central admin dashboard remains the main staff management interface.

The Flag Museum has introduced a dedicated moderation page:

`/admin/flag-contributions`

### New capabilities

- Teacher authentication.
- Pending research review.
- Explanation editing.
- Research source editing.
- Approval and publication.
- Rejection.
- Published research management.
- Published initials management.
- Removal of published research.

Removing a publication should reopen the corresponding research investigation.

### Outstanding architecture improvements

- Synchronise private moderation records with public publication changes.
- Preserve original pupil research separately from teacher-edited versions.
- Establish reliable publication-to-contribution relationships.
- Introduce appropriate review history.
- Add approved and rejected contribution management.
- Add a live pending contribution count to the central dashboard.
- Establish appropriate data retention and deletion procedures.

The latest published research editing and deletion interface has been supplied but still requires complete browser testing.

## 10. Firebase Authentication

Firebase Authentication is now part of the technology stack.

### Purpose

- Establish authenticated staff identities.
- Restrict database operations.
- Prevent unauthorised moderation.
- Protect private pupil submissions.

The Flag Museum currently uses Firebase email and password authentication.

Firestore permissions are restricted using an authorised teacher UID.

### Long-term direction

Develop a unified authentication and authorisation system for the entire platform.

Avoid maintaining separate passwords and authentication systems for individual admin features.

Future permissions should follow the principle of least privilege: users receive only the access necessary for their responsibilities.

## 11. Security architecture — critical update

This section supersedes previous statements suggesting that all existing moderation systems are secure.

### Discovered legacy weaknesses

Inspection of existing systems revealed:

- Passwords exposed through NEXT_PUBLIC environment variables.
- Page protection relying on client-managed password cookies.
- Excessively permissive Firestore rules in older collections.
- Excessively permissive Firebase Storage access and deletion rules.

These are significant security weaknesses.

No exploitation has been established, but the risks require attention.

### Important distinction

Protecting an admin webpage does not automatically protect its underlying database.

Database permissions must be enforced independently of the interface.

### Required security principles

- Deny access by default.
- Authenticate staff.
- Authorise privileged operations.
- Validate submitted data.
- Minimise stored pupil information.
- Separate private and public content.
- Never expose secrets through client-side environment variables.
- Never rely on hidden buttons as security controls.
- Avoid logging pupil information.
- Consider shared school computer session security.
- Establish appropriate retention and deletion policies.

### Migration strategy

Existing systems must be migrated carefully to avoid breaking working classroom features.

However, preserving functionality must not justify leaving sensitive pupil information exposed.

Where necessary, prioritise temporary containment and involve the school's appropriate data protection lead.

The new Flag Museum permissions do not automatically secure legacy collections.

### Security testing

Test each protected feature as:

- An unauthenticated visitor.
- An authenticated but unauthorised user.
- An authorised staff member.

Confirm actual database permissions, not merely interface behaviour.

Use fictional test data until protections have been verified.

## 12. Pupil information and recognition

Fable Culture should minimise the collection and publication of personal information.

### Principles

- Avoid publishing full pupil names.
- Use initials only where appropriate and authorised.
- Recognise that initials can still constitute personal information.
- Review explanations and sources for identifying information.
- Keep original submissions private.
- Publish only reviewed educational content.
- Follow school safeguarding and data protection policies.

Older systems that collect pupil names should be reviewed against these principles.

## 13. Production rendering and live data

The earlier requirement for dynamic admin rendering remains relevant, but implementation should depend on the page architecture.

Server-rendered admin pages must not accidentally serve stale database information.

Client-side Firestore subscriptions can provide live updates without requiring the entire page to be dynamically rendered on every request.

Use the appropriate rendering strategy for each feature.

Do not apply force-dynamic indiscriminately without understanding how the page retrieves its data.

Always test both local and production behaviour.

## 14. Educational content consistency

### Country identity

Each country must have its own distinct educational identity.

Avoid duplicating featured:

- Animals.
- Places.
- Cultural traditions.
- Food items.
- Influential figures.
- Environmental features.

This applies across countries within a regional dataset.

### Historical accuracy

Distinguish between:

- Independence.
- Colonisation.
- Self-government.
- Territorial status.
- Flag adoption.
- First use.
- Official recognition.
- Changes to flag designs.

Historical claims and dates must be verified before classroom publication.

### Accessibility

Fable Culture is designed for an alternative education setting and should support pupils with different learning needs.

Prioritise:

- Clear instructions.
- Readable text.
- Consistent navigation.
- Visual learning.
- Immediate feedback.
- Manageable research tasks.
- Responsive layouts.
- Accessible interaction controls.

## 15. Development and debugging standards

### Inspect before editing

Always establish the current state of the relevant files.

Do not assume previously supplied code was successfully installed.

### Diagnose before changing

When a feature fails, investigate:

1. User interface.
2. Application logic.
3. Database operations.
4. Stored data.
5. Permissions.
6. Production rendering and caching.

Identify the actual cause before repeatedly modifying components.

### Lesson from the Flag Museum

The missing initials and sources were caused by incomplete public Firestore documents.

Repeated interface changes did not solve the problem.

Inspecting the actual returned database records established the cause.

This evidence-led debugging approach should be used throughout the platform.

### Verification

A successful TypeScript check does not prove that a feature works.

Verification should include:

- TypeScript compilation.
- Relevant browser interactions.
- Database inspection where appropriate.
- Permission testing.
- Refresh and persistence checks.
- Production build.
- Production behaviour where appropriate.

Clearly distinguish between implemented, tested and fully verified features.

## 16. Development collaboration preferences

- Use UK English.
- Provide exact project-relative file paths.
- Use targeted replacement blocks for small changes.
- Provide complete replacement files for substantial changes.
- Group related changes into meaningful development batches.
- Preserve existing working functionality.
- Avoid unrelated feature development while resolving bugs.
- Explain technical concepts in everyday language.
- Keep files modular and maintainable.
- Do not invent test results, file links or citations.
- Clearly disclose assumptions, limitations and architectural shortcuts.

## 17. Python development and automation

Python is increasingly useful as a supporting development tool.

It does not replace the existing TypeScript and React application stack.

Current uses include:

- Targeted file modifications.
- Repetitive code updates.
- Data processing.
- File inspection.
- Image organisation.
- Development automation.

Python scripts that modify existing files should verify their expected targets before writing changes.

Where possible, scripts should fail clearly rather than silently making incomplete changes.

Continue introducing Python concepts gradually during development.

## 18. Git safety and release workflow

Retain the established merge direction:

feature → region → dev → main

Before starting work:

- Inspect the current branch.
- Inspect the working tree.
- Check relevant branch differences.
- Understand uncommitted changes.

Main and dev may legitimately differ while development is ongoing. Do not force them to match or overwrite unfinished work.

Before committing:

- Review changed files.
- Exclude temporary backups.
- Exclude debugging code.
- Exclude secrets.
- Run appropriate tests.
- Stage relevant files explicitly.

Avoid indiscriminate use of git add .

Do not merge into production without approval.

## 19. Documentation and project organisation

Maintain three complementary documentation layers.

### Master Project Context

Permanent architectural principles, educational vision, technology choices and development standards.

### Feature documentation

Detailed descriptions of individual systems, their components, data structures and responsibilities.

### Development handovers

Current branch, recent changes, verified functionality, outstanding bugs, testing requirements and immediate next steps.

Development handovers should be dated.

Older implementation statements should be treated as historical where superseded by newer updates.

## 20. Chat management

Use separate conversations within the Fable Culture Project for substantial development areas.

Suggested areas:

- Architecture.
- Regional content.
- History Expedition.
- Flag Museum.
- Firebase security and administration.
- Educational games.
- Deployment and Git.

Every five assistant responses, provide a brief conversation-length check.

Prepare comprehensive handovers before conversations become excessively long.

Do not rely exclusively on chat history for permanent technical documentation.

End development responses with:

🐍 DON'T FORGET ABOUT PYTHON BABBBBY!

## 21. Current development position

As of 26 November 2026:

### Confirmed

- Flag Museum entrance and gallery navigation.
- Interactive flag annotations.
- Pupil research submission.
- Teacher authentication.
- Teacher approval and publication.
- Public display of explanations, authorised initials and sources on a repaired test exhibit.

### Requires verification or completion

- Published research editing and deletion.
- Fresh end-to-end publication of all required fields.
- Removal of fictional test data.
- Removal of diagnostic logging.
- Final Flag Museum security testing.
- Legacy security remediation.
- Historical date verification.
- Dashboard pending contribution count.
- Git milestone and deployment preparation.

The detailed dated Flag Museum handover should be used for the immediate development tasks.

This master document establishes the long-term direction of the platform.

## Development Milestone — 30 November 2026

### Oceania Flag Museum — Functional Milestone

The initial Flag Museum prototype has reached a functional development milestone.

#### Git status

- Branch: `feature/oceania-homepage`
- Latest commit: `5e35a98a`
- Working tree clean following the commit.
- TypeScript validation passed.
- Production build passed.
- All 53 static pages generated successfully.

#### Relevant commits

- `77cbc1fe` — Complete History Expedition and certificate.
- `e11f0830` — Build interactive Oceania Flag Museum prototype.
- `4eaa36e5` — Expand Oceania interactive maps and Flag Museum with research moderation.
- `5e35a98a` — Improve Oceania Flag Museum image resolution.

#### Confirmed functionality

- Four exhibition rooms containing 22 flags.
- Reusable Flag Museum components with Oceania-specific data.
- Completed Fiji demonstration exhibit.
- Unfinished Tonga pupil research exhibit.
- Interactive annotations and connecting arrows.
- Pupil research submissions with explanations, initials and sources.
- Firebase teacher authentication.
- Teacher moderation and publication.
- Public display of approved explanations, authorised initials and research sources.
- Published Research Manager with editing and deletion controls.
- Changes persist after refreshing and navigating away.
- Deleting published research reopens the corresponding pupil investigation.
- Other published annotations remain unaffected.
- Fresh pupil submissions can be published without manual database repairs.

#### Flag image quality

File: `src/data/oceania/flagMuseum/flags.ts`

Flag images were upgraded from FlagCDN 320px PNG files to 1280px PNG files.

SVG images were attempted but some flags failed to display. High-resolution PNG files were selected as the current solution.

Local flag storage remains a future improvement.

#### Security and validation improvements

- Private pupil contributions separated from public approved explanations.
- Teacher-only moderation and publication permissions.
- Public submission field validation.
- Deterministic publication document IDs.
- Duplicate publication prevention.
- Firestore transactions for approval.
- Temporary publication debugging log removed.
- Targeted improvements supplied for explicit teacher authorisation of initials, initials validation and required reviewed sources.

Core functionality was browser-tested. Several Firestore security simulations passed, but comprehensive security testing remains outstanding.

#### Critical outstanding security work

Ten legacy Firestore collections currently permit unrestricted public reads, updates and deletions.

The existing page-password system does not provide database-level authorisation.

The next security development phase must prioritise:

- Reviewing and containing existing data exposure.
- Involving the school's data protection lead where appropriate.
- Secure teacher authentication across the website.
- Database-enforced authorisation.
- Reviewing Firebase Storage permissions.
- Migrating legacy submission systems without breaking existing functionality.
- Completing Flag Museum security tests.
- Improving session handling and logout.

No evidence of exploitation has been established.

#### Remaining Flag Museum work

- Confirm removal of fictional test publications and contributions.
- Verify the final validation changes through browser testing.
- Complete outstanding security simulations.
- Verify historical flag adoption dates.
- Review flag accuracy and geographical classifications.
- Improve publication-to-contribution linkage.
- Preserve original pupil research separately from reviewed explanations.
- Improve moderation history.
- Add a live pending contribution counter.
- Rename the Published Research Manager component appropriately.
- Consider locally hosted flag assets.
- Discuss unfinished exhibits with colleagues.
- Develop printable research worksheets.

#### Technical debt

The production build currently reports non-blocking warnings concerning:

- Outdated baseline-browser-mapping data.
- Deprecated `images.domains` configuration.
- Deprecated middleware file convention.

These should be addressed in a separate maintenance batch.

#### Development decision

The Flag Museum is functionally demonstrated and committed. This milestone does not constitute comprehensive security approval or readiness for unrestricted real pupil submissions.

Do not merge into production without explicit approval and appropriate security review.

## Development Update — 7 December 2026 — Oceania Art

**Last updated:** 2026-12-07
**Branch:** feature/oceania-homepage
**Feature milestone:** 7235024e
**Status:** Art integration committed and pushed.

### Completed

- Oceania Culture Gallery integrated using reusable components.
- Eight permanent cultural inspiration exhibits.
- Educational sources displayed through the shared gallery lightbox.
- Oceania registered within the existing Art Room admin.
- Permanent Art Room available for future teacher-led activities.
- Existing student artwork submission and moderation workflow retained.
- Regional inspiration data separated from shared functionality.
- TypeScript and production build passed.
- All 56 static pages generated successfully.

### Permanent SMSC teaching pathway

1. Week 1 — Research
2. Week 2 — Flags
3. Week 3 — Geography
4. Week 4 — Art and Clay Club
5. Week 5 — History
6. Week 6 — Cooking and R.E.

This pathway is the source of truth for regional curriculum development.

### Reusable Art architecture

Shared functionality:

- src/components/shared/culture-gallery/
- src/app/lib/cultureGalleryArtRoom.ts
- src/app/admin/culture-gallery/art-room/page.tsx

Oceania-specific configuration:

- src/data/oceania/cultureGallery/cultureGallery.ts
- src/app/oceania/culture-gallery/page.tsx

Future regions should reuse the shared components and supply
their own regional content, images, educational sources,
countries, theme and presentation configuration.

Teacher activities should be managed through the existing
Art Room admin rather than hardcoded into regional pages.

### Development rules for future regions

- Inspect existing reusable components before creating new ones.
- Separate shared functionality from regional content.
- Preserve existing regional functionality.
- Use guarded Python scripts for targeted code changes.
- Distinguish verified functionality from planned functionality.
- Check conversation length every five assistant responses.
- Review progress and decisions every ten responses.
- Assess whether a handover is needed every twenty responses,
  or sooner during lengthy development sessions.
- Update documentation, test, commit and push at milestones.

### Next development priorities

1. R.E. — inspect and reuse South America religion components.
2. Cooking — inspect and reuse the Culture Kitchen system.
3. Redesign the Oceania homepage after completing the components.
4. Complete printable classroom resources.
5. Perform final accessibility, mobile and regression testing.

### Outstanding verification and security

- End-to-end teacher activity publishing.
- External educational links and Smoothwall accessibility.
- Regression testing of existing regional galleries.
- Firebase Firestore and Storage security remediation.
- Review Art Room queries that retrieve all projects before
  filtering by region and publication status.

Production deployment remains subject to security review
and explicit approval.

The uncommitted Oceania homepage changes are intentionally
excluded from the Art milestone.

### Handover

Art development is complete for the current milestone.
The next conversation should focus on Oceania R.E.,
starting with inspection of the existing reusable components.

## Mandatory Development Rules — Reuse, Consistency and Accountability

**Established architecture must be the starting point for all new development.**

Before implementing any new feature:

- Inspect the existing repository for equivalent functionality.
- Identify existing components, utilities, types, services and administrative tools that can be reused.
- Follow established naming conventions, folder structures, data flows and user experiences.
- Extend existing functionality rather than recreating it.
- Keep reusable functionality separate from region-specific content.

### Architectural changes

Do not introduce new authentication systems, dependencies, infrastructure, database patterns or development workflows without first:

1. Explaining why the existing approach is insufficient.
2. Identifying the benefits, risks and additional work.
3. Obtaining Jimmy's approval.

Genuine security concerns must be raised, but must not silently turn a feature into a wider architectural redevelopment.

### File management

Before creating a new file, establish whether an existing file can fulfil the same purpose.

Regularly check for:

- Duplicate components and functionality.
- Redundant or unused files.
- Superseded implementations.
- Unnecessary dependencies.
- Inconsistent regional implementations.
- Temporary testing code and configuration.
- Unnecessary complexity.

Never delete files without checking their references and obtaining approval.

### Regular development reviews

Every five development steps, review the work completed against the existing architecture.

At the end of every feature, audit all files created and modified during that feature.

Before every development handover, confirm:

- What was created and why.
- What existing functionality was reused.
- Whether any functionality was duplicated.
- Whether temporary files or dependencies remain.
- What has actually been tested.
- Whether any architectural decisions remain unresolved.

### Handover requirements

These instructions must be explicitly carried into every new development chat.

The next developer must read the master project context and inspect relevant existing implementations before writing new code.

The objective is to develop one coherent, maintainable Fable Culture platform — not a collection of independently built regional websites.


## 2026-12-10 — Oceania R.E. milestone and architectural review

### Completed and locally tested

- Oceania R.E. chapter and regional belief content.
- Interactive religious resource boxes.
- Shared religious artefact submission and gallery system.
- Photograph uploads and pupil research submissions.
- Research sources and further questions.
- Admin moderation, approval, rejection and published editing.
- Pending submission editing without publication.
- Existing dashboard pending-count integration.
- Direct switching between resource boxes.
- Single-password admin access restored locally.
- TypeScript and Git whitespace checks passed.

### Authentication and security — outstanding

- Server-side admin password validation and Firebase custom tokens added.
- Firebase Admin credentials stored outside the repository.
- Existing admin middleware restored following a session compatibility issue.
- Temporary raw-password cookie compatibility remains.
- Production credentials, secure session handling, login attempt
  protection and regression testing remain outstanding.
- Do not deploy these authentication changes to production yet.
- Existing legacy Firebase permissions require a separate security review.
- Emulator configuration and troubleshooting changes require cleanup review.

### Mandatory development rules

- Inspect existing implementations before creating new functionality.
- Reuse existing components, services, utilities, types and admin systems.
- Do not introduce alternative authentication systems or additional
  passwords without explicit approval.
- Architectural changes must be discussed and agreed before implementation.
- Keep reusable functionality separate from regional content.
- Review duplication, unnecessary files and architectural consistency
  every five development steps.
- Conduct a review at the end of each feature and before chat handovers.
- Undertake a full repository audit for duplicated, redundant, unused
  and superseded functionality.
- Do not remove existing functionality without checking its references
  and obtaining approval.
- Distinguish verified functionality from assumptions and planned work.

### Next development priorities

1. Dangerous Oceania interactive experience.
2. Cooking chapter.
3. Supplementary cultural deep dives.
4. Oceania homepage redesign.
5. Printable resources and final regression testing.
6. Repository and security audit before production release.

### Six-week SMSC pathway — source of truth

- Week 1: Research
- Week 2: Flags
- Week 3: Geography
- Week 4: Art and Clay Club
- Week 5: History
- Week 6: Cooking and R.E.

Dangerous Oceania is a supplementary interactive learning experience,
not a replacement for any of the six teaching weeks.

## 2026-12-16 — Oceania Deep Dives and Culture Kitchen milestone

### Development completed

**Dangerous Oceania**
- Interactive wildlife photography expedition.
- Six habitats and 36 wildlife species.
- Day and night encounters.
- Detailed species profiles and geographical distribution.
- Photograph album organised by habitat.
- Animated great white shark and encounter audio.
- Wildlife components designed for reuse in future regions.
- Wildlife milestone committed as 4dbcf776.

**Journey Through Country**
- Interactive exploration of Aboriginal Australian cultures.
- Reuses the existing Amazon journey architecture.
- Cultural photographs, environmental audio and interactive challenges.
- Traditional and contemporary connections to Country.
- Cultural celebration kept distinct from the history of mistreatment.

**First Peoples**
- Separate nine-chapter historical exhibition.
- Includes early migration to Australia, colonisation,
  mistreatment, resistance and continuing cultural identity.
- Accessible, bite-sized educational content.

**Oceania Culture Kitchen**
- Reuses existing Culture Kitchen components, submissions,
  approved recipe gallery and administration.
- Oceania-specific recipes, ingredients and visual styling.
- Australian chicken parma included.
- Traditional cooking methods: Maori hangi, Samoan umu
  and Fijian lovo.
- Original photographs, image attribution and educational links.
- No additional authentication or database systems introduced.

### Remaining development

1. Redesign and complete the Oceania homepage.
2. Complete printable SMSC classroom resources.
3. Review mobile layouts and accessibility.
4. Complete browser and submission regression testing.
5. Verify wildlife imagery, audio licensing, certificates
   and cultural content sources.
6. Complete repository and security audits before production.

### Verification status

Development prototypes have received local feedback.
Full regression testing remains outstanding.
Production deployment remains subject to security review
and explicit approval.

The existing six-week SMSC pathway and mandatory development
rules remain unchanged.

## 2026-12-16 — Oceania homepage journey and Geography Explorer

**Last updated:** 2026-12-16

### Milestone

Further local development of the Oceania homepage on the
`feature/oceania-homepage` branch. The purpose is to make the region
easier to navigate for Fable House pupils without adding unnecessary
pages or duplicating existing activities.

### Six-week SMSC pathway (unchanged, mandatory)

1. Research — choose a country and build a fact file.
2. Flags — Flag Museum and existing flag challenges together.
3. Geography — interactive country map, Geography Explorer and wildlife.
4. Art / Clay Club — Culture Gallery and Art Room.
5. History — History Expedition, timeline where available and First Peoples.
6. Cooking and R.E. — Culture Kitchen and R.E. resources.

The homepage is ordered as hero, learning journey, interactive map and
14-country directory, Deep Dives, and footer. All six weeks remain
accessible; the journey is not a locked progression. The previous
duplicate Culture Gallery and Culture Kitchen panel at the bottom was
removed. Any genuinely distinct community destination is retained in
the footer.

### Homepage design and implementation

- `src/app/oceania/page.tsx`: compact landing page with ordered lesson
  cards, existing navigation and clickable country links beneath the map.
- `src/app/oceania/oceania-homepage.css`: scoped earth, ochre, sand and
  ocean palette; original decorative dotted and geometric accents.
  Do not copy sacred/restricted Aboriginal artwork, storytelling motifs,
  Māori moko or other culturally specific tattoo designs.
- `src/app/oceania/learning-trail.css`: responsive staggered layout,
  spacing and curved dotted connections. The client-side trail measures
  its decorative markers, so the curve adapts to changes in card height
  and responsive layout. No new dependencies or shared engine changes.
- The homepage map is intended to remain centred and compact, with
  direct country links beneath. Keep the interactive map functionality.
- Deep Dive cards remain separate with compact 4:3 photo frames:
  Dangerous Oceania, Journey Through Country and First Peoples.
  Preserve the distinction between living Aboriginal cultures and the
  separate historical exhibition on colonisation, mistreatment,
  resistance and continuity.
- A Māori cultural deep dive is planned, not implemented.

### Geography Explorer

- `src/app/oceania/map-comparison/page.tsx` retains the existing route
  but is now the guided Geography Explorer rather than a raw map test.
- `src/data/oceania/geography/mapExplorer.ts` contains the topic data:
  locating Oceania, countries and islands, extreme landscapes, Ring of
  Fire and coral reefs. Maps, zoom, questions, hints and case studies are
  used to support the Week 3 geography lesson.
- "Print a map of Oceania" links to the original Twinkl labelled and
  blank worksheet resource. The locally downloaded commercial PDF
  must not be copied into the public website or repository without
  appropriate permission.

### Remaining work and verification

- Build the Māori cultural experience using reliable, preferably
  Māori-led sources and public, appropriate cultural material.
- Complete mobile, keyboard-accessibility and full browser regression
  testing, including both flag games, country links, map zoom, the
  curved trail, and navigation to all existing activities.
- Complete photo/source/permission and audio licensing checks,
  wildlife encounters and certificate testing, and submission/admin
  regression checks (including R.E. and Culture Kitchen).
- Review the final diff and run TypeScript and Git whitespace checks
  before committing or pushing. The context entry records intended
  implementation and remaining checks, not a production approval or
  a claim that full regression testing has passed.
- Continue to reuse existing shared components and avoid unrequested
  auth, Firebase, dependencies or changes to other regions.

The current milestone is development only; production deployment remains
subject to security review and explicit approval.

### 2026-12-16 — First Nations cultural continuity

Both Journey Through Country and First Peoples explicitly highlight the
world's oldest continuing cultures and the archaeological evidence of
Aboriginal occupation of northern Australia dating to around 65,000
years ago. The wording recognises many distinct First Nations cultures,
ongoing cultural change and knowledge, rather than presenting a single
unchanging civilisation. Living cultures and the historical exhibition
on colonisation remain separate.

Sources: Australian Institute of Aboriginal and Torres Strait Islander
Studies (AIATSIS), First Peoples of Australia:
https://aiatsis.gov.au/explore/first-peoples-australia

National Museum of Australia, Evidence of first peoples:
https://digital-classroom.nma.gov.au/defining-moments/evidence-first-peoples

Local browser and full regression verification remain outstanding.

### 2026-12-17 — Journey Through Aotearoa initial deep dive

Initial Māori culture journey at `/oceania/deep-dives/journey-through-aotearoa`.
Uses the existing JourneyPage/stop engine, a region-specific data file
`src/data/oceania/deepDives/journeyThroughAotearoa.ts`, and existing local
Oceania photographs. Added the fourth deep-dive card beside Journey
Through Country. No shared engine, database, auth or other region changes.

Ten short stops: Polynesian voyaging and settlement, marae and community,
te reo Māori greetings, harakeke weaving, pounamu, tā moko, kapa haka,
Matariki, Te Tiriti o Waitangi, and a reflective activity. Stop-specific
source links include Ngāi Tahu, Te Papa, Te Ara, Matariki and Waitangi Treaty
Grounds. Distinguish diverse iwi/hapū perspectives and living cultures;
do not simulate restricted practices or copy moko.

This is the compact initial testing version, deliberately expandable.
Future additions may include authentic, appropriately licensed audio,
a verified playable Mū Tōrere activity and additional Māori-led sources.
No new media were downloaded; identification and permission checks on
the existing images remain part of the release review. Full browser
and submission regression tests, access control and security review
remain outstanding. A controlled testing preview is the next milestone;
this entry does not authorise a production deployment.

The existing mandatory six-week SMSC pathway remains unchanged.

### 2026-12-17 — Living Cultures and Aotearoa discovery chapters

One Living Cultures entrance on Oceania, with two independent routes.
Journey Through Country retains its established outback layout and content.
Journey Through Aotearoa now uses an independent six-chapter discovery
page, not a second walking trail. Ocean and pounamu palette; original ten
discoveries retained, six additional stops on waka taua, pā, mau rākau,
Ka Mate, whakairo and taonga puoro. Māori are presented as diverse living
communities with farming, fishing, voyaging, artistry and martial traditions.
Ka Mate is attributed to Te Rauparaha and Ngāti Toa Rangatira. Source links
to Ngāti Toa, Te Ara, Te Papa, DOC and All Blacks; performances and culturally
specific recordings link to their publishers rather than being copied.
Optional openly licensed Commons photos and tūī audio, with on-page credits.
Check downloaded media visually, playback, source accessibility and school
filtering during regression tests. No shared engine, Firebase, auth or other
region changes. The six-week SMSC pathway remains unchanged. Controlled
testing only; no production deployment authorised by this entry.

### 2026-12-17 — Shared cultural journey engine and Aotearoa visual identity

Supersedes the optional chapter-browser proposal. Living Cultures opens two
independent travelling paths. Journey Through Country keeps its outback
appearance, content and shared JourneyPage engine. Journey Through Aotearoa
uses the same engine with a separately configured ocean-to-forest trail,
pounamu-green palette, red accents and a New Zealand landscape hero.
All 16 Māori culture discoveries remain, with clickable shared reveal
activities and source/media links. If licensed tūī audio is available, the
existing ambient audio component supplies a seventeenth stop. No invented
ceremonies, sacred pattern reproductions or combat gameplay. Māori cultural
sources and media attribution are attached to the relevant stops.
Shared changes are additive: new visualStyle and optional mediaLinks;
style rules are scoped to Aotearoa. Existing routes and Firebase unchanged.
The mandatory six-week SMSC pathway is unchanged. Local browser testing,
media review, regression checks and controlled deployment remain outstanding.

### Oceania country completeness repair

Five missing country profiles (Federated States of Micronesia, Marshall Islands, Palau, Nauru and Tuvalu) were added as starter mini pages using the existing country engine. Missing Vanuatu imagery was addressed with named Commons candidates and per-image source/licence records. Mele Cascades, Nikenike Vurobaravu and Ensemble Nabanga temporarily replace three cards without suitable verified photographs; any download failures display a labelled photo-pending image. The six-week pathway, homepage navigation and database rules are unchanged. Visual verification, full mini-profile expansion and deployment testing remain outstanding.

## 2026-12-18 — Oceania production milestone

Oceania is now live on the production website:
https://www.fable-culture.co.uk/oceania

### Status
- Six-week SMSC learning pathway implemented.
- All 14 sovereign country profiles included.
- Interactive regional map and geography resources.
- Flag Museum and interactive flag games.
- History Expedition.
- Dangerous Oceania wildlife photography expedition.
- Journey Through Country.
- Journey Through Aotearoa.
- First Peoples historical exhibition.
- Culture Gallery and Art Room.
- Culture Kitchen.
- R.E. explorer and moderated artefact collection.
- Existing administration and moderation integrated.

### Outstanding
- Live classroom and browser testing.
- Visual verification of photographs.
- End-to-end submission and moderation testing.
- Cultural accuracy, attribution and licensing review.
- Expansion of the five starter country profiles where needed.

### Next development region
South East Asia, built using the existing reusable
Fable Culture architecture.

Oceania maintenance remains a separate workstream.

Future development chats should be numbered by region
and milestone. Each completed milestone should include
verification, a Git checkpoint, a project context update
and a handover for the next conversation.


## 2026-12-18 — Master regional development playbook

This section supersedes the older standalone New Region Build Brief
where development practices or reusable systems have evolved.
Preserve all earlier milestone history.

### Core architecture principle

Reuse architecture, not appearance.

Fable Culture is one educational platform with multiple culturally
distinct regional experiences.

Shared components must remain region-neutral.
Regional content, themes, assets and cultural identity should be
supplied through regional data and configuration.

Inspect the closest existing implementation before creating anything new.

### Reusable component registry

- Country pages: inspect Oceania's dynamic country route and existing shared country components.
- FactsSection: hybrid static and approved student facts.
- StudentDiscoveries: moderated student research.
- Regional Timeline: src/components/shared/regional-timeline/
- Culture Kitchen: src/components/shared/culture-kitchen/
- Culture Gallery and Art Room: src/components/shared/culture-gallery/
- Deep Dives: src/components/shared/deep-dive/
- Interactive Journeys: src/components/shared/deep-dive/journey/
- Wildlife Expedition: src/components/shared/deep-dive/wildlife/
- Historical Exhibition: src/components/shared/deep-dive/HistoricalExhibition.tsx
- History Expedition: src/components/shared/history/
- Flag Museum: src/components/shared/flag-museum/
- Flag moderation repositories: src/lib/flag-museum/
- Flag Map Game: src/components/shared/games/flag-map/
- Guess the Flag: src/components/shared/games/guess-the-flag/
- Create Your Look: src/components/shared/games/create-your-look/
- R.E. Explorer and Resource Boxes: src/components/shared/re/
- Region at Fable: src/components/shared/region-at-fable/

Inspect existing component types and actual usage before extending.
Do not assume that an existing component is unused simply because
a static import scanner finds no references.

### Rapid regional setup

Phase 0: Agree the region, countries, curriculum, cultural identity
and educational objectives with Jimmy.

Phase 1: Generate regional foundations:
- Dedicated region branch and feature branch.
- Regional homepage and theme.
- Canonical country slugs and typed country dataset.
- One dynamic country route.
- Country navigation and map configuration.
- Regional data and asset directories.
- A draft learning pathway.

Phase 2: Connect existing shared educational systems:
- Geography and regional exploration.
- Flag Museum and flag games.
- Regional Timeline or History Expedition.
- Culture Gallery and Art Room.
- Culture Kitchen.
- R.E. and resource boxes.
- Student Discoveries and moderated contributions.

Phase 3: Develop distinctive regional content:
- Researched country profiles.
- Authentic photography and artwork.
- Culturally appropriate Deep Dives.
- Interactive Journeys where educationally justified.
- Wildlife expeditions or other meaningful games.
- Classroom activities and printable resources.

Phase 4: Verification:
- Compare country list, map slugs and page routes.
- Validate image paths, file signatures and attribution.
- Test shared systems, mobile layouts and student submissions.
- Test teacher approval, editing, rejection and deletion.
- Run TypeScript, production build and Git whitespace checks.
- Obtain approval before production deployment.

### Proposed regional starter kit

Develop a reusable scripts/scaffold-region.py tool during South East Asia
development, after inspecting existing route and configuration patterns.

The future tool should support:
- A typed regional configuration or manifest.
- Dry-run output before creating files.
- Batch creation of regional data and route foundations.
- Existing shared component imports.
- Consistent country slugs and asset directories.
- Refusal to overwrite existing files.
- Route and asset validation.

This tool is proposed, not yet implemented.
Do not generate duplicate shared engines or invented cultural content.

### Country page standard

Use one dynamic route per region:
src/app/{region}/[country]/page.tsx

Typical learning structure:
Hero, Quick Facts, Overview, Fact File, Timeline,
Influential Figures, Cultural Spotlight, Places and Facts.

Adapt content to the country without sacrificing consistency.
Never publish country navigation without a corresponding country record.
Avoid duplicate featured subjects across different countries.

### Educational and visual standards

Design for SEND learners and alternative provision.
Use concise information, genuine photographs, clear navigation,
active discovery, practical activities and respectful cultural learning.

Deep Dives must use reliable sources and appropriate citations.
Use progressive disclosure instead of overwhelming learners with text.
Do not make every activity a conventional quiz.

Each region must have its own distinct visual and cultural identity.
Do not copy another region's appearance.

### Images and media

Use descriptive lowercase, hyphenated filenames and exact case matching.
Preserve appropriate aspect ratios, transparency and visual quality.
Keep attribution and licensing records when sourcing assets.

Proposed permanent image regulator:
scripts/regulate-images.py

Initial optimisation targets:
- Heroes: longest edge 2400px, approximately 500-900 KB.
- Standard photographs: 1600px, approximately 150-400 KB.
- Cards: 1000px, approximately 100-250 KB.
- Wildlife: 2000px, approximately 200-600 KB.
- Maps, artwork and transparent sprites: individual review.

Targets are flexible. Do not damage educational detail.
Use dry runs and backups before processing existing media.
The regulator remains a pending development task.

### Maintenance and security

Maintenance must run alongside regional development rather than
being postponed until the entire website is complete.

Priorities:
1. School media privacy and safeguarding.
2. Gallery authentication and Firebase permissions.
3. Submission and moderation security.
4. Image regulator and asset integrity.
5. Verified unused files and duplicate resources.
6. Incremental component improvement.

Preserve the existing teacher login experience.
Do not introduce unnecessary passwords or duplicate moderation systems.
Review and test security controls before deploying changes.
Never commit credentials, private keys, pupil data or debug logs.

### December 2026 repository audit baseline

Audit of main at f34135fe:
- 1600 tracked paths.
- 316 source files and 82 route declarations.
- 14/14 Oceania country records.
- TypeScript passed.
- 26 missing static asset references across older regions.
- No missing static asset references identified in Oceania.
- 144 image signature mismatch warnings.
- 27 exact duplicate asset groups.
- Approximately 1.10 GiB working checkout, predominantly public assets.

These are historical audit figures, not a permanent current inventory.

Initial housekeeping on maintenance/repository-housekeeping:
- Firebase debug logs archived and ignored.
- Three unreferenced tracked component backups removed.
- Local TypeScript and Git checks passed.
- Verify branch commit and promotion status before further changes.

Security investigation, image optimisation, remaining asset repairs
and visual testing are outstanding.

### Development workflow and conversation management

Use numbered region and milestone conversations.
Examples: SEA-01, SEA-02, MAINT-01 and OCE-LIVE.

Jimmy remains the project architect and approves major decisions.

Develop one logical feature or batch of related files at a time.
Prefer exact file paths, verified scripts and cohesive change batches.
Avoid unnecessary checks between every individual file creation.
Run appropriate checks at the end of each batch.

Git workflow:
feature -> region -> dev -> main -> Vercel

Cross-region maintenance branches may merge into dev directly.
Synchronise main and dev before starting major new development.
Verify branch ancestry before any promotion.

At every milestone:
- Record completed work, branch and commit.
- Record tests and outstanding issues.
- Update PROJECT_CONTEXT.md.
- Create the next chat handover.
- Recommend a new conversation before context becomes unwieldy.

### Next region: South East Asia

Use SEA-01 to establish the architecture, inspect reusable systems,
agree the curriculum and develop the regional scaffolding process.

South East Asia must remain distinct from East Asia.

Include Brunei, Cambodia, Indonesia, Laos, Malaysia, Myanmar,
Philippines, Singapore, Thailand, Timor-Leste and Vietnam.

The Oceania six-week pathway remains unchanged.
Agree South East Asia's own teaching pathway with Jimmy.

Oceania production testing and maintenance continue independently.
