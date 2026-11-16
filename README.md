# Daylight Overlap Planner

Compare local daytime windows across two time zones over a UTC date and find their overlap.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/daylight-overlap-planner/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

Select a UTC date and two local time windows in 15-minute increments. The browser's IANA time-zone rules handle ordinary daylight-saving changes. A window with equal start and end has zero length.

## Verify

Run the following command with Node.js 22 or newer.

    node --test
