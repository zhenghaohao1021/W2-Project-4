# Project 04 — Pet Haven

> **🛠️ Stack for this lesson** — Vanilla JavaScript (ES2022) / browser DOM · run via Live Server or open `index.html`.
> 📥 Template: [/learn/w2/template/project-04-pet-haven](/learn/w2/template/project-04-pet-haven)

A pet-adoption page with six cards (cats, dogs, bunnies — two of each) and a row of category filter buttons. The HTML, styling, DOM selection, and click-listener wiring are done — clicking a button already toggles its active style. Your job is the actual filter: show/hide the cards and update the live count.

**Time:** ~50 minutes · **Concept:** Concept 09 (DOM) + Concept 10 (events) — multi-element iteration

---

## What You'll Build

| # | TODO | What it teaches |
|---|------|------|
| 1 | Inside the click handler, branch on `selected === "all"`: show every card. Otherwise loop through `cards` and use `classList.contains(selected)` to decide `display: block` or `display: none`. Track a running `visibleCount` as you go. | Filtering with NodeList iteration |
| 2 | After the loop, update `petCounter.textContent` to read `Showing all 6 pets` for "all" or `Showing 2 cats` (etc.) for a specific category | Dynamic text + simple grammar (plural `s`) |

## Run It

Open `index.html` directly, or use Live Server. Click each filter button and watch the cards reflow. Open DevTools (F12) → Console — the existing wiring already logs `Button clicked! Category: cat` so you can confirm the handler fires.

## Verify

- [ ] "All" button shows all 6 cards; counter says "Showing all 6 pets".
- [ ] "Cats" shows 2 cards; counter says "Showing 2 cats".
- [ ] "Dogs" and "Bunnies" each show 2 cards with the right plural label.
- [ ] Clicking back to "All" restores everything.
- [ ] The previously-active button visibly de-activates when a different one is clicked (already wired).
- [ ] No red errors.

## Stretch

- Add a "No matches" message that appears when a category is empty (e.g. if you delete all the dog cards).
- Add a search box that filters cards by name within the active category.
- Allow multi-select: clicking "Cats" then "Dogs" should show both, not switch between.

## 🗒️ Design-Choice Journal (required)

> **📓 Where this lives now:** open your lesson note for this activity.
> Click **Take Notes** at the top of the lesson page if you don't already have a note —
> it creates one titled `<Lesson title> — <COURSE>` with a scaffold pre-filled from
> the lesson headings. Add an H2 section titled **`Design-Choice Journal`** to that note and put
> your work there. The note persists across devices and is queryable by the AI Tutor.
>
> 💡 **Tip:** open the AI Tutor while viewing your note and ask
> *"help me draft my Design-Choice Journal entry for [decision]"*. The Tutor will append a draft to your note;
> you can drag it into the **Design-Choice Journal** section if it lands elsewhere.

**Prompts to answer in your note:**

For each entry, write 80–150 words covering:
- **Context:** what were you trying to do?
- **Alternatives considered:** at least 2 things you thought about.
- **What you chose** and **why** (cite specific trade-offs — performance on a long list, code readability, semantic clarity).
- **What you'd change next time.**

Required entries:

1. **How did you decide which element holds the category** — a CSS class (`<div class="card cat">`), a `data-category` attribute, an id parsing hack? What did you reject and why?
2. **show/hide approach** — `display: none` vs adding/removing a `hidden` class vs `style.visibility`. What trade-off (e.g. layout reflow, accessibility, animation potential) drove your pick?
3. **Counter pluralisation** — how do you handle the edge case "1 cat" vs "2 cats"? Did you write a small helper, branch inline, or accept "1 cats"? Justify.
4. **What would you change** if the catalogue grew to 1,000 pets? Pick one concrete improvement (virtualisation, a single re-render instead of per-card mutation, a server-side filter) and say why.

> Generic answers will lose points. Specific trade-offs earn full marks.

## 🪞 Reflect on Your Work

Answer in 2-3 sentences each, in this README under your TODO commits. Your tutor reads these as part of grading.

1. **What did you learn that you didn't know before?** Name the most surprising thing — a NodeList that wasn't an Array, a `display: none` that broke a flexbox parent, a counter off-by-one.
2. **How did you collaborate with AI?** If you used Claude / ChatGPT / Cursor / Copilot, what part of the work did *you* contribute — the prompt, the verification, the design decision, the bug-fix? If you didn't use AI, what was the hardest thing to figure out alone?
3. **How do you know your code works?** Describe one specific test — what you clicked, what the counter said, what cards stayed.

> AI is a great collaborator. Owning your thinking, verifying the output, and explaining your design choices is what *learning* looks like in this course.

## Submit

When the Verify checklist is green, head to **[/learn/w2/certification](/learn/w2/certification)** and submit your project link. Make sure your **Design-Choice Journal** section is filled in inside your lesson note.

<!-- claude-template-fix: readme-v3 -->

<!-- claude-template-fix: notes-migration-v1 -->
