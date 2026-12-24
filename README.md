# Angell Labs

[Launch Angell Labs ↗](https://aangell1.github.io/angell-labs/)

Open index.html to launch eight interactive experiences and three engineering tools. No server required. For a quick tour try Optimize in Garage Wars, switch models in Ink Rush, then replay the 2008 market year with TimeMachine.

Scores and lifting sessions use local storage where available. Clearing browser storage erases these. Music imports stay in memory. The demo does not send your inputs to a server. Data credits and assumptions appear inside individual apps.

## Browser checks

With Node.js, Google Chrome and Playwright installed, run `node smoke.cjs` here. This opens a temporary profile, runs the 11 cards, and checks layout width at 375 pixels.

## Rebuild the portfolio

In the full source bundle, keep all sibling directories together. Edit the standalone apps in their respective index.html files. Run `python3 bundle.py` to regenerate the homepage with embedded apps. For changes to the original three demos, first regenerate Analytics Lab.html using the parent build.py. For Ink Rush, run its train.py first. The distributed index.html works independently.

## School projects

[Browse the archive](https://aangell1.github.io/angell-labs/#school) for nine original repositories spanning coursework and early projects. The site links directly to the existing code and project archives.
