# Implementation notes

**Brief:** desktop and mobile service pages with clear calls to action for a fictional agency, Plainsight Studio.
**Persona:** Priya, bakery owner. Goal: understand services and prices, then request a quote in about three minutes on her phone.
**Journey:** Landing, choose a service (hero picker or list), quote form, confirmation. No dead ends: every state links onward.

## Approach and tools
Plain HTML, CSS and vanilla JS, deployed as a Render static site. Wireframes are in `public/wireframes.html`. Mobile-first CSS with one breakpoint at 800 to 900px.

## Design system
Colours: pine #0E3B34, mist #EEF4F1, ink #12201D, signal #FFC93C, danger #B42318. Type: Bricolage Grotesque for headings, Public Sans for body. Spacing scale: 8, 16, 24, 48, 88px via CSS variables.
Reusable components (CSS classes): `.btn` (primary, ghost), `.chip`, `.field` with label, hint and error, `.alert`, `.empty`, `.row`.

## States
Search/filter empty state; inline and summary form errors; sending state; server-error state (use `fail@example.com`); success state; 404 page.

## Accessibility
Skip link, landmarks, visible focus ring, labels on every input, errors announced with `role="alert"` and not colour alone, 44 to 48px touch targets, `aria-pressed` chips, `aria-live` result count, reduced-motion respected.

## Contrast check (WCAG 2.x, calculated)
| Pair | Text | Background | Ratio | Needed | Result |
|---|---|---|---|---|---|
| Body text | #12201D | #FFFFFF | 16.8:1 | 4.5:1 | Pass |
| Secondary text | #3F4E4A | #FFFFFF | 8.8:1 | 4.5:1 | Pass |
| Primary button | #12201D | #FFC93C | 10.9:1 | 4.5:1 | Pass |
| Dark section text | #FFFFFF | #0E3B34 | 12.4:1 | 4.5:1 | Pass |
| Error text | #B42318 | #FFFFFF | 6.6:1 | 4.5:1 | Pass |
| Input border (UI) | #6B7F79 | #FFFFFF | 4.3:1 | 3.0:1 | Pass |

## Not included
Separate service detail pages and a design-system page. Services open the quote form with the service preselected. The form is simulated; nothing is sent.
