# Matchita fixes, everything in one place (Dec 31)

This replaces fix-round-1 and fix-round-2. You only need this folder.

Design: https://claude.ai/artifact/EMRf6hyy9NPFPC6AguTNWr

## How to use this

1. Unzip `fix-all.zip` and drag the whole `fix-all` folder into your project's `docs` folder.
2. Commit what you have now, so you can always go back to it.
3. Paste one prompt at a time, in order. Look at the page after each one, then commit.

---

## Prompt 1: Seasons, viral video, posts

```
Replace three sections of the Story page with finished files from docs/fix-all/sections: SeasonsSection.vue, ViralSection.vue (it uses PhonePost.vue) and PostsSection.vue.

1. First tell me which file each current section is in (ids "seasons", "viral" and "stick"), and which controls it has now that the new file does not. Then continue.
2. Copy the four files into our story components folder with a copy command. Do not retype, restyle or "improve" them. Overwrite the old PhonePost.vue and ViralSection.vue.
3. Put each new section exactly where the old one was, and remove the old one from the page.
4. Each takes one prop, "photo", which is the web address of the image. Get it from src/data/photos.ts: seasons = "seasons", viral = "ube-nube", posts = "pastelito-verde". If the photo spots have other names now, match them by picture.
5. Each file already has its own background color and padding. Do not wrap it in ColorBlock, v-container, v-row or v-col. The background must reach both edges of the window.
6. If a global or Vuetify style changes how a section looks, fix it inside that section's own file.
7. FONT. The big numbers need the full version of Fraunces. Find where the site loads its fonts and make sure the Google Fonts address is exactly this (replace the old Fraunces and DM Sans address, don't load them twice):
https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap

Check in the browser at 1440px wide and report:
- Section heights: viral 688px, posts 650px (within 10px). Seasons is about 1034px.
- Seasons: iced drinks is the green line and pastry is the red line. The colored background has three parts with no gaps: tourist January to April, heat May to October, tourist November and December. There are no bars above the graph.
- Seasons: hovering, tapping or tabbing to a month moves the highlight and changes the month, both numbers, the standout and the tip. February shows -18% iced and +9% pastry. July shows +17% and -14%.
- Posts: hovering any dot shows its name, sales lift and how many people came back.
Then stop. Don't commit until I say so.

Commit message for later: "Rebuild seasons as line graph, tighten viral and posts sections"
```

## Prompt 2: Hype faded, matcha costs, 1 in 5 map

```
Replace three more sections with finished files from docs/fix-all/sections: PhaseSection.vue, CostSection.vue and WhereSection.vue. Same rules as last time: copy the files with a copy command, do not retype or restyle them, no wrappers around them, and tell me first about any control the old section has that the new file does not.

1. id "phase" ("The hype faded"): use PhaseSection. Its "photo" prop is the "whisk" photo.
2. id "cost" ("Good matcha costs almost twice"): use CostSection. It has no props.
3. id "where" ("1 in 5" and "Weigh it yourself"): use WhereSection. It has no props. The ranking must only include places without a shop: Coconut Grove, Kendall, Doral, North Beach, Aventura. The old one wrongly ranked shops that are already open.

Check in the browser at 1440px wide and report:
- Section heights: phase 720px, cost 554px, where 668px (within 10px).
- Phase: "Both" shows 46% and 11%. "Regular week" shows 72%, 58%, 46% and only the green shape. The three numbers fit side by side with clear space between them. "Viral week" shows 35%, 18%, 11% and only the pink shape. The names sit to the right of the shapes. First visit, 3 months, 6 months and 1 year sit in one row under the graph and don't overlap.
- Cost: two thick straight lines that cross. Latte falls from 72% to 58%, pastry stays flat at 65%.
- Where: starts with Coconut Grove first at 7.2 and Doral third at 5.4. With Social buzz at 100 and the others at 0, Doral is first. The map shows the coast, Miami Beach and Biscayne Bay. No name is cut off or overlaps another.
Then stop. Don't commit until I say so.

Commit message for later: "Rebuild retention, cost and where next sections to match design"
```

## Prompt 3: Small fixes

```
Fix only these things on the Story page. Don't change anything else.

1. START BUTTON. "Start the story" must scroll to the dark green section with the headline "What if matcha is just a phase?". Give that section id="start" and link the button to #start. Give every section on the page scroll-margin-top equal to the height of the sticky nav.

2. THE QUESTION.
- Move this line under the graph, below the white panel, 20px of space above it, full width of the block with no max width, so it runs across in one line at 1440px: "Average monthly revenue per quarter. Hover or tap a quarter for the breakdown. Picking one shop zooms the scale to that shop." 16px, body green.
- Remove the "invented data" label. (The footer already says all data is invented.)

3. WHAT THE DATA SAYS. The bars don't match their numbers. Replace each bar with this, and make sure nothing (gap, padding, min-width, flex-grow, animation) changes the proportions:
<div style="display:flex; height:56px; width:100%">
  <div style="flex:0 0 65%; box-sizing:border-box; border-right:3px solid #E4EDD3; background:#517545"></div>
  <div style="flex:0 0 35%; background:#B23A2A"></div>
</div>
The second bar is the same with 55% and 45%.
Above each bar, stacked: a bold 18px title, a 16px line under it, then the two percentages at the left and right ends.
- Bar 1: "What people order" / "Out of every 100 items sold" / "65% drinks" left, "35% pastry" right
- Bar 2: "What they spend" / "Out of every $100 in sales" / "55% drinks" left, "45% pastry" right
26px of space between the two bars. Measure the four pieces in the browser and show me each width as a percent of its bar.

4. THE 45% BLOCK. Keep the design, but make it smaller: photo height clamp(320px, 31vw, 460px), section padding 72px top and bottom, number size clamp(84px, 9vw, 128px). Change the text to: "of the money at Little River and Coral Gables comes from pastry, from only 35% of the items sold. That's why shop #6 should lead with pastry."

5. THE REALITY CHECK.
- Put "Customers who come back" ABOVE the green bars, starting at their left edge, on the same line as "Social mentions a month", which goes above the pink bars, ending at their right edge. Both 16px, semi-bold, forest #2F4A2A. 16px of space under them.
- Remove the "Mirrored comparison" label.
- Move the numbers outside the bars, 10px from the bar end, 16px, forest. White text on these bars is too low in contrast.
- Wynwood's left bar is brick #B23A2A, the other left bars #B0817A. Coral Gables' right bar is forest #2F4A2A, the other right bars #789A62.

6. BUILT TO LAST (the plan).
- No white text on light green. The headline and any text directly on the light green are deep #22371F. White on this green is only about 1.7 to 1, and it needs 3 to 1 for large text and 4.5 to 1 for small text.
- In the first card, "Open Coconut Grove", replace the "#6" tile with the same photo as the "Open in Coconut Grove next" section (the "new-shop" photo). Same 4:3 shape as the photos in the other two cards. Delete the #6 tile code.

Then stop. Don't commit until I say so.

Commit message for later: "Fix graph accuracy, labels, contrast and plan card photo"
```

## Prompt 4: Number spacing and photos

```
Fix only these two things on the Story page.

1. NUMBER SPACING. Give the large Fraunces numbers that are not in the sections we already replaced these two styles, and remove any negative letter-spacing on them:
letter-spacing: 0;
font-variation-settings: 'opsz' 40;
They are: 5, $310k, 58% and 10 yrs in the dark green band, "6 in 10", "45%", and 55%, 50% and 35% in "What we'd watch". Keep their sizes. Leave the headlines alone. Check at 390 and 1440px that none of them wraps or is cut off.

2. PHOTOS. Make src/data/photos.ts match this list. Keep the photo keys. Use whatever file names are really in our photos folder, and if we already made smaller web versions, keep pointing to those. The pairing photo's original is now named "matcha-pastry.jpeg", without the plus sign.
Where it goes | photo key | original file | object-position
Hero | hero | match hero v2.jpeg | 62% 60%
What the data says | brisa | matcha_glass.jpeg | 53% 50%
6 in 10 | pairing | matcha-pastry.jpeg | 92% 50%
45% block | bakery-case | pastries.jpeg | 50% 78%
Two seasons | seasons | matcha_varietes.jpeg | set in the section file
Viral video, in the phone | ube-nube | matcha_ube.jpeg | set in the section file
Posts that matter | pastelito-verde | pastry.jpeg | set in the section file
The hype faded | whisk | matcha_made.jpeg | set in the section file
Open in Coconut Grove next | new-shop | cafe exterior.jpeg | 50% 30%
Plan card 1, Open Coconut Grove | new-shop | cafe exterior.jpeg | 50% 40%
Plan card 2, Lock in matcha | retail | retail.jpeg | 50% 50%
Plan card 3, Go beyond matcha | hojicha | coffee.jpeg | 100% 50%
Then open the page and confirm that every spot shows its own photo, that no placeholder is left, and that no image fails to load.

Then stop. Don't commit until I say so.

Commit message for later: "Fix stat spacing and place final photos"
```

## Prompt 5: Remove the old layout and the empty strip

```
Clean up the Story page. Do these three things and nothing else.

1. REMOVE THE OLD LAYOUT. The page must end with the pink block "Ready to explore the data yourself?" (two buttons and the line "Matchita is a made-up business..."). Everything after that pink block is left over from the old version. Take all of it off the page:
- "What the Data Says" / "Understanding what's really driving growth"
- "The Reality Check" / "Constraints that shape the next move"
- "The Answer" / "A growth plan built to last"
- "The Three-Step Plan" / "Built to last, not built on a trend", with its pale green Now, Next and Later cards and arrows
- "What we'd watch" in the beige box, starting "Early warning signs the trend is cooling"
- The second "Ready to explore the data yourself?", with no pink background and buttons you can barely see

Some names appear twice, so go by position. KEEP the copies above the end of the pink block: the pale green "What the data says" with "Iced matcha is the front door", the white "The reality check" with Wynwood and Coral Gables, the dark green "The answer" with "Open in Coconut Grove next", the light green "Built to last" with three photo cards, and the dark green "What we'd watch" with 55%, 50% and 35%.

If you find anything after the pink block that isn't in my list, show it to me before you remove it. Make sure the nav links and the "See the plan" button go to the sections we kept, and that no id is used twice. Then list the components, styles and data files that nothing uses anymore, including on the Explore and About pages, and wait for my OK before deleting those files.

2. REMOVE THE EMPTY STRIP ON THE RIGHT. The page is about 230px wider than the window, so every color block stops short. The cause is the bakery case photo in the 45% section: it is as wide as the window and is also pushed in from the left. Keep the left offset and make its width fill only what is left: margin-left: clamp(20px, 17vw, 300px); width: calc(100% - clamp(20px, 17vw, 300px)). The photo must end exactly at the right edge of the window. Don't hide the problem with overflow: hidden on the page. Then check at 390, 768, 1440 and 1920px that the page is exactly as wide as the window.

3. TWO SMALL ONES.
- The hero headline should be on two lines, "Built" and "to last". It is on three now.
- In the first chart, the "$320k" label sits on top of "First pop-up, Jul '23". Leave 56px of space above the chart for the shop opening labels so they never touch the dollar labels.

Then stop. Don't commit until I say so.

Commit message for later: "Remove old story layout and fix page width"
```

## Prompt 6: Final check

```
Check the Story page and fix what fails. Report each item as pass or fixed, with the measured value.
1. At 1440 x 800, with the sticky nav showing, each of these fits in the window from top to bottom: viral video, posts, hype faded, matcha costs, 1 in 5.
2. At 390, 768, 1100, 1440 and 1920px wide, nothing scrolls sideways, overlaps or is cut off.
3. Run axe at 390 and 1440px. No color contrast failures.
4. Every toggle, month, dot and slider works with a mouse, a tap and the keyboard, and has a visible focus ring.
5. The nav links, "Start the story" and the three links in the plan cards all land with the headline visible under the nav.
6. The production build passes with no errors.

Commit message for later: "Verify story page fit, accessibility and links"
```
