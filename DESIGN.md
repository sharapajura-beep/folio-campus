# Folio Campus: style file

The one place that says how Folio looks and behaves. Read it before you change a screen, and change it in the same commit when a rule changes. The values live in [`lib/style.js`](lib/style.js); if the two differ, the code is right and this file must be fixed.

## Character

Calm, friendly, quick to read. A student opens Folio between two classes, so every screen answers one question first.

- One main action per screen. Everything else is quieter.
- Short everyday words. No slogans, no exclamation marks.
- Colour means a topic, not decoration.
- Glass is for things that float above the page. The page itself is solid.

## Colour

Write `var(--name)`, never a raw value, so both themes keep working.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f5f4fb` | `#110f1c` | page |
| `--card` | `#ffffff` | `#1b1829` | cards, sheets |
| `--soft` | `#f1f0f8` | `#272439` | quiet blocks inside a card |
| `--ink` | `#1a1730` | `#eeecf8` | main text |
| `--grey` | `#5f5c75` | `#aaa6c2` | second line, hints |
| `--rule` / `--edge` | `#e6e4f0` / `#cbc8dc` | `#2c293f` / `#4b4862` | thin lines / borders of controls |
| `--primary` | `#4a44a5` | `#5f59bf` | main button |
| `--accent` | `#443e9c` | `#beb6f5` | links, focus ring, selected |
| `--tint` | `#eceafa` | `#2c294c` | background of a selected item |
| `--red` / `--rose` | `#a9333b` / `#fdf0f2` | `#f493a2` / `#43242d` | logo, counters, warnings only |
| `--ok` / `--ok-tint` | `#276749` / `#e7f4ee` | `#97d9b7` / `#1d3b30` | done, success |

**Topics.** Each topic has one pair: `--kb` behind, `--kf` in front.

| Pair | Topics |
|---|---|
| blue | study, library, profile |
| coral | events |
| amber | market, search, exams |
| green | groups |
| violet | student life, chats |
| pink | saved, own things |

- Text needs a contrast of at least 4.5 : 1 in both themes.
- Colour is never the only sign. Add a word, an icon or a shape.
- The colours are calm on purpose. A new one must not be stronger than its neighbours.

## Text

- Titles and buttons: Manrope 700 to 800, served from our own site. Everything else: the system font.
- Sizes: `--foot` 12, `--sub` 14, `--body` 16; on a phone 13, 15, 17. Titles 20, 28, 32.
- Every page has exactly one main heading.
- Input fields are at least 16 px on a phone, otherwise the iPhone zooms in.
- Text may wrap. It must not be cut when it is a name, a time or a button.

## Space and shape

- Steps: 4, 8, 12, 16, 24, 32.
- Corners: `--r` 12 for controls, `--rl` 20 for cards, fully round for pills and avatars.
- Wide layout starts at 811 px. The narrowest screen we check is 320 px.
- Related rows sit together in one grouped card with thin lines between them, not in many separate cards.

## Parts

- **Main button:** filled with `--primary`, slightly raised. One per screen.
- **Quiet button:** card colour with an edge.
- **Grouped list:** icon in a topic colour, title, optional second line, arrow if it opens a page.
- **Segments:** two to four views of the same content. The selected one is raised.
- **Empty screen:** a drawing, one short title, one sentence about what to do next and, if possible, a button. Drawings are in [`lib/art.js`](lib/art.js) and take the colour of their section. They are hidden from screen readers.
- **Short message at the bottom:** tells what happened. An error also says what to do. A longer text stays longer.
- **Undo instead of a question:** something private and easy to put back (a bookmark, a task, a saved paper) goes at once, and the message offers “Undo” for 8 seconds. Ask first only when it cannot be put back or other people would notice.
- **Pull down to refresh:** only in the apps and only from the very top of the feed, campus and saved posts. A browser has its own.
- Icons are line drawings with a 1.7 stroke. No emoji as icons.

**States of a button**

| State | Look |
|---|---|
| pointer over it | `--soft` behind it; the main button goes to `--primary-hover` |
| pressed | shrinks to 95 %; a row in a list only gets `--soft` and does not shrink |
| cannot be used | half transparent, normal pointer |
| dangerous | `--red` text, `--rose` behind it; never filled and never the main button |
| keyboard focus | 2 px ring in `--accent` |

## Depth

Three levels, nothing in between.

1. **Page:** `--bg`, no shadow.
2. **Card:** `--card` with `--lift`. In the dark theme there is no shadow, the lighter card does the work.
3. **Above the page:** windows, menus and the short message, with `--shadow`.

A card inside a card gets `--soft`, not a second shadow.

## Glass and sky

- Real glass is a setting (**Settings → Liquid glass**) for the menus. Never under long text and never glass on glass.
- Every glass part must stay readable without the effect: browsers without WebGL2 show a plain blur, and some people switch transparency off.
- The sky at the top of the feed follows the time of day. White text on it, nothing else.

## Movement

- Use `--ease` for moving and `--spring` only for a small reply to a touch.
- 150 to 300 ms for a reply to a touch, up to about 400 ms for a page or a sheet. Move with `transform` and `opacity`, so the page does not jump.
- With “reduce motion” switched on, nothing slides or bounces.

## Touch, keyboard and screen readers

- A touch area is at least 44 × 44 px on a phone. A small icon may look smaller if its touch area is not.
- Everything works with the keyboard, and the focus ring is always visible.
- A new page takes the focus to its title, and going back returns it to the button that was pressed.
- A button without text has an `aria-label`. Every field has a label.

## Words and languages

- Every text exists in all ten languages before it is released: [`lib/campus-strings.js`](lib/campus-strings.js).
- German and Ukrainian are often much longer than English. Check them at 320 px.
- Say what the button does: “Save”, not “OK”.

## Do and do not

| Do | Do not |
|---|---|
| one filled button on a screen | two main buttons side by side |
| group related rows in one card | a long ribbon of separate cards |
| use the colour pair of the topic | invent a colour for one screen |
| say what to do next on an empty screen | leave only “nothing here” |
| keep a long name readable on two lines | cut it with dots when it matters |
| take ideas from other kits and write them anew | add a whole kit for one part |

## Before a release

- [ ] Light and dark theme, phone and wide screen
- [ ] 320 px in all ten languages, nothing leaves the screen sideways
- [ ] Contrast 4.5 : 1, touch areas 44 px, one main heading, all buttons named
- [ ] Empty, loading and error states
- [ ] Reduced motion, and glass switched off
- [ ] `node scripts/build-demo.mjs`, then `node scripts/test.mjs`
- [ ] Changes that people will see are shown as pictures first

## Where the ideas come from

The format follows the idea of [awesome-design-md](https://github.com/VoltAgent/awesome-design-md). The checklist was compared with the rules of [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), and the keyboard behaviour with [Base UI](https://github.com/mui/base-ui). The drawings are [Open Doodles](https://www.opendoodles.com/) by Pablo Stanley (CC0).
