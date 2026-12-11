# Kelpwyrm

An arcade shooter that runs entirely in the browser: a sea serpent winds down through a kelp forest and you are the last line of defence. No build step, no dependencies. Sister game to Deepwatch, same engine, different waters.

## Play it here!  https://jgreene510.github.io/Kelpwyrm/

## How to play

Shoot the wyrm. Each segment you hit turns into kelp, and the body splits in two, with the back half growing a new head. Kelp blocks the wyrm and makes it drop a row, so it reaches you faster as the field fills. Clear every segment to finish the wave; damaged kelp regrows between waves.

| | Move (any direction in the bottom zone) | Fire | Surge (bomb) | Pause |
|---|---|---|---|---|
| Keyboard | Arrows or WASD | Space | B or X | P |
| Mouse | Move the cursor | Hold left click | Right click | P or the on-screen button |
| Controller | Left stick or D-pad | A, RB or RT | B, X, Y, LB or LT | Start (A resumes) |
| Touch | Drag anywhere | Automatic while touching | Top-right button, or tap a second finger | Top-right button |

`M` toggles music, `N` toggles sound effects. On a controller, Select/Back toggles music.

| Creature | Points | Behaviour |
|---|---|---|
| Wyrm head | 100 | Leads the body |
| Wyrm body | 10 | Turns to kelp when shot |
| Crab | 300 | Scuttles through the bottom zone and eats kelp |
| Eel | 200 | Dives down the screen planting new kelp (two hits) |

A surge wipes the creatures and every wyrm segment in the lower field. You start with one and gain another with each extra ship, awarded every 12,000 points.

## Screen sizes

The field is always 28 cells wide; its height follows the screen, so tall phones get a longer field instead of empty bars. Touch devices drop the frame, respect safe areas, keep the ship a thumb's width above the bottom edge, and pause when you leave the app. Controllers use the browser Gamepad API.

## Files

- `index.html`: the whole game
- `manifest.json`, `icon-*.png`, `apple-touch-icon.png`, `favicon*`: install-to-home-screen metadata and icons
- `sw.js`: service worker so the game works offline after the first visit
