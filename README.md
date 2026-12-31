# Gateway Motion

NIRMAAN GATEWAY — PREMIUM INTERACTIVE MOTION WEBSITE

IMPORTANT:

The current Nirmaan Gateway website is visually too static and simple.

Do NOT redesign it as a basic SaaS landing page with only:

fade-in animations

simple hover effects

basic button transitions

static cards appearing one after another

I want the website to feel like a:

PREMIUM + INTERACTIVE + MOTION-DRIVEN PRODUCT WEBSITE

The website should feel like the user is moving through an interactive product story rather than scrolling through a collection of static sections.

REFERENCE WEBSITES

Use the following websites ONLY as inspiration for animation quality, motion behavior, interaction patterns and storytelling:

https://www.lxlcreative.co.uk/

https://seewhateyesee.org/conditions/double-vision

https://gsap.com/showcase/

IMPORTANT:

DO NOT copy:

visual design

layouts

branding

colors

typography

text

assets

illustrations

exact website structure

exact animations

Only take inspiration from their:

motion quality

scroll behavior

transitions

interaction patterns

cinematic storytelling

image/media reveals

pinned sections

horizontal movement

typography movement

product/media presentation

page transitions

sophisticated micro-interactions

The final website must remain a professional Nirmaan Gateway SaaS website.

LXL PAGE-SPECIFIC MOTION MAPPING

Use the LxL Creative website as the primary reference for the following specific sections.

1. SERVICES SECTION

The Nirmaan Gateway Services section should use the same type of interaction language and motion behavior as the LxL Creative Services page.

Reference:

https://www.lxlcreative.co.uk/services

Do NOT copy the visual design.

Recreate the motion concept:

large service presentation

image/content reveal

progressive scroll movement

service-to-service transitions

interactive service items

image transformation

subtle hover movement

staggered entrance

smooth transitions between services

The service section must NOT look like a normal grid of five static SaaS cards.

The services should feel like individual interactive capabilities being explored.

2. FEATURES SECTION

The Features section should use the immersive scroll-driven storytelling approach inspired by LxL's interactive project/service presentation, combined with GSAP-style pinned scrolling.

Reference motion inspiration:

https://www.lxlcreative.co.uk/

The section must feel like an interactive product demonstration.

Use:

sticky/pinned content

progressive feature transitions

large visual product demonstrations

horizontal/vertical movement

image/UI transformations

typography transitions

active/inactive states

progress indicators

layered elements

The user should feel that each scroll position reveals another part of the product.

3. SUBSCRIPTION / PRICING SECTION

The Subscription/Pricing section should use the motion language of LxL Creative's individual service/project pages.

Reference:

https://www.lxlcreative.co.uk/service/key-art

The pricing cards should NOT simply appear as three cards fading upward.

Instead:

Section heading reveals.

Supporting content reveals.

Billing selector enters.

Pricing information progressively appears.

Each plan visually reveals its information.

Features/details transition smoothly.

Price changes animate rather than instantly changing.

Plan cards can slightly transform as they become active.

The selected plan should visually become prominent through motion rather than excessive styling.

The section should feel like the user is exploring individual offerings, similar to how an individual LxL service page presents a service and its featured content.

Keep pricing extremely readable.

4. ABOUT SECTION

The About section should use the storytelling and image/text reveal behavior inspired by the LxL About page.

Reference:

https://www.lxlcreative.co.uk/about

Do NOT copy its visual design.

Use the same general motion philosophy:

large typography

progressive text reveal

image reveal

image movement

staggered content

subtle parallax

storytelling through scrolling

sections entering progressively

smooth transitions between text and visual content

The About section should feel like a story, not a normal "About Us" card.

5. PRODUCT VIEW / PRODUCT SHOWCASE

The Nirmaan Gateway product showcase should use the cinematic media/product presentation style inspired by LxL Studios.

Reference:

https://www.lxlcreative.co.uk/lxl-studios

This is specifically for the section where the user views the actual Nirmaan Gateway product/dashboard.

The product should be presented as an interactive visual experience.

Use:

large product visual

cinematic reveal

scale transformation

image/media expansion

parallax

scroll-driven product movement

layered UI elements

product screenshots transforming between states

smooth transitions between different product capabilities

Example:

Initial:

Small product/dashboard preview

↓

Scroll

Product expands

↓

Dashboard becomes larger

↓

UI elements animate

↓

Product transitions to another screen

↓

Next product capability appears

The product showcase should feel more like an interactive product demonstration than a screenshot gallery.

6. CONTACT SECTION

The Contact section should use the clean, minimal reveal and CTA interaction language inspired by the LxL Contact page.

Reference:

https://www.lxlcreative.co.uk/contact

Keep the section elegant and uncluttered.

Use:

large heading reveal

progressive text entrance

form field transitions

CTA reveal

subtle image/media movement

smooth footer transition

Do NOT overload the Contact section with complicated animations.

The final feeling should be:

simple + premium + confident

ANIMATION TECHNOLOGY

If the project uses React / Next.js:

Use:

GSAP

GSAP ScrollTrigger

SplitText or equivalent text splitting

CSS transforms

requestAnimationFrame where necessary

smooth scrolling

If Lenis is available:

Use Lenis for smooth scrolling and integrate it correctly with GSAP ScrollTrigger.

Do NOT use heavy animation libraries unnecessarily.

Avoid animation conflicts.

All animations should remain smooth at approximately 60fps where possible.

GLOBAL MOTION SYSTEM

Create one consistent motion language throughout the entire website.

Use:

power3.out

power2.out

expo.out

smooth cubic-bezier easing

General durations:

Fast:

0.3–0.5s

Medium:

0.6–1s

Large section transitions:

1–1.5s

Animations must feel:

smooth

premium

intentional

controlled

cinematic

responsive

Avoid:

bouncy animations

childish animations

random movement

excessive rotation

unnecessary effects

distracting continuous animations

PAGE LOAD ANIMATION

When the website first loads, create a premium opening sequence.

Do NOT immediately show the complete page.

Sequence:

Nirmaan Gateway logo appears.

Logo subtly scales/fades into position.

Hero headline reveals line by line.

Supporting text moves upward into place.

CTA buttons slide/fade upward.

Dashboard mockup enters from the right.

Dashboard uses subtle 3D perspective.

Small dashboard data elements animate into position.

Navbar settles into its final position.

Total intro:

Approximately 1.5–2 seconds.

Do NOT create a long loading screen.

NAVBAR ANIMATION

Navbar should initially be transparent or visually blended with the hero.

On scroll:

navbar background changes smoothly

subtle backdrop blur

subtle shadow appears

logo remains stable

navigation links transition smoothly

active section indicator moves between navigation items

Navigation hover:

Animated underline grows from left to right.

Register button:

subtle scale

smooth background transition

arrow moves slightly toward the right

HERO SECTION

Make the hero one of the strongest animated areas.

Headline:

"Connect. Communicate. Grow."

Use split-text animation.

Each line should reveal through:

clip-path/masking

slight vertical movement

opacity

stagger

Do NOT simply fade in the entire heading.

Example:

Connect.

↓

Communicate.

↓

Grow.

Each word should feel like it is physically entering the scene.

HERO DASHBOARD

The dashboard is the main visual object.

Create an actual animated product dashboard mockup.

On load:

Dashboard:

enters from right

opacity 0 → 1

scale 0.92 → 1

subtle rotateY/perspective

Inside dashboard:

Message counter:

0 → realistic value

Contacts:

0 → realistic value

Campaign statistics:

animate into place

Delivery indicators:

appear progressively

Charts:

draw/reveal progressively

Recent messages:

slide into the list

Connected WhatsApp devices:

show connection status

Floating UI elements:

"✓ Message Delivered"

"2,850 Contacts"

"3 Devices Connected"

"Campaign Completed"

Use subtle floating motion.

Do NOT continuously move everything.

HERO SCROLL TRANSFORMATION

As the user scrolls away from the hero:

Dashboard:

Large on right

↓

Moves toward center

↓

Scales slightly down

↓

Becomes visually integrated with the next section

↓

Transitions into the product story

Use ScrollTrigger.

The hero should NOT simply end and reveal another static section.

SERVICES SECTION

Heading

"Everything You Need to Connect With Your Customers"

The Services section must specifically follow the LxL Services-page-inspired animation language.

Reference:

https://www.lxlcreative.co.uk/services

Do NOT use a basic 5-card grid.

Present each service as an interactive visual item.

Services:

Manage Contacts

Bulk Messaging

Message Templates

My API

Marketing Messages

Entrance animation

When the section begins:

Heading reveals.

First service enters.

Visual appears.

Description reveals.

Next service progressively enters.

Use:

clip-path reveal

translateX

translateY

scale

image/UI transformation

stagger

Service interaction

When hovering a service:

service title shifts slightly

visual expands

image/UI scales subtly

icon moves

arrow moves

supporting text reveals/moves

accent/border appears smoothly

Do NOT use only a box-shadow hover.

Scroll behavior

As the user scrolls through the Services section:

Current service becomes active.

Previous service transitions away.

Next service enters.

Visual/content should transform smoothly.

The service section should feel like the user is exploring five different capabilities.

FEATURES SECTION

Heading

"Powerful Features. One Simple Platform."

This section must be one of the most immersive parts of the website.

Use a pinned ScrollTrigger layout.

LEFT:

Feature number/title.

RIGHT:

Interactive product visualization.

Features:

01 — WhatsApp Device Management

02 — Powerful Messaging

03 — Bulk Messaging & Campaigns

04 — Automation

05 — Scheduled Messaging

06 — Contact Management

07 — Shopify Integration

08 — Developer API

09 — Admin & User Management

FEATURE SCROLL EXPERIENCE

Pin the main feature visual.

As the user scrolls:

Feature 01

↓

Feature 02

↓

Feature 03

↓

Feature 04

and so on.

Each transition should use:

opacity

transform

clip-path

scale

layered UI transitions

image/UI replacement

text movement

Do NOT instantly replace one feature with another.

Previous content should transition away while the next content enters.

FEATURE ACTIVE STATE

When a feature becomes active:

title becomes brighter

inactive features become muted

number becomes active

progress indicator moves

visual changes

product UI transforms

supporting text changes

The entire section should feel like an interactive product demo.

FEATURE VISUALIZATIONS

WhatsApp Device Management

Show:

WhatsApp Device 01

Connected ✓

WhatsApp Device 02

Connected ✓

WhatsApp Device 03

Disconnected

Animate connection indicators.

Bulk Messaging

Show:

Contacts

↓

Sending

↓

Delivered

↓

Completed

Animate the message flow progressively.

Automation

Show:

Customer:

"Hi"

↓

Keyword detected:

"order"

↓

Automatic reply:

"Your order is being processed."

Animate the complete automation flow.

Shopify Integration

Show:

Shopify Order

↓

Nirmaan Gateway

↓

WhatsApp Notification

↓

Customer

Animate connection lines.

Developer API

Show:

Request

↓

Processing

↓

Response

Use a developer-style API visualization.

ONE GATEWAY SECTION

Heading:

"One Gateway. Multiple Ways to Grow."

Place Nirmaan Gateway in the center.

Around it:

WhatsApp

Contacts

Campaigns

Automation

Scheduling

Shopify

API

Animate SVG connection lines.

Use:

stroke-dasharray

stroke-dashoffset

Connections should draw progressively as the user scrolls.

Example:

WhatsApp
↘
Contacts → NIRMAAN GATEWAY ← Campaigns
↗ ↓
Automation Shopify

Do not animate everything simultaneously.

Connections should progressively activate.

PRODUCT SHOWCASE / VIEW PRODUCT SECTION

This section specifically follows the LxL Studios-inspired cinematic product/media presentation.

Reference:

https://www.lxlcreative.co.uk/lxl-studios

Heading:

"See Nirmaan Gateway in Action"

Create a large product showcase.

Initial state:

Large but contained dashboard/product visual.

As user scrolls:

Product enters the viewport.

Product scales up.

Container expands.

Dashboard moves toward center.

UI layers appear.

Different dashboard states transition into view.

Product visual becomes immersive.

Product then transitions smoothly toward the next section.

Use:

scale

clip-path

parallax

translate

layered UI

masked image reveal

sticky/pinned presentation

Create transitions between product states such as:

Dashboard

↓

WhatsApp Devices

↓

Campaigns

↓

Automation

↓

Analytics

Do NOT show these as ordinary screenshot cards.

The product should feel like a cinematic interactive demonstration.

SUBSCRIPTION / PRICING SECTION

Heading:

"Plans That Grow With Your Business"

This section should specifically use the motion behavior of LxL's individual service pages.

Reference:

https://www.lxlcreative.co.uk/service/key-art

Do NOT use a simple:

Card 1 → Card 2 → Card 3 fade-in.

Instead:

Section entrance

Heading reveals.

↓

Supporting text reveals.

↓

Billing toggle enters.

↓

Pricing content progressively reveals.

↓

Individual plans become visible.

Plans:

Starter

Business

Enterprise / Premium

Each plan should feel like an individual offering being explored.

Billing toggle

[ Monthly ] [ 6 Months ] [ Yearly ]

When switching:

Do NOT instantly replace price.

Animate:

number rolling

old price moving/fading away

new price entering

subtle scale

supporting information transition

Example:

₹499

↓

animated transition

↓

₹2,599

Plan interaction

On hover:

plan subtly lifts

visual accent appears

features reveal/shift slightly

CTA moves subtly

arrow moves

Business plan:

Use a subtle animated "MOST POPULAR" indicator.

Do NOT make pricing overly animated.

Readability is more important than motion.

HOW IT WORKS SECTION

Heading:

"Get Started in Just a Few Steps"

Create a horizontal scroll/timeline experience on desktop.

Steps:

01 Create Your Account

02 Add Your Contacts

03 Connect WhatsApp

04 Start Messaging

05 Grow Your Business

As the user scrolls:

timeline progresses

active step expands

inactive steps remain muted

connecting line progressively fills

step content transitions

Use ScrollTrigger.

Mobile:

Convert into a vertical timeline.

Do NOT force desktop horizontal scrolling onto mobile.

ABOUT SECTION

The About section must specifically use the LxL About-page-inspired storytelling animation.

Reference:

https://www.lxlcreative.co.uk/about

Heading:

"Built to Simplify Business Communication."

Do NOT create a standard:

image + paragraph + card

layout.

Instead create a scrolling story.

About animation sequence

Large heading enters through masked reveal.

Supporting statement appears.

Image/product visual reveals.

Image subtly moves during scrolling.

Text blocks progressively appear.

Important words can move independently.

Sections transition through clip-path/masking.

Next content overlaps or replaces the previous visual smoothly.

Use subtle parallax.

The About section should feel editorial and cinematic while remaining professional.

CONTACT SECTION

Heading:

"Let's Talk About Your Business"

The Contact section should use the LxL Contact-page-inspired animation language.

Reference:

https://www.lxlcreative.co.uk/contact

Keep it minimal and premium.

Entrance

Large heading:

reveal from masked/clip-path state

↓

Supporting text

↓

Contact details

↓

Form

Form fields

Each field enters progressively.

On focus:

border transitions smoothly

label moves upward

accent appears

subtle glow

Do NOT use excessive effects.

Submit button

Hover:

subtle scale

arrow moves

background transition

Submit:

Show a smooth success-state transition.

The Contact section should feel calm and confident.

FINAL CTA

Heading:

"Ready to Enhance Your Business Communication?"

Create a large typography reveal.

Sequence:

"Ready to"

↓

"Enhance Your Business"

↓

"Communication?"

Each line enters progressively.

Use:

clip-path

transform

stagger

Background:

Very subtle:

message bubbles

connection lines

UI fragments

dashboard fragments

These should move slowly and subtly.

Do NOT make it look like a gaming website.

Primary CTA:

Register Now

Secondary CTA:

Get in Touch

FOOTER

Footer should reveal smoothly when entering viewport.

Animate:

Logo

Navigation columns

Contact information

Copyright

Use subtle stagger.

Do not over-animate the footer.

MICRO INTERACTIONS

Buttons:

hover scale 1.02

arrow movement

smooth color transition

Links:

animated underline

subtle text movement

Icons:

subtle transform

no excessive rotation

Cards:

subtle lift

border transition

icon movement

Images/product visuals:

subtle scale

controlled movement

CUSTOM CURSOR

OPTIONAL — DESKTOP ONLY.

Normal:

small circular cursor.

When hovering over:

buttons

interactive service items

product visuals

feature visualizations

Cursor expands slightly.

For draggable/interactive areas:

Cursor may display a subtle:

VIEW

or

DRAG

indicator.

Do NOT create a huge flashy cursor.

Disable completely on:

mobile

tablet

touch devices

SMOOTH SCROLL

Implement smooth scrolling throughout the website.

Use Lenis if available.

Integrate correctly with GSAP ScrollTrigger.

Scrolling should feel:

fluid

controlled

premium

Do NOT hijack scrolling.

Keyboard navigation and accessibility must remain functional.

SCROLL PERFORMANCE

Animations must remain performant.

Prefer:

transform

opacity

scale

clip-path where appropriate

Avoid excessive:

box-shadow animation

filter animation

layout-triggering properties

width/height animation

Use GPU-friendly transforms.

Clean up GSAP ScrollTriggers correctly.

Do not create unnecessary animation loops.

ACCESSIBILITY

Respect:

prefers-reduced-motion

If enabled:

disable complex scroll animations

disable custom cursor

reduce transition durations

remove unnecessary parallax

keep all content accessible

Animations must never hide important information.

MOBILE ANIMATION

Do NOT simply copy desktop animations to mobile.

Create mobile-specific behavior.

Mobile should have:

shorter animation durations

reduced movement

no custom cursor

no complex horizontal scrolling

vertical feature transitions

optimized dashboard scaling

simplified pinned sections

no horizontal overflow

The mobile experience should remain smooth and usable.

ANIMATION HIERARCHY

Use animation according to importance.

Highest animation intensity

Hero

↓

Features

↓

Product Showcase

↓

Services

Medium animation intensity

About

↓

Subscription

↓

How It Works

Lower animation intensity

Contact

↓

Footer

The website should have visual rhythm.

Not every section should have the same animation.

IMPORTANT — VISUAL CONTINUITY

Do NOT make the website feel like:

SECTION

↓

SECTION

↓

SECTION

↓

SECTION

Instead create connected transitions:

Hero

↓

Dashboard transforms

↓

Services emerge

↓

Services transition into Features

↓

Features become interactive

↓

Gateway connections activate

↓

Product showcase expands

↓

Subscription offerings reveal

↓

How It Works progresses

↓

About story reveals

↓

Contact appears

↓

Final CTA expands

↓

Footer reveals

The user should feel like they are moving through one continuous product story.

FINAL DESIGN GOAL

The final result should feel like:

Premium SaaS + Interactive Product Demo + Modern Motion Design

NOT:

Normal business website with fade-in animations.

The website should make users want to continue scrolling because each section introduces a meaningful visual interaction.

Every animation must communicate one of:

product functionality

connection

communication

automation

progression

growth

simplicity

Use GSAP + ScrollTrigger for major scroll-driven interactions.

Use LxL Creative primarily as the reference for page-specific motion behavior:

Services → LxL Services-style service interaction

Features → LxL-style immersive interactive storytelling

Subscription → LxL individual-service-page-style content reveal

About → LxL About-style storytelling and image/text transitions

Product View → LxL Studios-style cinematic media/product presentation

Contact → LxL Contact-style clean CTA/reveal interaction

Do NOT copy the LxL website.

Create an original Nirmaan Gateway experience using these motion principles while keeping the website professional, trustworthy, modern and suitable for a real B2B SaaS product.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3b4a377c-a907-4263-83e8-5158c81d25b9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
