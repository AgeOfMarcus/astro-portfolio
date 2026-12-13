---
title: i.marcusj.org - Image Hosting Service
navLabel: i.marcusj.org
icon: "🖼️"
command: cat project.md
description: A simple, anonymous, and free image hosting service.
order: 4
---

# [i.marcusj.org](https://i.marcusj.org) - a simple, anonymous, and free image hosting service

![i.marcusj.org interface](/i-marcusj-org/img.png)

This was one of my first projects to use Google Firebase. Images are stored in Google Firestore. Some of the key features include:

- Image deletion
- Images can be linked from external sources
- Open API

## [API docs](https://i.marcusj.org/api/docs)

*Alternatively, check out [the Python client library - `imj`](https://pypi.org/project/imj/)*

```python
import imj

res = imj.upload_file("Pictures\\widepeepohappy.png")
print(
    res.viewer, # viewer url
    res.image, # image url
    res.shorten(), # shortened url
)

# you can upload raw data with imj.upload(bytedata)
```
