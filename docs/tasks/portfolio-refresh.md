---
type: task
status: waiting
owner: ai
next: "Add the Daily Roar and Itinerary Generator demo links back"
priority: someday
waiting_on: "those two demos being hosted again"
repeat: ""
created: 2026-12-16
updated: 2026-12-29
tags: [task, portfolio]
---
# Task: Portfolio refresh

**Goal:** Bring alexjfisher.com up to date and rebrand it around Alex's current strengths: forward deployed engineering and AI orchestration on top of .NET and SQL Server work. Asked for by Alex on 2026-12-16.

## Steps
- [x] Use the favorite professional headshot (`ProfessionalHeadshot_Square.JPG`, metadata stripped, 720 px) instead of the old photo.
- [x] Rewrite the resume from the master resume in Alex's vault (public-safe wording: no customer names), adding the "What I bring" and "AI orchestration in practice" sections.
- [x] Rework the Resume/Projects buttons as tabs: one section is always open, clicking the open tab does nothing, arrow keys work, and the choice is in the URL.
- [x] Projects alternate image sides automatically, so Rocky Games has its image on the right.
- [x] Replace the "For Dummies" movie review screenshot with the redesigned app; add the installer and Power Platform diagrams; link movie review to `movie-review-sentiment`.
- [x] Drop Bootstrap, jQuery, Font Awesome and the Docker files (the site is on Cloudflare Pages now).
- [x] Alex reviews the preview and merges.
- [ ] Add the Daily Roar and Itinerary Generator demo links back once those demos are hosted again.

## Decisions
- Demo links for Daily Roar and Itinerary Generator are left out while those demos are offline, rather than linking to dead pages (2026-12-16).
- The site stays plain HTML/CSS/JS with no build step (2026-12-16).

## Log
- 2026-12-16: Rewrote the page on branch `refresh-2026`; checked it rendered at desktop and phone widths, light and dark.
- 2026-12-17: Alex asked to remove anything about job-search projects from the site; removed the "Agentic job pipeline" item from AI orchestration in practice (the only mention) and the PR description's reference to it.
- 2026-12-29: Alex asked for the AI work at AMS on the site; added it, and corrected the work locations (current AMS job remote, both ID Care jobs hybrid). The refresh PR was merged on 2026-12-17.
