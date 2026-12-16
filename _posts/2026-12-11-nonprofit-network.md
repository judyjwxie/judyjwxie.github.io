---
title: Exploring the environmental nonprofit landscape
category: Notes
description: Using IRS Form 990 data to understand networks and connections of environmental nonprofits.
---

I am looking to pivot into the environmental nonprofit sector from academia. The job search process and subscriptions to various climate job boards have opened my eyes to many smaller research nonprofits and mission-driven grant makers beyond the bigger organizations. I thought it would be worthwhile to figure out who the interesting players are out there, what they are interested in, and how everyone is connected.

The blog explores the environmental nonprofit landscape and grants for a subset of advocacy organizations. If you are extra interested in this topic, feel free to check out my [reflections](#reflections-and-future-ideas), the [data](#data) behind the analysis, or the [GitHub repository](https://github.com/judyjwxie/nonprofit-network).

## The environmental nonprofit landscape
As of 2024, there are 11,338 environmental nonprofits in the United States, which is just short of 2% of all nonprofits. These nonprofits received almost $6 billion grants from other nonprofits and private foundations, which is 1.84% of all grants received. As a point of comparison, the [Funding Trends report](https://www.climateworks.org/report/funding-trends-2026/) by Climateworks Foundation identified $11.7-18.4 billion climate mitigation funding from both foundations and individuals in 2024, exceeding the 2% threshold for the first time. Individual contributions made a big difference there. 

There is a huge range of organizations out there. While 99.6% of environmental nonprofits operate with less than $10 million of revenue, there are 24 organizations operating above that scale (Figure 1). The largest organization by revenue is New Venture Fund, followed by Environmental Defense Fund. The largest organization by employee count is Great Hearts America – Texas, which is interestingly a K-12 charter school somehow assigned in the environmental category. The top five subgroup categories by revenue were identified as (1) Natural Resources Conservation and Protection, (2) Environmental Education and Outdoor Survival Programs, (3) Water Resource, Wetlands Conservation and Management, (4) Land Resources Conservation, and (5) Alliance/Advocacy Organizations. Hover on a circle in Figure 1 to explore the environmental nonprofits that you might know. 

<figure class="plot-figure">
  <iframe
    src="{{ '/assets/plotly/nonprofit-network/env_org_financial.html'}}"
    marginwidth="0" 
    marginheight="0"
    width="100%"
    height="450"
    style="border:none; background:transparent;"
    loading="lazy">
  </iframe>
  <figcaption>
    <strong>Figure 1.</strong> Environmental nonprofits by revenue and expenses in 2024. The colors represent the nonprofit categories, which is specified for top five categories or gray for others. The circle sizes represent the number of employees. 
  </figcaption>
</figure>

## Unrestricted grants to advocacy groups
Admittedly, the full set of environmental nonprofits and the money flowing across them can be difficult to parse and understand. I decided to focus on Alliance/Advocacy Organizations since I am a bit more familiar with what they do. In 2024, 2964 individual grants with a total of $833 million were transferred from 700 grant makers (162 nonprofit categories) to 328 environmental advocacy organizations. Focusing on the top 10 advocacy groups by revenue, we can still identify 249 grant makers from 62 nonprofit categories. These top advocacy groups were primarily funded by philanthropies, capacity building organizations, and other environmental nonprofits (Figure 2). Most of these advocacy groups have diversified funding sources, while Sierra Club was funded primarily by the Sierra Club Foundation (94.6%). The Sierra Club Foundation most likely has a diversified funder profile, but it is interesting to notice the different fundraising mechanisms. Among the top advocacy groups, Environmental Defense Fund and Natural Resource Defense Council also at times serve the grant maker role for other organizations. 

<figure class="plot-figure">
  <iframe
    src="{{ '/assets/plotly/nonprofit-network/sankey_advocacy.html'}}"
    marginwidth="0" 
    marginheight="0"
    style="width:100%; height:620px; border:none; overflow:hidden; background:transparent;"
    loading="lazy">
  </iframe>
  <figcaption>
    <strong>Figure 2.</strong> The flow of grants to environmental advocacy groups. The nodes represent major nonprofit categories (left) and top ten environmental advocacy groups (right). The edges represent the amount of grants given. 
  </figcaption>
</figure>

Based on the purposes reported to the Internal Revenue Service, most grants were described by terms like "general support", "exempt purpose", or "operating support". One potential interpretation is that perhaps funders for advocacy groups are providing unrestricted support, trusting the recipients to conduct work that best fits their organizational goals. For example, the $81.5 million from Fidelity Investments Charitable Gift Fund to Environmental Defense Fund likely reflects the programmatic expertise of the grantee. Alternatively, many nonprofits may not describe grant purposes with details when they file taxes. Some organizations like Climateworks Foundation provide more detailed specificity, while most others don't.

## Reflections and future ideas
I learned a lot about the environmental nonprofit sector and the publicly available datasets out there. I am also left with many lingering ideas on my next explorations on this topic. With the data I have already collected, it would be interesting to evaluate some environmental nonprofits individually, to complement insights on the entire cohort . Similar to the snowball method in literature review, if I am interested in what Environmental Defense Fund does, I could identify similar nonprofits based on what other organizations their funders support. I would also like to look for alternative data sources to understand more specific topics that funders are interested in. 

With the political landscape post-2024, I would be curious to explore how environmental nonprofits and their funders have changed over time. Anecdotally, I have heard both sides of the opinion around whether philanthropies are picking up the slack for government funders. Since 2024 tax data are the most recent complete records at the time of writing, perhaps changes around 2016 could also lend some analogies. Along those lines, one could compare environmental nonprofits by how diversified their funding sources are to estimate the political uncertainties to which they may be exposed. 

## Data 
It turns out there are a lot of useful public data in the nonprofit sector, which is a (information) blessing and a (data processing) curse. I started my search from ProPublica Nonprofit Explorer, which provides well organized financial overviews from the IRS Form 990 filings. I made some attempts to download the .xml files directly from the IRS website, but that turned out to be way too tedious. Through a quick search in the [academic literature](http://link.springer.com/10.1007/s10584-013-1018-7), I found two additional data sources with processed 990 data: Foundation Center (now Candid) and the National Center for Charitable Statistics (NCCS). NCCS compiles [990 forms]((https://nccs.urban.org/nccs/datasets/efile/)), including the standard 990 and 990-EZ, and the private foundation 990-PF, into publicly available datasets. The datasets include standard organization-level data such as revenue, expenses, or numbers of employees, and grant-level data including amounts and stated purposes.  

I learned that the definition of environmental nonprofits is more complicated than what I imagined. The [National Taxonomy of Exempt Entities](https://nccs.urban.org/nccs/datasets/ntee/) (NTEE) is a classification system developed by the IRS and the NCCS and commonly used by nonprofit researchers. Under the NTEE categorization, the purposes of environmental organizations (C) can range from advocacy (C01) to garden clubs (C42). Some well-known organizations that I would personally define as environmental nonprofits can be allocated into other categories. For example, World Resources Institute is categorized in Research Institutes and Public Policy Analysis for International Affairs (Q05). Climateworks Foundation, on the other hand, is categorized in Fund Raising and Fund Distribution for Science and Technology (U12). Nonetheless, many environmental nonprofits, like Environmental Defense Fund, are classified in Category C as expected. 