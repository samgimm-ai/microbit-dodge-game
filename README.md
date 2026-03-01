# Micro:bit Dodge Game

A simple dodge game for BBC micro:bit built with MakeCode.

## How to Play

- **Button A**: Move left
- **Button B**: Move right
- Dodge the falling obstacles to survive as long as possible
- The game gets faster over time

## Features

- 5x5 LED display gameplay
- Player displayed at full brightness, obstacles at dim brightness
- Increasing difficulty as speed ramps up
- Score tracking
- **Demo mode**: Press A+B on the ready screen to watch an AI play

## Getting Started

### Option 1: MakeCode Editor (JavaScript)
1. Open https://makecode.microbit.org/
2. Create a new project
3. Switch to the **JavaScript** tab
4. Paste the contents of `main.js`
5. Click **Download** to flash to your micro:bit

### Option 2: MakeCode Editor (Blocks)
- See [BLOCKS_GUIDE.md](BLOCKS_GUIDE.md) for a step-by-step block coding guide
- See [QUICKSTART.md](QUICKSTART.md) for a quick reference

## Controls

| State | Button | Action |
|-------|--------|--------|
| Ready screen | A+B | Start demo mode |
| Demo mode | A or B | Exit demo, start game |
| In game | A | Move left |
| In game | B | Move right |
| Game over | A+B | Restart |

## Useful Links

- MakeCode Editor: https://makecode.microbit.org/
- Micro:bit Official Guide: https://microbit.org/get-started/
