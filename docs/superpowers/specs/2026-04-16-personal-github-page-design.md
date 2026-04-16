# Personal GitHub Page Design

## Summary

This project will turn `chenjiarui123.github.io` into a concise personal homepage based on the `RyanFitzgerald/devportfolio` template.

The site is not intended to be a traditional resume page. Its job is to make the visitor remember the author as a builder and sharer in the AI era through clear writing, selected work, and a credible growth narrative.

## Goals

- Build a simple personal homepage that can deploy to GitHub Pages.
- Use `SeeJayR` as the site-facing personal brand.
- Emphasize clarity, substance, and real work over decorative resume styling.
- Present the author as someone who is building, learning, and sharing continuously.

## Non-Goals

- Do not build a multi-page content-heavy portfolio in the first version.
- Do not optimize for a full traditional resume presentation.
- Do not add sections that require detailed personal data before the user is ready.
- Do not over-customize the template to the point that implementation slows down significantly.

## Audience and Outcome

Primary outcome: visitors should remember the author and leave with a clear impression that this is a thoughtful, credible person who makes things and is growing in public.

The first version does not need to optimize aggressively for recruiting funnels, lead capture, or long-form content consumption.

## Chosen Approach

Use the existing `RyanFitzgerald/devportfolio` Astro + Tailwind template as the base, then customize it into a simplified Chinese single-page personal site with a more personal and less resume-like tone.

This approach is chosen because it provides:

- fast time to first deploy
- a structure already compatible with portfolio-style content
- easier GitHub Pages deployment through Astro tooling
- enough flexibility to remove template feel through content and selective styling changes

## Alternatives Considered

### 1. Use the template with minimal edits

Pros:

- fastest path
- lowest risk

Cons:

- more likely to feel generic
- weaker alignment with the "builder / sharer" positioning

### 2. Customize the template meaningfully

Pros:

- strong balance between speed and identity
- enough room to shape tone and section order

Cons:

- slightly more work than a basic template fill-in

This is the chosen option.

### 3. Rebuild from scratch in Astro

Pros:

- full control

Cons:

- unnecessary effort at the current stage
- slower path to publishing

## Information Architecture

The first version will stay on a single page and include these sections:

### Hero

- display name: `SeeJayR`
- short identity statement
- a concise one-line positioning statement
- primary links such as GitHub and email

Purpose:

Make the visitor understand within a few seconds who the site belongs to and what kind of person they are looking at.

### About

- short paragraph about how the author thinks about growth in the AI era
- emphasis on building, learning, documenting, and iterating

Purpose:

Replace generic self-introduction with a more memorable worldview and trajectory.

### Selected Work

- 2 to 4 featured projects
- each item should answer:
  - what was built
  - why it was built
  - what problem it addressed
  - what the author learned

Purpose:

Show evidence instead of making abstract claims.

### Now

- current focus
- current learning direction
- current building or sharing rhythm

Purpose:

Make the site feel alive and growth-oriented, not static like a resume snapshot.

### Contact

- GitHub
- email
- optional future links such as blog or social profile

Purpose:

Give visitors a simple next step after they remember the site.

## Content Direction

The tone should be calm, direct, and credible.

The copy should avoid:

- inflated skill claims
- long technology keyword lists
- resume clichés
- decorative motivational language

The copy should prefer:

- concrete descriptions
- reflective phrasing about what is being built and learned
- short sentences with clear meaning
- evidence-driven project summaries

## Visual Direction

The visual style should be restrained and developer-oriented.

Key characteristics:

- simple layout
- strong readability
- mobile-friendly presentation
- enough visual cleanup to reduce template feel
- no flashy resume aesthetic

The site should look intentional and modern, but the content should remain the center of gravity.

## Technical Design

- Base stack: Astro + Tailwind CSS from the template
- Deployment target: GitHub Pages
- Repository: `chenjiarui123/chenjiarui123.github.io`
- Site URL: `https://chenjiarui123.github.io`

Expected technical changes:

- import template source into the current repository
- configure Astro for GitHub Pages deployment
- add GitHub Actions workflow for Pages
- replace default template content with Chinese-first personal content
- remove, merge, or de-emphasize resume-style sections that do not fit this version

## Mobile and Responsiveness

The page must render cleanly on desktop and mobile.

At minimum:

- hero text must remain readable on small screens
- navigation or anchor behavior must still be usable on mobile
- project cards or section blocks must stack cleanly
- spacing must remain compact but not cramped

## Error Handling and Content Gaps

The first version should tolerate incomplete personal data.

If final personal details are not yet available:

- use safe placeholder copy only where necessary
- prefer structurally correct sections over overfilling weak content
- avoid fake achievements or overclaimed experience

If there are too few polished projects:

- feature fewer projects instead of padding the page
- make the "Now" section carry more of the growth narrative

## Testing and Verification

Before considering the implementation complete:

- local development build must run successfully
- production build must pass
- responsive behavior must be checked locally
- GitHub Pages deployment workflow must succeed
- final published site must open correctly at the target URL

## Rollout Plan

Implementation will happen in this order:

1. import the template into the repository
2. adapt configuration for GitHub Pages
3. simplify the section structure
4. write first-pass Chinese content
5. adjust styling to reduce template feel
6. verify local build and deployment

## Open Decisions Deferred

These are intentionally left for later iterations, not blocked for v1:

- whether to add blog integration
- whether to add a custom domain
- whether to publish a full resume page
- whether to add bilingual content
