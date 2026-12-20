# Four

Peer-to-peer four in a row for two, played in the browser at [mco.dev/four](https://mco.dev/four/).

It is a static app with no build step: open `index.html` from any web server. The two players connect directly to each other using [PeerJS](https://peerjs.com/) (vendored in `vendor/`).

- `rules.js`: the game (dropping discs, four in a row, a full board)
- `board.js`: draws the board and turns clicks, taps and keys into moves
- `net.js`, `ice.js`: the link between the two browsers
- `bot.js`: the computer opponent (Easy, Medium or Hard), which stands in for the link and plays the other side, searching a few moves ahead
- `app.js`: the lobby, game flow, rematches and score, chat, video and settings
- `languages/`: all the text, in English, French, Spanish and German. `i18n.js` puts it on the page.
- `build/check-i18n.mjs`: finds missing or mismatched translations. Run it after changing any text.

This repo is mounted in [mco-gh/mco.dev](https://github.com/mco-gh/mco.dev) as a git submodule at `static/four`. After pushing a change here, update the submodule pointer there to publish it:

```bash
cd mco.dev
git submodule update --remote static/four
git commit -am "Update four"
git push
```

## Install on a phone

The app is an installable web app: `manifest.webmanifest` describes it, and `sw.js`
is a network-first service worker, so it is always current when online and still
opens offline. Nothing needs bumping on release. The icons in `icons/` are rendered
from the SVG sources by `bash build/icons/render.sh` (needs Google Chrome).

## Connecting through firewalls

Two browsers usually connect directly, with help from a public STUN server. When they
can't (mobile data, strict routers, browsers that block local connections), a TURN
relay run by [Metered](https://www.metered.ca/) carries the traffic. `ice.js` fetches
its credentials from `/api/turn`, a Netlify Function in the mco.dev repo;
if that isn't available it falls back to STUN only. If no route forms within 20
seconds, the app says so instead of waiting forever.

## License

Code by Marc Cohen is licensed under the [Apache License 2.0](LICENSE). If you
redistribute it or build on it, keep the [NOTICE](NOTICE) file with your copy, as the
license requires. I'd also appreciate a credit in your README and on any website or app
you make from it, such as: *Based on [Four](https://github.com/mco-gh/four) by Marc Cohen.*
Third-party code and data keep their own licenses, as noted above and in `vendor/`.
