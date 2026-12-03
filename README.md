# 🧸 Toy Shop Manager 玩具店经理

A 2D HTML5 shop game for **Year 3/4 ESL** learners, with Simplified Chinese labels.

Customers walk in and ask for a toy in simple English ("Hello! My son wants a toy that can **fly**. It is **yellow**."). Students read the request, pick a toy from the shelf and click **GIVE**. The right toy earns coins.

## Features
- **20 toys to unlock**, all drawn in SVG: ball, teddy bear, toy car, kite, doll, rubber duck, robot, drum, dinosaur, blocks, jump rope, crayons, toy train, toy plane, spinning top, bubble wand, skateboard, guitar, rocket, unicorn.
- **Procedurally generated customers.** Each request is built from the toys on the shelf, using colours, verbs ("It can roll", "She can hug it"), adjectives, "animal" and places ("for the bath"). The game adds clues until only the right toy fits, so a request never has more than 3 clues.
- **Word colours** in every request: verb (green), adjective (orange), noun (blue).
- **Feedback when an answer is wrong**, e.g. "The toy car can't fly." (with Chinese). Students get 2 tries per customer.
- **Upgrades:** Cash Register, Comfy Chairs, Tip Jar, Word Wizard Hat, Shop Cat, Big Shop Sign.
- **Decorations:** balloons, plant, lamp, poster, fairy lights, fish tank. Each one adds +1 coin per sale.
- **Power-ups:** Hint, Translate, Freeze Time, Double Coins.
- **💰 GET MORE COINS:** 6 mini word games built on the toy vocabulary:
  Picture Match (nouns), Action Words (verbs), Describing Words (adjectives and opposites), Spell It, Word Sort (noun/verb/adjective) and Sentence Builder.
- 🔊 Read-aloud uses the browser's speech voice. Progress saves automatically in the browser.
- ⚙️ Teacher settings: timer on/off, sound, auto read-aloud, always show Chinese, word colours on/off, reset.

## Run it
Open `index.html` in a browser. There is no build step. To host it, turn on GitHub Pages for this repo (Settings → Pages → Deploy from branch → `main` / root).

## Files
- `index.html`: page layout
- `style.css`: styles
- `js/art.js`: SVG art for the toys, customers, shop and decorations
- `js/data.js`: toys, vocabulary and shop items (edit here to change words or prices)
- `js/game.js`: main shop game
- `js/minigames.js`: the GET MORE COINS word games
