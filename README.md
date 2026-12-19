# [marcusj.org](https://marcusj.org) Astro portfolio

*Yet another remake of my portfolio...*

The site is built with Astro. Shared terminal chrome and page content live in
`src/components/`, and portfolio pages are Markdown files in
`src/content/pages/`.

## Add a page

Create a Markdown file in `src/content/pages/`, for example
`src/content/pages/my-project.md`:

```md
---
title: My Project - marcusj.org
navLabel: my-project
icon: "🚀"
command: cat my-project.md
description: A short description for search engines.
order: 5
---

# My Project

Write page content with Markdown. The page is available at `/my-project/` and
is added to the terminal tab bar automatically.
```

The `title`, `navLabel`, `icon`, and `command` fields are required. `description`
and `order` are optional; pages without an order are listed after ordered pages.
Nested Markdown files become nested routes and their IDs are used in navigation.
Static files referenced from Markdown belong in `public/` and use root-relative
URLs such as `/images/project.png`.

## Hidden terminal

Type `help` and press Enter in the prompt at the bottom of a portfolio page to
open the hidden Alpine Linux terminal. The `/help/` page is omitted from the
navigation tabs; use its Back tab to return to the portfolio. It runs
[copy.sh/v86](https://github.com/copy/v86) with
[ghostty-web](https://github.com/coder/ghostty-web). The v86 runtime, BIOS, and
Alpine filesystem assets are stored in `public/v86/` and must be included in
static deployments. The VM restores a compatible saved snapshot automatically.
Save replaces all older snapshots, while Reset starts fresh without changing
the saved snapshot. Snapshots are compressed in browser IndexedDB for that
site; clearing the browser's site data removes them. On fresh boots, the VM
updates `/root/networking.sh` through v86's filesystem API; restored snapshots
rewrite it through the guest shell. The script reloads the VirtIO driver,
brings `eth0` up, and requests a DHCP lease. Run it with `sh /root/networking.sh`
or make it executable with `chmod +x /root/networking.sh`.
The VM uses v86's public WebSocket relay for networking; avoid entering
sensitive credentials in the guest.

## Run locally

Run these commands from `new-astro/`:

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Build the static site in `dist/` |
| `npm run preview` | Preview the production build |
