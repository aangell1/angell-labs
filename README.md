# Angell Labs

[Live portfolio](https://aangell1.github.io/angell-labs/) · [Engineering](https://aangell1.github.io/angell-labs/#engineering) · [School projects](https://aangell1.github.io/angell-labs/#school) · [Browser checks](https://github.com/aangell1/angell-labs/actions/workflows/portfolio.yml)

## How to run the projects

**[Launch all projects in your browser](https://aangell1.github.io/angell-labs/)** or **[open ClutchFactor directly](https://aangell1.github.io/angell-labs/#clutch-factor)**. No account, installation or API key is required. Choose **Playground** for the eight apps or **Engineering** for the three data tools. **School Projects** links to the original coursework repositories.

**[See all 11 launch links and individual run instructions](demos/README.md)**

### Run offline without a terminal

1. [Download the portfolio ZIP](https://github.com/aangell1/angell-labs/archive/refs/heads/main.zip) and extract it.
2. Open the extracted `angell-labs-main` folder.
3. Double-click `index.html` to launch the portfolio in your browser. To run just one app, open its HTML file in `demos/`.

GitHub displays HTML as source code when you click a file in the repository. Use the launch links above to play online. Python and Node.js are only needed for development or tests.

Eleven experiments by Austin Angell in simulation, machine learning and data systems. Open any demo to change an input, inspect a result and follow **Source** to its implementation. The entire portfolio runs from one HTML file.

[![Angell Labs project picker](preview.jpg)](https://aangell1.github.io/angell-labs/)

## A three-minute walkthrough

| Open | Experiment | What to watch |
| --- | --- | --- |
| [Garage Wars](https://aangell1.github.io/angell-labs/#garage-wars) | Optimize, race, then scrub the replay. | Where does the lead change? Compare the interpolated checkpoint gaps. |
| [ClutchFactor](https://aangell1.github.io/angell-labs/#clutch-factor) | Choose a 3–3 score. | The series probability collapses to the next game's probability. |
| [Ink Rush](https://aangell1.github.io/angell-labs/#digit-lab) | Choose Model lab, then vary the score cutoff. | Compare the errors avoided with the number of predictions skipped. |
| [Response Audit](https://aangell1.github.io/angell-labs/#response-audit) | Open the scaling comparison. | Compare three CLI execution plans, including a disk-backed index for unordered exports. |

The Featured tab highlights these four experiments. The [full playground](https://aangell1.github.io/angell-labs/#playground) contains all eight interactive apps.

## Four projects to start with

### 1. [Response Audit](https://github.com/aangell1/response-audit) · How much data fits in memory?

A migration can change the order of API responses. For unordered exports, the Python CLI indexes both streams by ID. For ordered exports it advances two cursors and emits changes as it reads. In a local benchmark with 50,000 records on each side, both algorithms found the same 500 differences. Peak traced Python allocations were 48,432 KiB for indexing and 56 KiB for streaming. The already sorted input matters. The benchmark excludes sorting, OS caches and the process baseline.

[Inspect sample differences](https://aangell1.github.io/angell-labs/#response-audit) · [Read the merge algorithm](https://github.com/aangell1/response-audit/blob/main/audit.py) · [Reproduce the benchmark](https://github.com/aangell1/response-audit/blob/main/benchmark.py)

### 2. [ClutchFactor](https://github.com/aangell1/clutch-factor) · Can we check the simulation independently?

Set the 1996 Bulls against the 2015 Warriors on a neutral court. At seed 42, the Bulls win 62.9% of simulated series. A dynamic program that propagates probability across possible series scores puts the chance at 62.4%. Change the seed and watch the simulated answer move around the exact one.

The model uses pregame Elo and venue. Its historical validation covers 5,018 games from 2012–15. Exact agreement would verify the simulation under its assumptions. Predicting real outcomes across eras is a separate question.

[Run the matchup](https://aangell1.github.io/angell-labs/#clutch-factor) · [Model training](https://github.com/aangell1/clutch-factor/blob/main/train.py) · [Symmetry and probability tests](https://github.com/aangell1/clutch-factor/blob/main/engine.test.cjs)

### 3. [Garage Wars](https://github.com/aangell1/garage-wars) · Which upgrades are worth buying?

With the MX-5 and 42,000 credits, press **Optimize**. The best simulated build costs 41,800 and finishes in 11.12 seconds. The optimizer evaluates 9,009 setups per chassis, keeps the cheapest way to attain each improving time, and binary-searches the result for later budget changes. Exhaustive ranking checks the answers at 79 budgets per chassis.

[Try a build](https://aangell1.github.io/angell-labs/#garage-wars) · [Physics and search](https://github.com/aangell1/garage-wars/blob/main/index.html) · [Exhaustive comparison](https://github.com/aangell1/garage-wars/blob/main/engine.test.cjs)

### 4. [Ink Rush](https://github.com/aangell1/digit-lab) · When does a model fail?

Draw a digit or select a mistake in **Model lab**. Switch between logistic regression and a neural network on identical pixels. The network made 85 mistakes versus 94 for the baseline on 1,797 digits from 13 writers outside training. Handwriting with a mouse differs from these source images. The measured 95.27% network accuracy applies to the dataset.

[Play Ink Rush](https://aangell1.github.io/angell-labs/#digit-lab) · [Training and weight export](https://github.com/aangell1/digit-lab/blob/main/train.py) · [Evaluation checks](https://github.com/aangell1/digit-lab/blob/main/test_train.py)

## More experiments

| Live demo | Try this | Repository |
| --- | --- | --- |
| [Reflex Arcade](https://aangell1.github.io/angell-labs/#reflex-arcade) | Try the UTC daily challenge or score ten precision shots. | [Timing and scoring](https://github.com/aangell1/reflex-arcade) |
| [IronIQ](https://aangell1.github.io/angell-labs/#iron-iq) | Compare the next-set estimate with its historical error. | [Rolling regression](https://github.com/aangell1/iron-iq) |
| [SoundMatch](https://aangell1.github.io/angell-labs/#sound-match) | Compare two listeners who share a genre but no artists. | [Similarity metrics](https://github.com/aangell1/sound-match) |
| [TimeMachine](https://aangell1.github.io/angell-labs/#time-machine) | Replay 2008, then compare 46 overlapping ten-year periods. | [Historical returns](https://github.com/aangell1/time-machine) |
| [EscapePlan](https://aangell1.github.io/angell-labs/#escape-plan) | Zero out all preferences to rank sample trips by cost. | [Geographic scoring](https://github.com/aangell1/escape-plan) |
| [Policy Replay](https://aangell1.github.io/angell-labs/#policy-replay) | Find two applicants who swap outcomes while the total stays flat. | [Rule regression](https://github.com/aangell1/policy-replay) |
| [Demand Backtest](https://aangell1.github.io/angell-labs/#demand-backtest) | Vary forecast lead and compare signed bias with mean absolute error. | [Forecast evaluation](https://github.com/aangell1/demand-backtest) |

[School Projects](https://aangell1.github.io/angell-labs/#school) links to nine original repositories covering coursework and early projects. They retain their own histories and are outside the interactive test suite.

## Run from a clean clone

Open index.html directly, or serve this directory over localhost. Python 3.12 is sufficient for the build. The browser requires no backend, API token or package installation.

```sh
git clone https://github.com/aangell1/angell-labs.git
cd angell-labs
python3 bundle.py
git diff --exit-code index.html
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/). Stop the server with Ctrl+C.

## Architecture and trade-offs

| File | Role |
| --- | --- |
| [catalog.json](catalog.json) | Ordered project metadata and repository slugs |
| [home.in](home.in) | Gallery, deep links, original vector artwork and project dialog |
| [demos/](demos/) | Eight standalone app snapshots and a shared engineering interface |
| [bundle.py](bundle.py) | Embed the snapshots as escaped JSON and produce index.html |
| [smoke.cjs](smoke.cjs) | Drive the actual bundled UI with Playwright |

An iframe loads the selected document from memory, keeping the apps' DOM and global variables separate. Closing it discards the current view. This is a same-origin design for trusted project code. All snapshots ship on the initial load, which makes offline demos simple at the cost of up-front bytes and duplicated source. New versions require a rebuild.

To update an app, replace its snapshot in demos/ and rerun the build. With all eight standalone repositories and the generated Analytics Lab.html beside this checkout, `python3 bundle.py --refresh` copies those sources automatically. Commit the snapshots and rebuilt index.html together. GitHub Pages serves main from the root. The test workflow runs independently of deployment.

## Test the portfolio

With Node 22 and Google Chrome installed, run the following from the repository root.

```sh
npm install --no-save playwright@1.56.1
node smoke.cjs
node smoke.cjs https://aangell1.github.io/angell-labs/
```

[Continuous integration](.github/workflows/portfolio.yml) checks for build drift and uses the Ubuntu 24.04 runner’s Chrome installation through Playwright. The suite opens each demo, checks representative outputs, verifies 375-pixel layout widths and counts the nine archive links. Individual repositories test their algorithms separately. Browser automation does not establish accessibility compliance or validate every physical device.

## Data and privacy

The project READMEs document original sources, evaluation splits and assumptions. Basketball ratings and financial returns are historical. Race physics, travel costs, training goals and music tags are simplified models. The engineering examples use synthetic records. No employer systems or customer data are required.

The apps process inputs locally. Game scores and personal lifting entries can persist in browser storage. Music imports remain in the page's memory. Clearing site data removes local progress. GitHub Pages serves the site, and following external links opens the respective service.
