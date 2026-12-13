---
title: notes.marcusj.org - Marcus Weinberger
navLabel: notes
icon: "🗒️"
command: curl notes.marcusj.org/link/d83020601ecb45bcbb35fc272b9b8e0e
description: "An online text editor that supports the Markdown syntax."
order: 5
---

# [notes.marcusj.org](https://notes.marcusj.org)

![demo gif](https://i.imgur.com/Oybdtsp.gif)

A simple online note editor. Write notes in markdown or html. Stored in Google Firestore. Powered by [marked.js](https://github.com/markedjs/marked).

## Features
* Live preview as you edit
* Full markdown syntax
* Mix HTML **and** markdown (add `markdown="1"` to render markdown inside HTML)
* Create links to specific notes for sharing (**warning, script execution enabled**)

### Additional syntax

```
{{ date }} - current date
{{ time }} - current time
{{ js|yourcode }} - evaluate JS and show result in-place
{{ counter }} or {{ counter|text to display }} - embed a simple counter button, persistent number of clicks
```

**Markdown extras:**

```
MARKDOWN_EXTRAS = [
    'spoiler',
    'strike',
    'task_list',
    'fenced-code-blocks',
    'header-ids',
    'markdown-in-html',
    'target-blank-links',
    'tables',
    'footnotes',
]
```