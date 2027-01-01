# Mkulima — Product Direction

**Status:** Proposed product direction from founder discussion; concept requires validation and product discovery  
**Parent:** Thamana Solutions  
**Category:** Agriculture / market coordination / decision-support platform  
**Important:** Mkulima is a product in definition, not a finished or generally available service. This document captures the current direction without presenting exploratory features as approved implementation.

## 1. Product vision

Mkulima is intended to connect smallholder farmers with buyers by improving visibility into expected agricultural production.

Its proposed differentiator is a data-driven agricultural model that estimates likely yield or harvest availability and uses those estimates to alert prospective buyers ahead of harvest. The aim is to reduce the information gap between farmers who expect to have produce and buyers who need to plan sourcing.

In simple terms:

**Help farmers make their expected harvest visible to the market, and help buyers anticipate where and when produce may become available.**

The ambition is not merely to create another farmer directory or marketplace. The distinctive product idea is to use agricultural and production data to make future supply more visible and useful for market coordination.

## 2. The problem hypothesis

The product is based on several hypotheses that must be tested in the field:

- Smallholder farmers may have difficulty finding reliable buyers before produce is ready.
- Buyers and aggregators may have difficulty forecasting the quantity, quality, location, and timing of upcoming supply from dispersed small farms.
- Market participants may make sourcing decisions with incomplete or late information.
- Cooperatives and farmer groups may hold useful production information but lack a practical way to consolidate and communicate it.
- Better estimates of upcoming harvests could help buyers plan procurement, transport, storage, processing, and sales.

These are problem hypotheses, not claims that every farmer or buyer experiences the same difficulty. Interviews and pilot data must establish which problems are real, frequent, and commercially important.

## 3. Core participants and roles

### Smallholder farmers
Potentially provide farm and crop information, production updates, and harvest estimates. They should receive clear value in return, such as buyer visibility, better market coordination, or access to relevant information.

### Cooperatives and farmer organisations
Potentially aggregate farmer participation and production information, verify membership or records, coordinate collection, and act as trusted operational partners. A cooperative may also be a customer or institutional user.

### Buyers and produce aggregators
Potentially specify the produce they seek, preferred locations, quality requirements, volumes, and procurement windows. They may receive alerts when relevant expected supply is identified.

### Other possible participants
Processors, distributors, transporters, agricultural service providers, and input suppliers may become relevant as the product matures. They are not assumed to be part of the initial release.

## 4. Proposed core workflow

The following is a conceptual workflow, not a confirmed feature specification:

1. **Farmer or group onboarding:** Capture a farmer's basic profile, farm location at an appropriate level of precision, and relevant crop information.
2. **Production data capture:** Record crop type or variety, planting date or season, cultivated area, production practices, and other inputs that are shown to improve estimates.
3. **Estimate expected harvest:** Use a suitable agricultural model to estimate likely yield and an expected harvest window. Estimates should include uncertainty or confidence ranges where the data supports them.
4. **Update and refine:** Allow farmers or authorised cooperative representatives to submit observations and update crop status as the season progresses.
5. **Buyer preferences:** Capture buyer requirements such as crop, location, expected quantity, quality or grade, and purchasing timeframe.
6. **Match and alert:** Notify relevant buyers when estimated supply appears to match their requirements and procurement window.
7. **Connection and coordination:** Enable the buyer and farmer, cooperative, or authorised representative to express interest and coordinate next steps.
8. **Outcome feedback:** Where practical, capture actual harvested and sold quantities so estimates and future matching can improve.

The initial product may implement only a subset of this workflow. The first release should be selected after field discovery and technical feasibility assessment.

## 5. Yield estimation: data and model considerations

The proposed model must not be treated as a generic AI prediction feature. Agricultural yield estimation is crop-, location-, season-, and context-dependent. A credible model needs suitable data and field validation.

Potential data inputs to investigate include:

- Crop type and variety.
- Farm or plot area and planting density.
- Planting date and expected crop calendar.
- Location and agroecological conditions.
- Historical yields, where trustworthy records exist.
- Soil characteristics, where available and relevant.
- Rainfall and weather observations or forecasts.
- Irrigation and water availability.
- Input use and farming practices.
- Crop condition observations during the growing season.
- Pest, disease, or other reported production shocks.

Not all inputs will be available, reliable, or affordable to collect. The first model should use the smallest defensible set of inputs for a selected crop and geography, rather than attempting to predict every crop everywhere.

### Model requirements
- Start with a clearly defined crop, geography, and production context.
- Establish a baseline using agronomic knowledge and available historical or field data.
- Record data provenance, date, units, missing values, and quality.
- Compare estimates with actual harvested quantities.
- Measure error and bias across farms and relevant subgroups.
- Recalibrate as more reliable local data becomes available.
- Show ranges or confidence levels rather than false precision.
- Make clear that estimates are uncertain and can change with weather, pests, disease, and farm management.

A prediction should never be presented as a guaranteed harvest, guaranteed supply, or guaranteed sale.

## 6. Buyer alerts and matching

The buyer-alert concept should prioritise relevance and trust over notification volume.

Potential matching dimensions:
- Crop and variety.
- Expected harvest window.
- Estimated quantity and uncertainty.
- Geographic area and feasible collection radius.
- Quality or grade, where verified or clearly identified as farmer-reported.
- Buyer volume requirements.
- Procurement frequency and timing.

An alert should distinguish between:
- Farmer-reported information.
- Cooperative-verified information.
- Model-estimated information.
- Independently verified or measured information.

This distinction is essential. Buyers must understand whether a quantity is a prediction, a farmer's claim, a cooperative record, or an actual measured harvest.

## 7. The value proposition to validate

### For farmers
- Make upcoming produce visible to potential buyers.
- Improve the chance of connecting with relevant demand before harvest.
- Potentially improve planning and market coordination.
- Reduce the effort required to communicate availability to multiple buyers.

Do not promise higher prices, guaranteed buyers, or guaranteed sales.

### For cooperatives
- Consolidate and communicate member production outlooks.
- Improve visibility into expected collection volumes and timing.
- Support planning for collection, aggregation, and buyer engagement.
- Potentially strengthen coordination between members and buyers.

### For buyers
- Receive earlier signals about expected supply.
- Plan sourcing, transport, storage, processing, and procurement.
- Discover relevant farmer groups or cooperatives.
- Reduce uncertainty in sourcing, subject to the accuracy of available data.

## 8. Relationship to individual farmer and cooperative needs

Mkulima's platform vision must not cause Thamana to neglect immediate operational problems.

Thamana should pursue two complementary tracks:

### Track A — Practical customer solutions now
Work directly with farmers, cooperatives, and agricultural businesses to understand and solve specific problems that fit Thamana's existing capabilities: websites, scoped simple automation, supported integrations, consultation, and hardware maintenance.

Examples to investigate include member records, collection records, administrative workflows, communications, and digital presence. These are possible project areas, not pre-approved products.

### Track B — Mkulima as a longer-term platform
Use customer discovery and appropriately consented, reliable field data to validate the farmer-to-buyer coordination model and develop the yield-estimation and buyer-alert capability.

Individual service engagements should not automatically be forced into Mkulima. Conversely, repeated problems discovered through those engagements may inform Mkulima's roadmap if they fit its purpose.

Keep client data separate from product datasets unless the client and relevant individuals have been properly informed and an appropriate lawful basis, permissions, and safeguards are in place.

## 9. First validation questions

### Farmer discovery
- How do farmers currently identify and secure buyers?
- At what point before harvest do they know likely quantity and timing?
- What information can they realistically record and update?
- What causes the largest loss, delay, or uncertainty when selling produce?
- Would they share production data, with whom, and under what conditions?
- What would make participation worthwhile and affordable?

### Cooperative discovery
- Do cooperatives collect member crop, acreage, planting, or production estimates today?
- How are collection volumes forecast and communicated to buyers?
- Which records are reliable enough to use?
- Who would administer the platform and verify updates?
- What would the cooperative pay for, and what would members expect to access?

### Buyer discovery
- How do buyers currently source from smallholder farmers?
- How early do they need supply visibility to plan procurement?
- Which crops, locations, volumes, quality attributes, and time windows matter?
- What level of estimate accuracy is useful?
- What evidence would make a buyer trust an alert?
- Would buyers pay for access, sourcing services, or another model?

## 10. Principal risks and design constraints

- **Prediction quality:** Poor estimates can damage farmer and buyer trust. Start narrow and validate against actual harvests.
- **Data availability:** Smallholder production data may be incomplete, inconsistent, or expensive to collect.
- **Weather and biological uncertainty:** Yield can change materially during a growing season.
- **Farmer participation:** Data entry must be proportionate to the value received and accessible under real connectivity conditions.
- **Buyer trust:** Estimated, reported, and verified supply must never be conflated.
- **Market coordination:** A match or alert does not guarantee agreement, payment, transport, quality, or completed trade.
- **Inclusion:** Avoid designing only for smartphone users or assuming all farmers have stable internet access.
- **Privacy and security:** Farm, location, identity, production, and commercial data need clear purpose, access controls, retention rules, and safeguards.
- **Operational responsibility:** Define who supports farmers, verifies records, resolves disputes, and handles inaccurate information.
- **Business model:** Determine who pays and for what only after value and willingness to pay are validated.

Offline-first or USSD access, digital payments, agricultural information, and broader service discovery have appeared in earlier exploratory Mkulima discussions. They are not confirmed requirements for this product direction and should not be included in the initial scope without renewed validation.

## 11. Recommended discovery-to-product sequence

1. Select one or two crops and a bounded geography where Thamana can reach farmers, cooperatives, and buyers.
2. Interview all three participant groups; map the current sourcing and selling process.
3. Identify whether the core bottleneck is supply visibility, buyer discovery, aggregation, forecasting, or another issue.
4. Establish what production data is already collected and who can lawfully share it.
5. Test a manual or low-technology harvest-intelligence pilot before building a complex platform.
6. Compare estimates with actual harvest outcomes and record errors.
7. Test whether buyers find the alerts useful enough to act on.
8. Define a minimum viable product only after the workflow and value are evidenced.

## 11. Accessible agricultural regions and crop hypotheses

The founder reports potential access to farms ranging from small to large across the following areas. This is an important starting advantage for field discovery, but access should not be confused with confirmed pilot participation, representative data, or buyer demand.

### Rift Valley

Potential access spans smallholder through larger farms. Initial crop interests identified are:
- Maize.
- Beans.
- Potatoes.

These crops should not be treated as one interchangeable forecasting problem. Each has different crop calendars, agronomic variables, harvest practices, storage characteristics, buyer markets, and data requirements. The first pilot should select a specific crop and bounded production area.

### Eldoret and surrounding areas

The initial crop emphasis is maize. This may offer a practical place to investigate a focused maize supply-forecasting workflow, subject to confirming farm access, planting and harvest calendars, production records, and buyers who need advance supply visibility.

Eldoret sits within the broader Rift Valley agricultural context, so the team should avoid counting the two as wholly separate data populations without defining the actual counties, sub-counties, and production zones involved.

### Central Kenya

Potential access includes tea-growing areas and producers of export-oriented food crops. The exact crops, counties, value chains, and accessible farmer groups still need to be identified. Do not assume all export-oriented horticultural crops share the same production model or buyer requirements.

Tea may require a different market and operational model from fresh horticultural produce. For example, the relevant buyer or institutional participant may be a factory, cooperative, processor, exporter, or aggregator rather than an individual wholesale buyer. This needs discovery before including tea in the same marketplace workflow.

### Implications for pilot design

- Treat the regions as potential field-access networks, not yet confirmed pilot sites.
- Map access at county/sub-county level and identify the specific farms, farmer groups, cooperatives, and buyers willing to participate.
- Record farm scale separately: smallholder, medium-scale, and larger commercial farms may provide different data quality, production patterns, and onboarding needs.
- Keep the initial Mkulima target centred on smallholder farmers, while considering larger farms as possible supply participants, comparison cases, or anchor partners only where the product model supports this.
- Select one crop and one bounded geography for the first forecasting experiment. Do not launch a single generic model for maize, beans, potatoes, tea, and horticultural crops.
- Confirm the buyer side before building alerts: identify actual buyers, their required volumes, grades, locations, procurement lead times, and willingness to act on estimates.
- Establish a data collection protocol and compare forecast quantities with actual harvests before presenting estimates as useful buyer intelligence.

## 12. Recommended pilot selection logic

The best first pilot is not automatically the crop with the largest acreage or the region with the most farms. Score each crop-region combination against:

1. **Field access:** Can the team reach enough farmers and obtain permission to collect consistent data?
2. **Buyer access:** Can the team reach real buyers for that crop and geography?
3. **Data readiness:** Are planting dates, acreage, crop varieties, historical harvests, and actual yields available or collectable?
4. **Forecasting feasibility:** Is there a defensible method and relevant agronomic expertise to estimate yield?
5. **Market timing:** Do buyers need advance visibility early enough for an alert to change procurement decisions?
6. **Aggregation:** Can supply from individual farms be consolidated into quantities that matter to buyers?
7. **Operational feasibility:** Can field updates, verification, connectivity, and support be managed with current resources?

A crop-region combination with accessible farmers, usable data, and committed buyers is a better starting point than a broad national scope.

## 13. Decisions still open

- First pilot crop and bounded geography.
- Counties/sub-counties and specific farmer groups or cooperatives accessible in each region.
- Whether larger farms participate in the first pilot and in what role.
- Exact Central Kenya export-oriented crops and relevant value-chain buyers.

## 14. Decisions still open

- Initial crop(s) and geographic pilot area.
- First farmer and cooperative profiles.
- Initial buyer categories and procurement needs.
- Data sources and practical data-collection method.
- Yield-estimation method and validation partner or expertise.
- First release workflow and feature boundary.
- Whether matching is direct, cooperative-mediated, or both.
- Farmer, cooperative, and buyer onboarding responsibilities.
- Trust, verification, privacy, and consent model.
- Revenue and incentive model.
- Connectivity strategy, including whether offline-first or USSD is necessary.
- Product ownership, operations, and support capacity.

## 13. Product positioning — working statement

**Mkulima aims to connect smallholder farmers with buyers by turning farm and production data into clearer visibility of expected harvests, helping farmers communicate upcoming supply and helping buyers anticipate and plan for it.**

This is a working product statement. It should be revised after field validation, not treated as a proven market claim.


## 15. Buyer-side discovery: traders, millers, and supply scarcity

The founder reports that Thamana's current buyer-side access is primarily through **traders and millers**. Their sourcing behaviour is not uniform:

- Some buyers purchase directly from individual farmers.
- Millers may source from individual farmers, but also search across the country for maize in bulk when local or nearby supply is insufficient.
- Buyers can face quantity shortfalls. The founder identifies the current season's scarce rains and anticipated maize scarcity as an example; the expectation of substantial price increases is a market concern to investigate, not a verified price forecast.

This makes buyer discovery more specific than simply asking whether buyers want to meet farmers. Mkulima needs to understand how buyers assemble enough volume, how they respond when expected supply is short, and what information would change their sourcing decisions.

### What the supply-visibility proposition could improve

Credible, regularly updated expected-yield information may help:

- Show buyers where maize is likely to be available, in what approximate quantities, and within what harvest window.
- Identify fragmented supply across several farms or farmer groups that could potentially be aggregated.
- Reduce time and cost spent searching for supply, making repeated calls, travelling to check availability, or pursuing sources that cannot meet the required quantity.
- Help traders and millers plan procurement, transport, storage, processing capacity, and sourcing from alternative locations earlier.
- Give farmers and cooperatives a clearer route to buyers who have a relevant requirement, potentially reducing dependence on informal discovery channels.

These are potential benefits to test, not guaranteed outcomes. Better information cannot create maize where drought or other conditions have reduced production. It cannot by itself prevent scarcity or price increases, guarantee a buyer, ensure a farmer's produce meets a miller's specification, or eliminate transport and aggregation costs.

### Distinguish trader and miller requirements

**Traders** may prioritise:
- Available quantity and how quickly it can be assembled.
- Farm or aggregation location and transport access.
- Expected harvest or readiness date.
- Indicative price and room for negotiation.
- Variety, condition, and buyer-specific quality expectations.
- Whether the supply is from one farm, multiple farmers, or a cooperative.

**Millers** may prioritise:
- Reliable bulk volumes and continuity of supply.
- Maize quality, moisture content, grain condition, and relevant grading or acceptance criteria.
- Delivery location, schedule, and ability to meet procurement requirements.
- Traceability or confidence in the source and reported quantity.
- Whether supply can be consolidated to meet a minimum consignment.
- Price, payment terms, and the cost of sourcing from distant regions.

These are discovery prompts, not assumed universal requirements. Interview each buyer and record their actual procurement criteria.

### Map the real procurement process

For each trader or miller interviewed, document:

1. Where they normally source maize and the proportion sourced directly from farmers, cooperatives, traders, or other aggregators.
2. How they discover individual farmers and available bulk quantities today.
3. The minimum quantity that makes a sourcing trip or transaction worthwhile.
4. What happens when a source cannot provide the promised quantity.
5. How far they search when local supply is insufficient, and what additional transport or coordination costs arise.
6. How early they would use an expected-harvest estimate and what accuracy or evidence they would require.
7. Which quality checks are performed before purchase and who bears the cost if produce fails acceptance.
8. Whether they would act on a forecast by contacting a farmer, reserving supply, arranging aggregation, or planning a trip.
9. What information they would pay for, and what they consider basic sourcing information that should be free.

### Direct farmer-to-buyer connection versus aggregation

Direct connection is a useful goal, but it should not be treated as the only or always-best transaction structure. An individual smallholder may not have enough produce to meet a trader's or miller's bulk requirement. Aggregation through a cooperative, farmer group, or trusted local intermediary may therefore be essential.

Mkulima should support discovery of individual supply while making the combined available quantity visible where aggregation is feasible. Any aggregated estimate must show its source farms or groups, the status of each contribution, and whether quantities are merely forecast, farmer-reported, cooperative-verified, or physically confirmed. The platform should not add uncertain estimates together and present the total as committed stock.

The product should also avoid assuming that an alert equals a completed trade. Quality assessment, price negotiation, payment, transport, collection, and dispute handling remain real-world steps that need clear responsibility.

### Initial buyer-side hypothesis to test around maize

Given the reported access to maize-growing areas around Eldoret and wider Rift Valley, and the current relationships with traders and millers, a **maize procurement discovery study** is a plausible first investigation. It is not yet a decision to launch the first pilot there.

The study should compare:
- Traders who buy directly from individual farmers.
- Traders who aggregate from multiple farmers or intermediaries.
- Millers who procure from farmers and local networks.
- Millers who search nationally for bulk supply when nearby quantities are inadequate.

The key test is whether credible forward-looking supply information changes buyer behaviour: does it help them find viable quantities earlier, reduce wasted sourcing effort, improve aggregation, or plan procurement better? If it does not change a decision or reduce a measurable cost, the forecast may be interesting but not commercially valuable.

### Evidence required before making market claims

For the current season's scarcity and expected price movement, collect dated evidence from multiple independent traders, millers, farmer groups, and relevant market sources. Record the crop, grade, location, date, quoted price, volume available, and whether the figure is an offer, completed transaction, or estimate. Do not publish a general claim that prices will rise sharply based only on informal expectations.

For the Mkulima pilot, compare forecast supply with actual harvested and saleable quantities, not just planted acreage or farmer optimism. Track buyer actions and sourcing costs alongside model accuracy. This will show whether Mkulima creates operational value even in seasons when supply is constrained.
