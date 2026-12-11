# Daylight Overlap Planner

Compare local daytime windows across two time zones over a UTC date and find their overlap.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/daylight-overlap-planner/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

Select a UTC date and two local time windows to the minute. Overlap ranges show their UTC times and the date, clock time, and UTC offset in both selected zones. The browser's IANA rules account for missing and repeated hours during daylight-saving changes. Equal start and end times produce a zero-length window. Historical offsets are displayed at minute resolution.

## Verify

Run the following command with Node.js 22 or newer.

    node --test
