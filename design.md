# Design: Brahim, the studio of Oladipupo Ibrahim

## Idea
The wordmark `< Brahim />` is the whole system. Brackets hold things, and they open: on load, on scroll, between pages, between themes, around images and around the word you point at. New motion should be a bracket opening or it should not be there.

## Tokens
`src/index.css`, `:root` and `:root[data-theme="dark"]`. Light is the default; dark is only used once a visitor picks it.
- Black and white only. No accent colour anywhere in the interface.
- Light: white paper, soft black #0d0d0d. Dark: the same two, swapped.
- Colour comes only from client screenshots, and from skill logos on hover. Photographs of Brahim are black and white.
- `.field` inverts a section. Use it for the close only, never for a whole page: a full inverted screen looks like the wrong theme.

## Type
Mona Sans for everything. Headings 650 weight, slightly wide, tight tracking. Monospace is for real code only.

## Components
- `HeroScene`: the pinned opening. Reduced motion gets a plain stacked version.
- `BothSides`: plain-English steps that light up with the Java that does them. Always labelled as a simulation.
- `Shot framed`: a project image that opens inside a code tag as it scrolls in.
- Brackets around an image are bold, `<` at the top left and `/>` at the bottom right. Never put `<` and `>` at the middle of its sides: visitors take them for carousel arrows and click.
- `.tag`: a word that gains brackets on hover, focus or when it is the current page.

## Rules
- No numbers, clients or claims that are not true.
- Everything works by keyboard and with reduced motion.
