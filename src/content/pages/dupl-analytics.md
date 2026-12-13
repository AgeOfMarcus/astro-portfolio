---
title: dupl analytics - marcusj.org
navLabel: dupl-analytics
icon: "📈"
command: curl analytics.dupl.repl.co/legacy
description: Simple and non-invasive analytics - from scratch.
order: 3
---

# [dupl analytics](https://analytics.marcusj.org)

![Homepage Screenshot](/dupl-analytics/screenshot.png)

An easy to integrate, privacy respecting analytics engine. **GDPR compliant** and no cookie banner required. Hosted with Python (Flask) on Vercel, using Google Firestore as the database. **3.25 KB** analytics script with **no external dependencies** (sends a web request to *geolocation-db.com* to collect country info). 

> Built by myself and [Rafael Asmoucha](https://rafis.work/). 

## Development story

This is another project that began on Replit back when it was a platform for students and hobbyists to develop and launch passion projects. [Rafi (@rafrafraf)](https://rafis.work) and I decided we wanted to create a little analytics engine for our personal projects. We also decided that, like our other projects, it should be for the community just as much as it was for ourselves. We decided to make it as simple to use as possible:

* No account creation needed to start collecting analytics
* Simple and easy to read dashboard
* Add a single `<script>` tag to start collecting

We made the decision not to use cookies or collect any personal data - instead we gathered a mix of user-agent information and device info to build a fingerprint that can be used to **distinguish page views from unique visitors**. This also means sites that use [dupl analytics](https://analytics.marcusj.org) don't need cookie banners. And when GDPR legislation was put into effect, we didn't need to update anything as we were already compliant. 

The project initially was built with an sqlite3 database (*which was actually base64-encoded and stored in Replit's key-value DB for persistence*). I actually ended up writing a litle one-file library to let other users utilise my technique - it even split the base64 string into chunks to bypass the max char limit for each key-value pair. We made it work with just one table:

```
    ID INTEGER PRIMARY KEY AUTO_INCREMENT,
    Domain TEXT NOT NULL,
    Route TEXT NOT NULL,
    Timestamp INTEGER NOT NULL,
    Browser TEXT,
    Location TEXT,
    Device TEXT,
    Referrer TEXT
```

And some sql magic (`SELECT Timestamp, COUNT(ID) AS views, COUNT(CASE WHEN Domain != Referrer THEN 1 END) AS visits FROM hits WHERE Domain = :domain AND Timestamp BETWEEN :ts1 AND :ts2 GROUP BY Timestamp`).

I later migrated to a proper DB host (on a free tier) when I moved the project to Vercel. This eventually became a major bottleneck, so in December 2026 I rewrote the database logic and migrated to Google Firestore - a key-value (and always free) db. 