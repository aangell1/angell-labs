# Run the Angell Labs demos

**[Open the live portfolio](https://aangell1.github.io/angell-labs/)** or click a project in the first column. Clicking an HTML file on GitHub shows its source code. The live links run the apps in your browser.

## Quick example

[Start ClutchFactor](https://aangell1.github.io/angell-labs/#clutch-factor), choose two teams, set home court and click **Run 10,000 series**. Select the 3–3 cell to see the odds going into game seven. The trained model is included.

## Launch any project

| Run online | File to open after downloading | Source, setup and tests |
| --- | --- | --- |
| [Garage Wars](https://aangell1.github.io/angell-labs/#garage-wars) | `garage-wars.html` | [README](https://github.com/aangell1/garage-wars#readme) |
| [ClutchFactor](https://aangell1.github.io/angell-labs/#clutch-factor) | `clutch-factor.html` | [README](https://github.com/aangell1/clutch-factor#readme) |
| [Reflex Arcade](https://aangell1.github.io/angell-labs/#reflex-arcade) | `reflex-arcade.html` | [README](https://github.com/aangell1/reflex-arcade#readme) |
| [IronIQ](https://aangell1.github.io/angell-labs/#iron-iq) | `iron-iq.html` | [README](https://github.com/aangell1/iron-iq#readme) |
| [SoundMatch](https://aangell1.github.io/angell-labs/#sound-match) | `sound-match.html` | [README](https://github.com/aangell1/sound-match#readme) |
| [TimeMachine](https://aangell1.github.io/angell-labs/#time-machine) | `time-machine.html` | [README](https://github.com/aangell1/time-machine#readme) |
| [EscapePlan](https://aangell1.github.io/angell-labs/#escape-plan) | `escape-plan.html` | [README](https://github.com/aangell1/escape-plan#readme) |
| [Ink Rush](https://aangell1.github.io/angell-labs/#digit-lab) | `digit-lab.html` | [README](https://github.com/aangell1/digit-lab#readme) |
| [Policy Replay](https://aangell1.github.io/angell-labs/#policy-replay) | `engineering.html` | [README](https://github.com/aangell1/policy-replay#readme) |
| [Demand Backtest](https://aangell1.github.io/angell-labs/#demand-backtest) | `engineering.html` | [README](https://github.com/aangell1/demand-backtest#readme) |
| [Response Audit](https://aangell1.github.io/angell-labs/#response-audit) | `engineering.html` | [README](https://github.com/aangell1/response-audit#readme) |

## Run on your computer

1. [Download the ZIP](https://github.com/aangell1/angell-labs/archive/refs/heads/main.zip) and extract it first.
2. Open `angell-labs-main/index.html` for the full website or double-click an HTML file inside `demos/`.
3. In `engineering.html`, select **Policy Replay**, **Demand Backtest** or **Response Audit**. Each tool starts with sample data.

All demos work offline. The source links require internet access. Local scores and logs depend on browser storage.

## Optional local server

With Git and Python 3 installed, run these commands in a terminal.

```sh
git clone https://github.com/aangell1/angell-labs.git
cd angell-labs
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/) or [ClutchFactor on localhost](http://127.0.0.1:8000/demos/clutch-factor.html). On Windows, use `py -m http.server 8000 --bind 127.0.0.1` if Python is installed through the Windows launcher. Press Ctrl+C to stop.

[Build and browser test instructions](../README.md#run-from-a-clean-clone)
