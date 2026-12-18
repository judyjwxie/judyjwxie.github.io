---
title: The energy implications of data centers
category: Notes
description: Understanding the energy and climate impact of data center expansions in the state of Georgia.
---

As an "elder Gen Z", it is hilarious to consider myself the last generation that went through schooling without AI. Now, discussions around AI and data centers are as ubiquitous as ever. Beyond the debate around whether AI will take over our [RAM](https://www.inc.com/jason-aten/sam-altman-would-like-your-ram-please/91429362) and ability to think, I am also interested in data centers from the perspective of emission outcomes, resource requirements, and community impact. My doctoral research group recently found that [AI could increase global CO<sub>2</sub> emissions by 11% by 2040](https://www.nature.com/articles/s41558-026-02793-9), which is a substantial amount as it already accounts for the emission savings it could bring. The story becomes even more extreme if we zoom in on how these impacts are distributed to different regions. For the Republic of Ireland, a country with carbon budget commitments, [all new electricity generation from wind since 2017 has been absorbed by growing data center demand](https://www.friendsoftheearth.ie/assets/files/pdf/data_centrres_and_the_carbon_budgets_-_prof_hannah_daly_dec_2024.pdf).  

I currently live in Atlanta, Georgia, where data centers are popping up everywhere. Although the state of Georgia doesn't have any legally binding climate target, I am curious about the energy and climate impact of the new fleet of data centers arriving in our state. What are we dealing with here?

## Growing electricity demand from data centers

The expansion of data center projects is undoubtedly impacting how utilities are planning for the future. Utilities are required to report their 10-year demand forecasts to the Federal Energy Regulatory Commission (FERC). Georgia Power, the largest electric utility company in our state, is expecting demand increases of 72% in 2030 and 96% in 2035 compared to 2025 levels (Figure 1). It is interesting to note that before 2023, the demand forecasts remained steady for a long time. Between 2006 and 2025, electricity demand grew by 0.21% annually, which is equivalent to 0.19 TWh per year. Nearly doubling our electricity demand in a decade sounds crazy for a system that hasn't changed much in two decades. How are we going to scale the electric utility as a whole, let alone electricity from renewable sources?

<figure class="plot-figure">
  <iframe
    src="{{ '/assets/plotly/data-center/GA_electricity_demand.html'}}"
    marginwidth="0" 
    marginheight="0"
    width="100%"
    height="450"
    style="border:none; background:transparent;"
    loading="lazy">
  </iframe>
  <figcaption>
    <strong>Figure 1.</strong> Historical electricity demand and 2006-2025 forecasts for Georgia Power. Light gray lines show forecasts prior to 2023 and red-hued lines show recent forecasts indicating substantial demand increase. Dashed guidelines compare 2030 and 2035 projected demand to 2025 demand. Data from FERC Form 714 compiled by PUDL and figure inspired by <a href="https://bipartisanpolicy.org/report/electricity-demand-growth-and-data-centers/">Koomey <i>et al.</i> 2025</a>. 
  </figcaption>
</figure>

Since July 2025, Georgia Power submitted requests to expand its capacity to the Georgia Public Service Commission (PSC). After rounds of hearings and reviews, in late December 2025, the [PSC agreed to the requests](https://psc.ga.gov/search/facts-document/?documentId=224953) to build 7 GW of new capacity and enter 3 GW of [Power Purchase Agreements](https://provost.gwu.edu/power-purchase-agreement-basics) at an estimated cost of $15 billion. For context, 1 GW of electricity capacity can power roughly [850 thousand US households](https://sternafuscata.github.io/power-calculator.html). This came as a surprise for activists and environmental organizations involved. Beyond expanding capacity on our grid, some data centers are building their own gas generators on site, but not without [permitting and environmental issues](https://www.selc.org/press-release/groups-alert-georgia-regulators-to-unpermitted-construction-of-pop-up-power-plant-data-center/). What does this expansion mean in the context of the existing electricity system? 

## Solar expansion absorbed by data centers
The past decade of electricity generating capacity growth in Georgia was marked by deployments of solar and some nuclear replacing an aging coal fleet (Figure 2). The solar boom was predated by a rapid adoption of natural gas from the early 2000s. While solar takes up 8% of the total electricity generation in 2025, natural gas remains the primary source (39%) followed by nuclear (35%). The Energy Information Administration (EIA) ranks Georgia 12th in the country by electricity system CO2 emissions in 2024. In the past two decades, however, the electricity system transition in Georgia [cut emissions by half](https://www.gatech.edu/news/2025/10/20/new-georgia-tech-report-shows-state-has-significantly-cut-emissions-amid-economic), which is progress in the right direction.  

<figure class="plot-figure">
  <iframe
    src="{{ '/assets/plotly/data-center/GA_electricity_profile.html'}}"
    marginwidth="0" 
    marginheight="0"
    width="100%"
    height="450"
    style="border:none; background:transparent;"
    loading="lazy">
  </iframe>
  <figcaption>
    <strong>Figure 2.</strong> Historical electricity capacity and generation by technology in Georgia. Use the buttons on the bottom to toggle between capacity and generation profiles. The capacity data covers 1903-2025 and the generation data covers 1990-2025. Scroll along the year axis to explore historical profiles. Data from the Energy Information Administration. 
  </figcaption>
</figure>