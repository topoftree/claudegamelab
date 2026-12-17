# claudegamelab

A collection of small games written in plain HTML. Each game runs from a single self-contained file: just open it in a browser.

## Firefly Night Watch (萤火守夜人)

**Play it:** https://topoftree.github.io/claudegamelab/firefly-night/ · [source](firefly-night/index.html)

![Firefly Night Watch: a pixel-art hero fights two shadow creatures in a glowing mushroom forest, beside a hanging lantern and the title](firefly-night/social-preview.png)

A real-time action RPG in detailed pixel art, in Chinese and English. The game starts in English; the **English / 中文** button on the title screen and in the pause menu switches at any time, and the game remembers your choice. The game's name follows the language too: the tab title, and the app name when you install it (**Firefly Night** in English, **萤火守夜人** in Chinese).

The watch lamp on the hilltop has gone out, and its eight embers are scattered across the land. You carry a lantern whose light is also your life. You fight your way through shadows, light the stone lanterns, win back the embers, and finally guard the watch lamp until dawn.

### Fighting

- **Melee:** a three-hit combo with hitstop, slashing arcs and sparks. Hold attack to charge a spinning slash; you can't be hit while it spins.
- **Dodge:** a perfect dodge, made just as a blow lands, slows time for a moment.
- **Spells:** three spells are fired from the fireflies in your jar:
  - Firefly Bolt (gold) also heals a little light.
  - Blaze (red) burns.
  - Frost Bloom (blue) freezes.
- **Enemies:** ten kinds of shadow, some weak to one colour: minions, wolves, brutes, bats, crystal beetles, flame spirits, mushroom puppets, stone guards, star wraiths and frost wolves. There are also stronger elite versions and shadow archer towers.
- **Bosses:** four guardians, each with its own attack pattern: the Mushroom Mother, the Stone General, the Fallen Star King and the Frost Wolf King. The Great Shadow waits at the Mountain Temple. The Old Capital has a three-wave trial arena.
- **Combo counter:** long combos are counted and damage numbers pop up. Lamplight burns small shadows away.

### Growing stronger

- **Levels:** you earn experience and level up.
- **Firefly stones:** you trade them at the lampsmith's shop for:
  - a whetstone for your blade
  - bamboo armour
  - a longer wick
  - a bigger firefly jar
  - wind-chime shoes
  - a bamboo slingshot
- **Relics:** each southern guardian drops a relic.
  - The Spore of Renewal restores light on every kill.
  - Blade Intent brings more critical hits and faster charging.
  - The Star Core makes your next hit after a perfect dodge a critical hit.
  - The Frost Heart adds 30 to your maximum light and protects you from freezing and slowing.

### The world

The map is 200×232 tiles and has 13 regions.

The first nine regions are the Meadow, Bamboo Grove, Mirror Lake, Misty Marsh, Mountain Temple, Maple Gorge, Crystal Cave, Sea Cliff and Watch Hill. The south adds four more: the Fungus Forest, the Old Capital, the Star Crater and the Frost Wood.

Each region has its own puzzle:
- In the Maple Gorge you turn bronze mirrors to guide moonlight.
- In the Crystal Cave you wake six crystals.
- On the Sea Cliff you freeze the sea and light three beacons.
- In the Bamboo Grove you lead a lost fox cub home.

The land also holds:
- 42 stone lanterns
- 42 treasure chests, six of them hidden behind cracked rocks and ice walls, and one you can only reach by swimming
- 8 pages of the night watcher's journal
- 49 pots to smash
- a hot spring
- 27 stamps to collect

You can fly between lit lanterns from the map. Progress is saved automatically.

### Horses, the river and the boat

A river rises from a spring north of the Meadow, runs south through the Meadow, then turns east past the Old Capital and the Star Crater and out to sea. Roads cross it on wooden bridges.

- **The boat:** the ferryman at the jetty below the rapids lends you his boat. Push the joystick (or the arrow keys) to row, and press A or X for a strong stroke. The current carries you downstream, so going with it is much quicker than going against it. Press A at the bank to step ashore. The boat slips under the bridges and stays where you leave it; if you leave it far away, the ferryman brings it back to the jetty. Above the rapids the stream is too shallow for it.
- **Swimming:** the otter on the island in the river's wide pool teaches you to swim. After that you can swim anywhere in the river. You move more slowly, the current pushes you along, and A gives a strong stroke. You can't fight in the water, but you can still cast spells. A chest on a sandbar in the spring pool can only be reached by swimming.
- **Horses:** the village's chestnut horse is yours from the start: walk up to it and press A. On horseback you are much faster, and you can still fight and cast. Press X to get down; the horse waits where you leave it and shows on the map. Horses won't go into caves, temples, water or onto the sky bridges. If you fly to a lantern on horseback, the horse comes too, unless the lantern is somewhere a horse can't go.
- **The white horse:** north of the Star Crater a shy white horse grazes. Run at it, dodge or fight near it and it bolts. Stand still and it comes over to you; then press A to tame it. It is faster than the chestnut.

### Day, night and weather

A full day lasts 12 minutes, with dawn and dusk light. The weather changes between clear, cloudy, overcast, rain, thunderstorms and fog; in the Frost Wood it snows instead.

- **At night** it is darker, shadows notice you from farther away, and archers shoot faster.
- **In daylight** you take a little less damage.
- **Music:** a generative ambient score is synthesised live with Web Audio. It shifts with each region's mood, the time of day, the rain and the fighting.
- **Controls:** the joystick, the A/B/X/Y keys and the small buttons are drawn in the same pixel art as the game, at the same pixel size, with a band of pixel sky behind them. They change with the hour, the weather and what is happening.
  - Night turns them indigo, with stars and fireflies in the joystick's well, stars in the sky behind and the keys glowing softly.
  - Dawn turns them rose and dusk turns them amber.
  - By day they are blue, with a glint of sun sweeping across.
  - Under cloud they turn grey, and a cloud's shadow passes over them.
  - In the rain, beads of water run down the keys, ripples spread in the joystick's well and rain falls behind them; in fog, mist drifts over them.
  - In the Frost Wood's snow, caps of snow settle on the keys and the rim of the joystick, and flakes fall behind them.
  - In the Crystal Cave, crystals glint; in the Fungus Forest, spores drift up.
  - In a boss fight the rims turn red, the keys glow red and embers rise; in a trial they turn gold and a light runs round the joystick's rim.
  - A hit flashes them red, a level up sparkles gold, low light dims them and makes them flicker, fainting turns them grey, and the finale fills them with golden fireflies.
  - They flash white when lightning strikes.

### Turn the screen

Some places only open when you hold the world the right way. On a phone that means turning the phone; on a computer, a tall window counts as tall, and R (or the right stick's click) stands a wide window up:
- The Fungus Forest's mycelium bridges grow only when the screen is wide.
- The Star Crater's star bridges light up only when it is tall. If you turn back halfway across, you fall.
- In the Old Capital's Hourglass Palace, the sand gates obey the screen's orientation.
- The owl in the Frost Wood only talks to you once you are upright.
- At the very end, you turn the screen to bring the dawn.

On a phone or tablet, just rotate the device. On a computer, press **R** to switch to a tall view. With a gamepad, press the right stick (R3).

### Controls

| | Touch | Keyboard / mouse | Gamepad |
|---|---|---|---|
| Move | left joystick | WASD or arrow keys | left stick or d-pad |
| Attack (hold to charge) | A | J, E or Space / left mouse button | A or RT |
| Cast spell | B | K / right mouse button (aims at the pointer) | X or RB, aim with the right stick |
| Dodge | X | L or Shift | B or LT |
| Ride, board the boat, step ashore | A beside a horse, the boat or the bank | J, E or Space | A or RT |
| Get off the horse; row harder | X | L or Shift | B or LT |
| Switch spell | Y | I or Q (U goes back) | Y (LB goes back) |
| Tall / wide view | rotate the device | R | R3 |
| Map, pause | on-screen buttons | M, P | Back, Start |
| Fullscreen | on-screen button | F | |

Gamepad notes:
- Gamepads use the standard mapping and work only while the window is wider than it is tall.
- When a gamepad is connected, the on-screen joystick and buttons hide and the picture fills the width of the screen.
- In menus, the stick moves the focus, A confirms and B goes back.

### Vibration

On a phone that can vibrate (Android with Chrome, for example), the game gives haptic feedback. With a gamepad in your hands, the gamepad's motors rumble instead and the phone stays still.

- **Controls:** a key gives a short tap when you press it. The joystick ticks when you touch it and clicks like a notch when the knob reaches the rim and as it passes each of the eight directions.
- **Fighting:** swings, hits, critical hits, kills, charged attacks, perfect dodges, parries and spells each have their own pattern. Getting hurt is a hard jolt. A guardian's roar and a boss falling are the strongest.
- **Ground:** each stride ticks with the feel of the ground underfoot: soft on grass, grainy on sand, crunchy on snow and leaves, sharp on stone, hollow on wooden bridges, sloshing in shallow water, squelching in the marsh, glassy on the star bridge and slick on ice. Stepping onto a new kind of ground gives a firmer first step. On horseback you feel the hooves instead, a double beat at a gallop; swimming has a slow, soft stroke, and the oars give a pull with each stroke.
- **Events:** lighting a lamp, finding an ember, opening a chest, levelling up, earning a stamp, a gate opening, thunder, turning the screen and the dawn all have their own pattern. When your light runs low, a slow heartbeat warns you.

Stronger feedback is never cut off by weaker feedback, so a footstep can't interrupt a hit. Turn vibration on or off with the Vibration switch on the title screen or in the pause menu; the choice is remembered. Browsers block vibration in pages embedded from another site, and iPhones don't offer it to web pages.

### Install it as an app

Ways to install:
- **Chrome or Edge on a computer:** click the install icon at the right end of the address bar, or find the install option in the browser menu (in Chrome it is under **Cast, save and share**). If you choose **Create shortcut** instead, tick **Open as window**.
- **Android:** open Chrome's menu and choose **Add to Home screen → Install** (or **Install app**).
- **In the game:** use the 安装 button, which appears in the bottom bar when the browser allows it.
- **iPhone or iPad:** use Safari's **Share → Add to Home Screen**. The game then opens without Safari's toolbars.

The installed game opens fullscreen. On a computer it goes fullscreen at your first click or key press, because browsers only allow fullscreen after you interact with the page. A service worker keeps a copy of the game, so it also opens offline.

On a phone held upright, fullscreen lets the picture run all the way to the top, behind the front camera, and the status bar floats over it, split to the two sides of the camera so the middle stays clear. The camera sits in a small dark spot with a bronze ring, which stops a little short of the screen's top edge, and a lantern hangs from it on a cord. The lantern glows as bright as your light and warms the picture below it. It sways when you run or take a hit, gutters when your light runs low, and goes dark when it runs out. It hangs on a real rope that stretches a little and springs back: tilt the phone and it swings to stay pointing at the real ground, shake it sideways and it lags behind, jerk it up or down and the lantern bounces on its cord while the slack rope bends.

On a phone held sideways, the picture takes the whole height of the screen. The place, goal, level and clock sit at the top of the left column, with the joystick and its buttons below them; the light meter and counters sit at the top of the right column, with the A/B/X/Y keys below them. The controls stay close to the screen's edges, so nothing covers the game. Connect a gamepad and the on-screen controls go away: in fullscreen the picture then fills the whole screen.

The browser's pull-down-to-refresh and the page's rubber-band bounce are switched off, so a swipe that starts anywhere on the screen only moves the game. The help, collection and shop panels still scroll. A thumb that lands just outside the joystick's ring still takes the joystick.

Held sideways in fullscreen, the front camera is in a side wall, so the lantern becomes a wall lantern. The camera is the boss of a wrought-iron bracket: an arm with a scroll under it reaches out from the camera, and the lantern hangs from its tip on a short chain. It sits in the side panel between the buttons and the joystick, or over the edge of the picture when a gamepad is connected, and it moves to the other side when you turn the phone around. It still glows as bright as your light and swings like the upright one: tilt the phone and it hangs toward the real ground, shake it and it lags behind, jerk it up or down and it bounces on the chain. The iron takes the colours of the joystick's rim, so it changes with the time of day, the weather and the fight; its rivets glow red in a boss fight and gold in a trial.

Saves from version 4 don't carry over: version 5 starts a new long night.

### Link preview

When you share the game's link, chat apps and social sites show a preview card with [social-preview.png](firefly-night/social-preview.png) (1280×640): a real scene from the fungus forest with the title, the lantern and a play button. The page carries Open Graph and Twitter Card tags that point to it.

To show the same picture for this repository on GitHub, open the repository's **Settings → General → Social preview → Edit → Upload an image** and choose that file. GitHub only takes it from that page.

## Copyright

© 2026 topoftree. All rights reserved.

The code, pixel art, music, story and text of the games in this repository belong to the author. No licence is granted. You may play the games and read the source here, but you may not copy, modify, redistribute or reuse them, in whole or in part, without written permission.

The games load three fonts from Google Fonts: Noto Sans SC, ZCOOL QingKe HuangYou and Silkscreen. These fonts are under the SIL Open Font License and are not covered by this notice.
