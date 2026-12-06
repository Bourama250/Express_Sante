# Express Santé Homepage UI Specification

## Status and scope

This document records the requested direction for the public Express Sante homepage. The palette and typography below are proposed starting tokens only; they are not confirmed brand specifications. This is a design and implementation brief, not authorization to start implementation. Review and approve the proposed component structure before work begins.

The homepage is public. Patient, healthcare professional, supervisor, and administrator dashboards remain separate authenticated interfaces. Preserve current routes, role guards, booking behavior, API clients, and authentication behavior.

## Existing frontend context

- The app uses React 19, Create React App (`react-scripts`), React Router, Tailwind CSS, and shared CSS in `src/index.css` and `src/App.css`.
- `/` and the fallback route currently render `src/Pages/Accueil.js`. `src/Pages/Home.jsx` is empty.
- The current homepage uses `Headers`, `Footers`, and `Map`, with sections written directly in `Accueil.js`. Its content and visual styling do not yet match this target specification.
- `src/composants/home/` contains empty section placeholders, including `Hero`, `ServicesSection`, `HowItWorks`, `WhyChooseUs`, `LocationSection`, `FAQ`, and `CTASection`.
- `src/composants/Services.js` loads service data from `/express/services` and has loading, error, and empty states. Reuse the established API path/client and confirm its availability fields before filtering homepage services.
- `Headers` currently handles login, logout, and role-aware navigation. `Footers` and the old homepage contain literal contact details, hours, emergency wording, and other claims; none should be carried forward without verification.
- `lucide-react` is not currently an installed dependency. Review the dependency decision before implementation; do not add packages merely to decorate the page.

## Design direction

Combine Modern Healthcare Technology with Human-Centered Healthcare. The result should feel modern, clean, accessible, professional, warm, and trustworthy. Avoid generic hospital imagery/layouts and avoid a technical SaaS-dashboard appearance. Use authentic, relevant healthcare photography that reflects the care actually offered; optimize image size and loading behavior.

### Proposed design tokens

These are starting suggestions, not confirmed brand values:

| Token        | Proposed value |
| ------------ | -------------- |
| Primary      | `#087F8C`      |
| Primary dark | `#075E68`      |
| Secondary    | `#EAF4F8`      |
| Accent       | `#BDEFE3`      |
| Background   | `#FFFFFF`      |
| Surface      | `#F6F9FA`      |
| Main text    | `#183238`      |
| Muted text   | `#64777C`      |

Typography proposal: Inter or Plus Jakarta Sans, with a clear heading hierarchy, readable body sizing, and comfortable line height. Select/load the family only after reviewing existing brand assets and performance implications.

Use consistent spacing, restrained borders and subtle shadows, and rounded cards. Define consistent primary/secondary button states. Provide visible hover and keyboard-focus states, accessible labels and error messaging, and adequate contrast. Use Lucide icons where appropriate after dependency review; icons supplement rather than replace clear labels.

## Homepage content and order

1. **Navigation**: brand logo; Home, Services, How It Works, About, Contact; Login; primary Book a Service action. Keep public navigation distinct from role-specific dashboard entry. On small screens, provide an accessible, keyboard-operable menu with clear expanded state.
2. **Hero**: exact heading, "Healthcare, Wherever You Need It." Add concise supporting copy, Book a Service and Explore Services actions, and relevant healthcare photography. Do not add unsupported outcome, availability, or quality guarantees.
3. **Services**: show Home Healthcare and Remote Consultation only when each service is actually configured and available according to backend data. Do not fabricate service details or display guessed prices. Include loading, error, and empty states; an unavailable service must not appear bookable.
4. **How It Works**: Choose a service; Schedule an appointment; Confirm payment; Receive care. Explain the steps without implying payment initiation equals confirmation or that assignment is automatic/immediate.
5. **Why Choose Express Santé**: convenience, professional healthcare services, simplified booking, and coordinated service delivery. Phrase claims conservatively and verify them before publishing.
6. **Clinic and Contact**: show the single V1 clinic's verified address, contact channels, and opening hours, plus a map of that clinic. Clearly distinguish the clinic location from the areas where home services may be requested. Display coverage only when authoritative data exists. Do not imply multiple clinics/agencies.
7. **Frequently Asked Questions**: booking, home visits, remote consultations, payments, reservation confirmation, cancellations, and rescheduling. Answers must match current policies and backend behavior; do not invent policy details.
8. **Final CTA**: heading, "Your Health. Our Priority." and a Book a Service action.
9. **Footer**: brand information, navigation, only configured services, verified contact information, and links to the privacy policy and terms when those destinations exist.

## Business and state rules

- V1 operates around one clinic; healthcare professionals belong to that clinic.
- Patients may request home healthcare or remote consultations, subject to configured service availability.
- Home-service requests are assigned through the platform's dispatch workflow. The public page must not promise a specific professional, instant assignment, or unsupported coverage.
- Payment initiation, payment confirmation, reservation confirmation, and professional assignment are separate states. The backend must verify payment before a reservation is presented as confirmed. A frontend payment callback or submitted payment is not sufficient confirmation.
- Use only verified service, price, contact, opening-hours, policy, clinic, and operational data. If a value cannot be verified, omit it or present a neutral state rather than guessing.

## UX, accessibility, and performance

- Build mobile-first with predictable responsive behavior, simple navigation, and large touch targets.
- Minimize typing in booking entry points and preserve the existing booking route/flow. Do not collect patient details on the public homepage.
- Provide clear loading, error, success, and empty states wherever remote data is displayed. State changes must be understandable without relying on color alone.
- Support keyboard navigation, semantic landmarks and heading order, visible focus, accessible names, form labels, and screen-reader-readable status/error messages. Check contrast and reduced-motion preferences.
- Use responsive image sizing, suitable formats/quality, and lazy loading for below-the-fold imagery. Avoid unnecessary animation and dependencies.
- Keep the visual language consistent across sections and ensure the clinic map does not read as a home-service coverage map.

## Proposed component structure

Keep `src/Pages/Accueil.js` as the route-level composition unless implementation reveals a concrete reason to change it. Reuse the existing section locations instead of creating parallel duplicates:

```text
src/Pages/Accueil.js
  src/composants/Headers.js               public navigation (adapt in place)
  src/composants/home/Hero.jsx            hero content and primary actions
  src/composants/home/ServicesSection.jsx backend-backed available services
  src/composants/home/HowItWorks.jsx      booking steps and state explanation
  src/composants/home/WhyChooseUs.jsx     benefits with verified claims
  src/composants/home/LocationSection.jsx one clinic, contact, hours, map
  src/composants/home/FAQ.jsx             verified policy answers
  src/composants/home/CTASection.jsx      final booking action
  src/composants/Footers.js               footer (adapt in place)
```

This is a proposal for review, not a commitment to create or rename files. Keep data fetching in the smallest appropriate section or existing service layer; reuse `src/utils/api.js` and the existing services endpoint. Preserve the existing `Map` integration if it can represent the clinic location without implying service coverage. Avoid adding a global state layer or a new routing abstraction for this page.

## Phased implementation and review gates

Do not implement the full page in one operation. Complete and report each approved phase before proceeding:

1. Design tokens and global styles.
2. Navbar and hero.
3. Services and data states.
4. How It Works and benefits.
5. Clinic and contact.
6. FAQ and CTA.
7. Footer.
8. Responsive refinement.
9. Booking integration.
10. Testing and accessibility review.

After every phase, report what changed, the files created/modified, why the design decisions fit the existing app, and any dependency or technical considerations. Validate the phase before starting the next one. Stop for review at the agreed gates; do not silently expand scope.
