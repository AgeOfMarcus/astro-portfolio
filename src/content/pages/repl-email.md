---
title: repl.email - marcusj.org
navLabel: repl.email
icon: "📧"
command: cat project_info.txt
description: The story and features of repl.email, a free email service for Replit users.
order: 2
---

# [repl.email](https://repl.email) - a fully fledged, free email service for Replit users

Repl.email was great while it lasted, but sadly is no longer in service. Replit has changed a lot since this project was created, and this already was becoming too hard to maintain as it was.

[Check out the repl.email noticeboard here!](https://notes.marcusj.org/link/repl.email)

![repl.email demo](https://i.imgur.com/qIoIVJt.gif)

## Development story

I [started work on repl.email](https://notes.marcusj.org/link/blog#replemail) late 2020. My goal was to host my own email service - like gmail. However, in order to host this on [replit](https://repl.email/__repl), I had to think outside the box. Replit only allows you to open a single port for hosting a webserver, so I found two third-party services that I would use to make this work.

### SendGrid

By taking advantage of their free API, I can link my account to the domain I own, and send emails out to anyone, anywhere. They also support additional features such as scheduled delivery up to 72 hours in advance, which I incorporated into repl.email.

### ImprovMX

Yet another free service, ImprovMX lets me forward all emails sent to my domain (repl.email) to a set of mailboxes. For the mailbox I used Gmail, and sorted emails into individual inboxes.

## Features

- Live markdown editor
- Save emails as drafts to continue editing later
- Schedule email delivery up to 72 hours
- Feature-wide API access
- Login via QR code or Replit
- Attach files
- Flag emails as important/unread and pin emails
- Read receipts
