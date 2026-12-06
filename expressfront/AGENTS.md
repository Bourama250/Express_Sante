# Express Santé Frontend Guidance

## Project conventions

- This frontend is a React application bootstrapped with Create React App (`react-scripts`). Keep the existing React Router, auth provider, API clients, and Tailwind CSS architecture.
- The public homepage is currently `src/Pages/Accueil.js`, mounted at `/` in `src/App.jsx`. `src/Pages/Home.jsx` is empty. Do not replace routing or create a parallel application shell.
- Shared public navigation and footer currently live in `src/composants/Headers.js` and `src/composants/Footers.js`. Preserve their working navigation and authentication behavior when changing their presentation.
- Homepage section component placeholders are under `src/composants/home/`. Reuse or populate these when implementing the approved design; do not create duplicate section systems without a concrete need.
- Global styles and Tailwind directives are in `src/index.css`; `src/App.css` contains legacy homepage styles. Avoid unrelated global restyling.
- Reuse `src/utils/api.js` and established service endpoints. Do not add a dependency unless the implementation needs it and the change is reviewed. `lucide-react` is not currently listed in `package.json`.

## Product and data boundaries

- The public homepage must remain separate from authenticated patient, healthcare professional (`agent`), supervisor, and administrator interfaces. Preserve the role guards and dashboard routes in `src/App.jsx`.
- V1 represents one clinic. Healthcare professionals belong to that clinic. Home-care requests go through the platform dispatch workflow; do not promise or imply immediate assignment.
- A service may be shown or booked only when the backend says it is configured and available. Do not hard-code service names, prices, contact details, opening hours, service coverage, guarantees, or operational claims.
- Keep payment initiation, payment confirmation, reservation confirmation, and professional assignment as distinct states. Only backend verification can establish reservation confirmation.
- Treat the current homepage's contact details, hours, emergency language, service claims, and multi-agency wording as unverified legacy content, not approved product facts.

## Homepage implementation workflow

- Follow the phases in `docs/homepage-ui-spec.md` in order. Implement one phase at a time and report the changed files, decisions, and dependencies after each phase.
- Do not begin homepage implementation until the design specification and proposed component structure have been reviewed and approved.
- Keep changes incremental, responsive, keyboard accessible, and consistent with existing booking and authentication behavior. Validate each phase before proceeding to the next.
