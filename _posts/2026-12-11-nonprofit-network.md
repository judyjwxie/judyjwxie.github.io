---
title: Exploring the environmental nonprofit landscape
category: Notes
description: Using IRS Form 990 data to understand networks and connections of environmental nonprofits.
---

Being on the job market for environmental nonprofit work post 2024 has been... an interesting experience to say the least. By “interesting”, I mean perhaps a bit soul-crushing. The job search process and subscriptions to various climate job boards have opened my eyes to many smaller research nonprofits and mission-driven grant makers that I had not heard about before. From a job seeker’s perspective, I thought it would be worthwhile to figure out more interesting organizations before their new job adverts are dropped into millions of people’s inboxes. From a researcher’s perspective, I am also curious to see what we can learn from visualizing the flow of grant money. Which organizations are the big players in the network? What issues are people interested in? How are organizations connected across issues? 

## Data

Turns out there are a lot of useful public data in the nonprofit sector, which is a (information) blessing and a (data processing) curse. I started my search from ProPublica Nonprofit Explorer, which provides well organized financial overviews from the IRS Form 990 filings. I made some attempts to download the .xml files directly from the IRS website, but that turned out to be way too tedious. Through a quick search in the academic literature, I found two additional data sources with processed 990 data: Foundation Center (now Candid) and the National Center for Charitable Statistics (NCCS). Candid provides social sector data for a fee, while NCCS provides publicly available datasets, so I chose to work with the latter. 

## The Broader Landscape

<iframe
  src="{{ '/assets/plotly/env_org_financial.html' }}"
  width="100%"
  height="500"
  style="border:none; color-scheme:normal; background:transparent;"
  loading="lazy">
</iframe>
