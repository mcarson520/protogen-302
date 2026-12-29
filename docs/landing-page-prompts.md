# Matchita landing page: VS Code prompt plan (Dec 29)

Design: https://claude.ai/artifact/EMRf6hyy9NPFPC6AguTNWr

## How to use this
1. Keep your photos in `public/images` with the names they have now. Prompt 2 connects each file to its spot (see the photo table below).
2. Paste one prompt at a time, in order. After each one, look at the page, ask for tweaks, then commit with the message at the end of the prompt.
3. For the closest match, attach a picture of that section with the prompt. Take a screenshot of the design, or use Share > Export on the canvas.
4. If a result drifts, say: "Compare this with the attached picture and list every difference in color, size, spacing and layout, then fix them."

| # | Prompt | What you'll see when it works |
|---|---|---|
| 1 | Colors, type and rules | Little changes yet. The groundwork is in place |
| 2 | Building blocks | Little changes yet. Reusable color block, photo and big number |
| 3 | Nav, hero, stat band | New top of page |
| 4 | The question | Shop chart in its new block |
| 5 | What people buy, pairing, bakery | Split photo, pink "6 in 10", mango "45%" |
| 6 | Seasons | Tappable month strip |
| 7 | Viral video, posts that stick | Dark green block, dot chart |
| 8 | Is matcha a phase? | Matcha green block, 46% vs. 11% |
| 9 | Shops and costs | Mirrored bars, crossing lines |
| 10 | Where next | Bubble map and working sliders |
| 11 | Plan, watch list, footer | Ending |
| 12 | Extra interactions | Clickable posts, toggle, map layers |
| 13 | Phone and accessibility check | Passes at every size |
| 14 | Clean up and real photos | Old layout gone, photos in |

### Your photos

| Spot | Nickname in the prompts | Your file |
|---|---|---|
| Hero | hero | `match hero v2.jpeg` |
| What people buy | brisa | `matcha_glass.jpeg` |
| The pairing | pairing | `matcha + pastry.jpeg` |
| Bakery | bakery-case | `pastries.jpeg` |
| Seasons | seasons | `matcha_varietes.jpeg` |
| Viral video | ube-nube | `matcha_ube.jpeg` |
| Posts that stick | pastelito-verde | `pastry.jpeg` |
| Is matcha a phase? | whisk | `matcha_made.jpeg` |
| Where next | new-shop | `cafe exterior.jpeg` |
| Plan, "Next" card | retail | `retail.jpeg` |
| Plan, "Later" card | hojicha | `coffee.jpeg` |

`matcha hero.jpeg` is a spare, so the page doesn't use it.

**Short on time?** Do 1 to 11, then 13. Prompt 12 adds interactions your brief promises, so skip it only if you must.

---

## Prompt 1: Colors, type and rules

```
We are redesigning the Story page as an editorial landing page made of full-width color blocks. First, look through the project and tell me in plain language: which file is the Story page, which components it uses, where the data files are, and where colors and fonts are set. Keep the stack (Vue 3, TypeScript, Vuetify 3, Chart.js), the password middleware, the routes and the opening shop chart's behavior.

Then set up the design foundation. Don't change the layout yet.

1. Create src/styles/tokens.css with these CSS variables and import it globally:
--forest #2F4A2A; --deep #22371F; --leaf #517545; --matcha #B9CF9A; --pale #E4EDD3; --cream #FAF6EC; --sand #E6DDCF; --guava #F5B5A8; --mango #F8C765; --brick #B23A2A; --brick-dark #8F2A1C; --body #4A5A45; --line #75806B; --white #FFFFFF.
Shop colors, bottom to top: --shop-1 #22371F; --shop-2 #3A5932; --shop-3 #517545; --shop-4 #678E57; --shop-5 #789A62.
Match the Vuetify theme to these.

2. Type: Fraunces for headlines and big numbers, DM Sans for everything else (also inside charts and buttons).
- Section headline: 700, clamp(36px, 4.6vw, 64px), line-height 1.06, letter-spacing -0.015em, max width about 17 characters, text-wrap: balance.
- Big number: 700, clamp(96px, 14vw, 208px), line-height 0.9, letter-spacing -0.04em.
- Body: 18px, line-height 1.6, max width 52 characters. Chart text: never below 13px.

3. Text color pairs that pass WCAG AA. Use only these:
- On cream, white or pale: forest or body. On cream, brick is also allowed.
- On matcha, guava, mango or sand: deep. On matcha and mango, brick-dark is also allowed.
- On forest: white or matcha. On deep: white or guava.
- Never: white on matcha, guava or mango; matcha on white or cream; brick on guava.
- Any graph shape needs at least 3:1 against what is behind it. Pale shapes get a 1.5 to 2px deep outline.

4. Keyboard focus, everywhere: outline 3px solid var(--deep), offset 2px, plus box-shadow 0 0 0 7px #fff so it shows on any color.

5. Add these rules to CLAUDE.md (or the AI instructions file we have), and note the redesign in docs/decisions.md if it exists.

Commit: "Add landing page color, type and accessibility foundations"
```

## Prompt 2: Building blocks

```
Create these reusable pieces. Don't put them on the page yet.

1. ColorBlock.vue: a full-width <section> with props id and background (a token name). Padding: clamp(56px, 7vw, 104px) top and bottom, clamp(20px, 5.5vw, 80px) left and right. Inner content max width 1280px, centered. Square corners, no shadow, no border. A "split" option removes the padding and shows two halves edge to edge (one photo, one content) that stack when each half would be under about 420px wide.

2. src/data/photos.ts: the one place that connects each photo spot to a file in public/images. Use these exact file names, including spaces, the plus sign, and the spelling "match" and "varietes". Don't rename the files.
key | file | object-position | alt
hero | match hero v2.jpeg | 70% 50% | Iced matcha latte beside a matcha croissant on a sunny counter
brisa | matcha_glass.jpeg | 50% 60% | The Brisa, a tall iced matcha latte
pairing | matcha + pastry.jpeg | 55% 50% | A hand reaching for a pastry next to an iced matcha, seen from above
bakery-case | pastries.jpeg | 50% 60% | A bakery case filled with matcha pastries
seasons | matcha_varietes.jpeg | 50% 75% | Three matcha drinks in a row: one hot, one iced with mango, one iced with strawberry
ube-nube | matcha_ube.jpeg | 50% 60% | The Ube Nube, an iced drink with purple ube, green matcha and a cloud of white foam
pastelito-verde | pastry.jpeg | 50% 60% | A flaky pastry cut open to show its guava filling
whisk | matcha_made.jpeg | 50% 50% | Matcha being whisked in a wide ceramic bowl
new-shop | cafe exterior.jpeg | 50% 50% | A small cafe with a green awning on a leafy street
retail | retail.jpeg | 50% 50% | A green tea tin, a bamboo whisk and scoop, and an open gift box on pale wood
hojicha | coffee.jpeg | 50% 55% | A roasted hojicha latte in a ceramic cup beside a bowl of tea leaves
Look at each photo if you can, and correct the alt text or position if it doesn't match. Encode file names when building the web address (encodeURIComponent on the file name), because spaces and "+" can break links.

3. StoryPhoto.vue: takes a photo key and "eager" as props, and gets the file, position and alt text from photos.ts. Fills its container with object-fit: cover. Lazy-load unless eager. Include width and height or an aspect ratio so the page doesn't jump. No caption or label on the photo.

4. BigStat.vue: props value, label, color, size. Fraunces big number with a DM Sans label under it.

When done, check that every file listed in photos.ts loads in the browser, and list any that don't.

Commit: "Add color block, photo and big stat components"
```

## Prompt 3: Nav, hero and stat band

```
Replace the top of the Story page with these three parts.

NAV: cream background. Left: "Matchita" in Fraunces 24px. Middle: links to The question, What the data says, The reality check, The answer. Right: a forest pill button "See the plan" that goes to the plan. Keep it sticky with a thin progress line showing how far down the story you are, and highlight the current chapter. Below 1024px wide, hide the middle links behind a menu button labelled "Chapters". Add scroll-margin so headings don't hide under the nav.

HERO: photo "hero" fills the whole block, edge to edge, min height clamp(760px, 56vw, 860px), eager loading. Text on the left, max 560px: h1 "Built to last" on two lines, Fraunces 700, clamp(64px, 9vw, 136px), line-height 0.92, color deep. Under it, 21px: "A growth plan for Matchita, a Miami matcha bakery." Then a forest pill button "Start the story".
For contrast, put a soft cream fade over the photo behind the text: linear-gradient(90deg, rgba(250,246,236,.72) 0, rgba(250,246,236,.72) 30%, rgba(250,246,236,0) 52%).
Below 1024px: no fade. Text sits on a plain sand block, and the photo goes underneath it, never behind the text.

STAT BAND: forest background. White headline "What if matcha is just a phase?" Then four stats in a row, wrapping to 2 then 1 per row. Numbers in matcha, clamp(56px, 6.4vw, 92px). Labels white, 17px:
5: shops across Miami, up from a weekend pop-up
$310k: in sales a month, up from $18k
58%: of sales now come from repeat customers
10 yrs: is the lease waiting for a signature on shop #6

Commit: "Add new nav, hero and stat band"
```

## Prompt 4: The question

```
Move the existing opening chart into a cream ColorBlock with id "question".

Top row, two columns that stack on small screens: left, a small label "The question" (15px, semi-bold, forest) and the headline "From pop-up to five shops in under three years." Right, aligned to the bottom of the headline: "Matchita grew from weekend Instagram pop-ups to five shops across Miami. Founder Camila Reyes is about to sign a 10-year lease for shop #6. Before she does, she needs to know: is this growth real, or riding a trend?"

Below: left, the number "$18k → $310k a month" with its caption. Right, the shop pills (min height 44px, 1px border in --line, selected = forest with white text).

Then the chart in a white panel, 8px corners, full width of the block. Keep everything it does now (pills, single-shop zoom, "Not open yet" area, tooltips). Change only:
- layer colors to --shop-1 through --shop-5, with a 2px white line between layers
- opening markers: 1px dashed --line
- chart text at least 13px; shop labels stay outside the shape, at the right edge
- below 768px: hide the right-edge labels and show a color key under the chart

Commit: "Move shop growth chart into new layout with accessible colors"
```

## Prompt 5: What people buy, the pairing, the bakery

```
Build three blocks in this order.

A) WHAT PEOPLE BUY, id "data", pale background, split. Left half: photo "brisa", min height clamp(420px, 50vw, 760px). Right half: label "What the data says", headline "Iced matcha is the front door. Pastry is the living room." and the text "Drinks bring people in, but pastry carries far more than its share of the money at Little River and Coral Gables."
Graph: two thick horizontal split bars, 64px tall, 3px gap between the parts, square corners. Drinks = leaf, pastry = brick. Text above each bar, never on it:
"65% drinks | What people order | 35% pastry" and "55% drinks | What they spend | 45% pastry".

B) THE PAIRING, guava background, split. Content on the left, photo "pairing" on the right. When stacked on a phone, the photo comes first.
Heading, all one h2: "6 in 10" in Fraunces, clamp(84px, 11.5vw, 172px), then "orders pair a drink with something baked." in Fraunces 600, clamp(26px, 2.6vw, 38px). Color deep.
Graph: ten drinks in a grid, 5 across and 2 down, max width 560px, on phones too. The first six are a filled cup with a croissant beside it at the bottom right corner, slightly overlapping the cup. The last four are an empty outlined cup with no croissant. Create OrderIcon.vue with a "paired" prop and use exactly this drawing:

<svg viewBox="0 0 102 90" aria-hidden="true">
  <path d="M40 4l-5 20" fill="none" stroke="#22371F" stroke-width="4" stroke-linecap="round"/>
  <path d="M11 24h44l-5 52a5 5 0 0 1-5 4.5H21a5 5 0 0 1-5-4.5z" fill="#FFF9EC" stroke="#22371F" stroke-width="2.5" stroke-linejoin="round"/>
  <!-- paired only: matcha -->
  <path d="M12.4 34h41.2l-2.3 24c-7 4-13-3-20 0-6 3-11 2-16.6-1z" fill="#6E9458"/>
  <rect x="7" y="19" width="52" height="7" rx="3.5" fill="#FFF9EC" stroke="#22371F" stroke-width="2.5"/>
  <!-- paired only: croissant (pink halo, body, ridges) -->
  <path d="M43 82C38 66 50 50 70 50s32 16 27 32c-2 5-10 4-13-1-3-6-8-8-14-8s-11 2-14 8c-3 5-11 6-13 1z" fill="#E9A23B" stroke="#F5B5A8" stroke-width="7" stroke-linejoin="round"/>
  <path d="M43 82C38 66 50 50 70 50s32 16 27 32c-2 5-10 4-13-1-3-6-8-8-14-8s-11 2-14 8c-3 5-11 6-13 1z" fill="#E9A23B" stroke="#22371F" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M49 60q8 5 9 17M61 52q4 9 3 21M79 52q-4 9-3 21M91 60q-8 5-9 17" fill="none" stroke="#22371F" stroke-width="2.2" stroke-linecap="round"/>
</svg>

For the empty cup, use the straw, cup and lid only. Cup fill is "none" and lid fill is #F5B5A8.
Give the whole grid role="img" and the label "Ten drinks. Six have a croissant beside them, four do not."
Under it, a small list titled "What people add most" with thin lines between rows: Brisa + Matcha Croissant 42%, Morning Tide + Matcha Croissant 38%, Redland Strawberry + Matcha Croissant 35%.

C) THE BAKERY, cream background. Photo "bakery-case" starts clamp(20px, 17vw, 300px) from the left and runs off the right edge of the screen, height clamp(380px, 42vw, 640px). A mango block (max 620px wide, padding clamp(28px, 4vw, 56px)) lines up with the page's left margin and overlaps the bottom of the photo by clamp(72px, 13vw, 220px). Inside, in deep: big number "45%" and "of revenue at Little River and Coral Gables comes out of the pastry case."

Commit: "Add what people buy, pairing and bakery sections"
```

## Prompt 6: Seasons

```
Add a cream ColorBlock, id "seasons". Headline: "Miami has three seasons: tourist, heat and storm." Beside it: "When the heat arrives, iced drinks climb and the pastry case slows down. The menu should follow the calendar, not the algorithm. Tap a month to see it."

Under it, photo "seasons", full block width, height clamp(260px, 32vw, 460px). Directly attached below with no gap: a mango panel, padding clamp(20px, 3.4vw, 48px), text in deep.

In the panel, everything lines up to 12 equal month columns:
1. Season bars, 10px tall, with the name above each bar: Tourist = Dec to Apr (brick, so one piece Jan to Apr and one in Dec), Heat = Jun to Sep (#7A4300), Storm = Jun to Nov (#2C5F72, on its own row).
2. Two rows of color squares, one column per month, each with a 1.5px deep outline.
Top row = share of drinks that are iced, pale to forest: Jan to Dec 62,60,66,72,78,85,86,87,84,76,68,62.
Bottom row = pastry sales where 100 is an average month, #FDF0E8 to brick: 108,109,110,106,100,88,86,85,87,98,108,115.
No text on the squares.
3. Month names (single letters on phones). Each month column is one real button. The selected month is bold with a 4px deep underline. Arrow keys move between months.
4. A readout that updates: month name in Fraunces 44px, then for example "86% of drinks are iced (top row, darker is more)" and "-14% pastry sales vs an average month (bottom row)". July is selected at the start. Announce changes to screen readers.

Put the numbers in a data file marked as invented.

Commit: "Add Miami seasons section with month picker"
```

## Prompt 7: The viral video and the posts that stick

```
Replace the two existing sections about social posts.

A) VIRAL VIDEO, id "viral", deep background, split. Photo "ube-nube" on the left (min height clamp(440px, 56vw, 860px)). On the right: big number "+180%" in guava, then the white headline "A viral video can triple a weekend. Two weeks later it's gone."
Graph: one solid guava area, no outline, no gridlines, no dots, straight lines. Daily sales lift in %, day 0 to 14: 0,60,140,180,174,160,142,118,92,66,40,18,6,0,0. Labels under it in white: Video posted, Day 7, Day 14.
Then two small stats in white: "2.1M views of the Ube Nube" and "9% of new customers came back".

B) POSTS THAT STICK, id "stick", cream background, two columns. Left (wider): a dot chart titled "New customers who came back within 60 days". Up = % who came back (0, 20, 40, faint lines only). Across = "Sales lift from the post" (+50%, +100%, +150%, range 0 to 200).
Pastelito Verde (35, 41): 36px brick dot, label "Pastelito Verde / 41% came back". Ube Nube (180, 9): 24px #7B5EA7 dot, label "Ube Nube / 9% came back". Other posts, 16px leaf dots, no labels: (52,25) (55,26) (62,20) (68,24) (72,19) (78,18) (120,15). Labels sit beside dots and never overlap one.
Right: photo "pastelito-verde", square, then the headline "The posts that matter are the ones people come back for." and "The Pastelito Verde lifted sales by only 35%. It then became a permanent top-five item."

Delete the old placeholder notes and grey boxes in these sections.

Commit: "Rebuild viral video and spike vs stick sections"
```

## Prompt 8: Is matcha a phase?

```
Replace the retention section. id "phase", matcha background, split: content on the left, photo "whisk" on the right (min height clamp(420px, 54vw, 860px)).

Headline in deep: "The hype faded. Our regulars didn't."
Two big numbers side by side, clamp(84px, 9.5vw, 144px): "46%" in deep, "of people who first came in a regular week still buy a year later". "11%" in brick-dark, "of people who first came in a viral week do".
Graph: two solid areas on the same scale, both starting at 100% at the first visit, NOT stacked, straight lines. Regular week in forest: month 3 = 72, 6 = 58, 12 = 46. Viral week in guava with a 3px forest outline, drawn in front: 35, 18, 11. Space the months truthfully (6 is halfway to 12). Labels "Regular week" and "Viral week" go to the right of the shapes, with First visit, 6 months, 1 year underneath.

Commit: "Rebuild retention section and match numbers to copy"
```

## Prompt 9: Shops and costs

```
Replace the shop personality and matcha cost sections. No photos here.

A) SHOPS, id "reality", white background. Label "The reality check", headline "Wynwood gets the photos. Coral Gables gets the regulars." Beside it: "Wynwood is mentioned three times as often as Coral Gables. Coral Gables brings people back more than twice as often."
Graph: mirrored bars. Shop names run down the middle, "Social mentions a month" bars grow left, "Customers who come back" bars grow right. Bars clamp(36px, 4vw, 56px) tall, values just outside the bar ends. Each side has its own scale starting at 0.
Wynwood 1,260 / 28%. Little River 760 / 58%. Brickell 510 / 55%. Coral Gables 420 / 62%. Miami Beach 340 / 32%.
Left bars #B0817A, with Wynwood in brick. Right bars #789A62, with Coral Gables in forest. Those two names are bold. Update the data file to match: Coral Gables must have the highest repeat rate.

B) COSTS, id "cost", mango background, two columns. Left, in deep: big number "+85%", headline "Good matcha costs almost twice what it did. Pastry holds the margin." and "A kilo went from about $180 in early 2024 to $333 in late 2026. Lattes took the hit. Pastry didn't move."
Right: two thick crossing lines (10px) from 2024 to 2026, titled "What's left from each sale, after ingredients". Latte in brick from 72% to 58%, pastry in forest flat at 65%. Label both ends of both lines outside the plot. No axis or gridlines.

Commit: "Add shop comparison and cost sections"
```

## Prompt 10: Where next

```
Replace the loyalty and Coconut Grove sections.

A) ANSWER, id "answer". Photo "new-shop" edge to edge, height clamp(360px, 42vw, 640px). Directly below, forest background: label "The answer" in matcha, white headline clamp(40px, 5.6vw, 80px) "Open in Coconut Grove next. Lead with pastry and the Brisa." and "The next shop should go where the regulars already live, not where the most people are posting."

B) WHERE REGULARS LIVE, id "where", cream, two columns that stack.
Left: big number "1 in 5" in brick, "loyalty members live in Coconut Grove or South Miami. There is no shop within 15 minutes." Then a bubble map on a loose grid, 4 columns by 5 rows. Circle AREA matches the share (the largest is 78px wide), with the name and % under each circle. Column, row, share:
Aventura 4,1,5%. Little River 3,2,18%. North Beach 4,2,5%. Doral 1,3,4%. Wynwood 3,3,10%. Miami Beach 4,3,6%. Coral Gables 2,4,16%. Brickell 3,4,13%. Kendall 1,5,4%. South Miami 2,5,8%. Coconut Grove 3,5,11%.
Has a shop = solid forest. South Miami and Coconut Grove = solid brick with bold names. Other places with no shop = no fill, 2px #6B6A58 ring. Key underneath. Update the loyalty data so it adds up to 100% and matches these shares.

Right: pale panel "Weigh it yourself", "Decide what matters most and the ranking updates." Four sliders, 0 to 100, with labels and live values: Regulars 40, Social buzz 20, Low rent 20, Low competition 20. Scores out of 10 in that order: Coconut Grove 10,5,4,7. Kendall 4,3,9,8. Doral 3,10,6,5. North Beach 4,4,6,5. Aventura 5,6,3,3.
Final score = weighted average. Show a ranked bar list that re-sorts live: first place brick and bold, the rest leaf.
Message under it: Coconut Grove first = "Coconut Grove leads because the regulars are already there." Doral first = "Doral wins on buzz, but buzz-led shops have the lowest repeat rate." Anyone else = "[Name] comes out on top with these weights." All sliders at 0 = hide the bars and show "Move a slider to rank the neighborhoods." Add a Reset button.

Check: the starting ranking has Coconut Grove 1st at 7.2 and Doral 3rd at 5.4. Social buzz at 100 puts Doral 1st.

Commit: "Add where next section with bubble map and live ranking"
```

## Prompt 11: The plan, watch list and footer

```
Replace the three-step plan, "What we'd watch" and the bottom links.

A) PLAN, id "plan", matcha background. Headline "Built to last, not built on a trend." Three equal cards in one row, stacking on phones, no arrows. Cards are cream with square corners and no border. Each has a 4:3 top, then a brick label, a Fraunces 30px title, text, a reason, and a link lined up at the bottom of all three cards.
1. Top is a solid brick tile with a huge guava "#6". "Now, next 6 months". "Open Coconut Grove". "Lead with pastry and the Brisa. Turn first visits into second visits with a loyalty reward." Reason: "19% of loyalty members live nearby with no shop." Link "See where regulars live" goes to #where.
2. Photo "retail". "Next, 6 to 18 months". "Lock in matcha, grow retail". "Sign a yearly contract direct with a farm. Expand the Casa Tin and sell pastry wholesale." Reason: "Matcha costs are up 85% while pastry holds steady." Link "See the cost squeeze" goes to #cost.
3. Photo "hojicha". "Later, 18 to 36 months". "Go beyond matcha". "Add hojicha and other Japanese teas, so Matchita is a tea bakery and not a one-trend shop." Reason: "Trends move and habits stay. Regulars are 58% of sales." Link "See if matcha is a phase" goes to #phase.

B) WATCH LIST, id "watch", deep background, white text, guava numbers, three columns. Headline "What we'd watch".
"Repeat customers fall below" 55% "of sales. Today they are at 58%."
"Matcha falls below" 50% "of drink sales. Today it is around 60%."
"Post spikes shrink below" 35% "lift, the size of the Pastelito Verde post."

C) FOOTER, guava background. Headline "Ready to explore the data yourself?" with two pill buttons linking to the real pages: "Explore the data" (solid deep, white text) and "About this data" (2px deep outline). Small text: "Matchita is a made-up business. All data is invented and photos are AI-generated."

Test that both buttons open real pages, also when the address is opened directly.

Commit: "Add growth plan, watch list and footer"
```

## Prompt 12: Extra interactions

```
Add these interactions without changing how each section first looks. Follow docs/BRIEF.md if it says more.
1. Viral section: a marker button on the peak day opens a small card: Ube Nube, 2.1M views, +180% sales, back to normal by day 13, 9% came back.
2. Dot chart: hover, tap or keyboard focus on any dot shows its sales lift and % who came back.
3. Retention: a toggle "Both / Regular week / Viral week" that shows one or both shapes on the same scale.
4. Bubble map: a toggle "Loyalty members / Social buzz". Loyalty is the default. For buzz, create invented shares adding up to 100% where Doral is the biggest of the places without a shop.
Every control is at least 44px tall, works by keyboard, and closes with Escape where it opens something.

Commit: "Add post details, retention toggle and map layers"
```

## Prompt 13: Phone and accessibility check

```
Test the Story page at 375, 390, 768, 1024, 1440 and 1920px wide and fix what you find. Report each item as pass or fixed.
1. Nothing scrolls sideways and nothing is cut off. Split blocks stack. No text under 13px.
2. Run an automated accessibility check with axe on the Story, Explore and About pages at 390 and 1440px, and fix every color contrast issue. Also check graph shapes by hand: at least 3:1 against what is behind them.
3. Hero text is at least 4.5:1 against the photo behind it at every width from 1024 to 1920px.
4. Tab through the whole page: every control is reachable, in order, with a visible focus ring on every background color.
5. One h1, headings in order, alt text on every photo, a text description on every graph.
6. With "reduce motion" on, nothing animates and links jump instead of gliding.
7. At 200% browser zoom, everything is still readable.

Commit: "Fix responsive and accessibility issues on story page"
```

## Prompt 14: Clean up and real photos

```
1. Remove old Story page components, styles and data that nothing uses anymore. List them for me before deleting.
2. Check every number in the text against the data files and graphs, and list any mismatch.
3. Set the browser tab title to "Matchita · Built to last".
4. Update README.md and docs/decisions.md with the new layout, the color rules and why each graph type was chosen.
5. The photos in public/images are full size, about 2 to 3 MB each, which is too heavy. Make versions about 1000 and 2000px wide in public/images/web with simple names (the photo keys, no spaces), point photos.ts at them, and load the right size per screen. Move the originals out of public so they aren't uploaded with the site. Adjust object-position so no subject is cropped out.
6. Run the production build and fix any errors.

Commit: "Clean up old layout, optimize photos and update docs"
```

---

## Contrast results for the design

AA needs 4.5:1 for normal text, and 3:1 for large text and graph shapes.

| Text | Ratio | | Graph shape | Ratio |
|---|---|---|---|---|
| Deep on guava | 7.4 | | Leaf on pale | 4.4 |
| Deep on mango | 8.2 | | Brick on pale | 4.9 |
| Deep on matcha | 7.6 | | Brick on mango | 3.8 |
| Matcha on forest | 5.8 | | Storm blue on mango | 4.5 |
| Guava on deep | 7.4 | | Cup outline on guava | 7.4 |
| Body green on cream | 6.9 | | Lightest shop green on white | 3.2 |
| Body green on pale | 6.1 | | Muted pink bars on white | 3.4 |
| Brick on cream | 5.5 | | Bubble ring on cream | 5.1 |
| Guava "#6" on brick (large only) | 3.4 | | Viral area on regular area | 5.7 |
| Hero text on photo with cream fade | 8.4 or more | | Pill border on cream | 3.9 |
