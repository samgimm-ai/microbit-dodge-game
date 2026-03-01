// Micro:bit Dodge Game
// Paste into the JavaScript tab in MakeCode editor (https://makecode.microbit.org/)

// === Game Variables ===
let playerX = 2          // Player X position (0~4, start: center)
let obstacles: number[] = []  // Obstacle X position array (one per row)
let obstacleY: number[] = []  // Obstacle Y position array
let score = 0
let gameOver = false
let speed = 300           // Game speed (ms) - lower is faster
let demoMode = false      // Demo mode flag
let waitingToStart = true // Ready screen flag

// === Button Input ===
input.onButtonPressed(Button.A, function () {
    if (demoMode) {
        // Exit demo, start real game
        gameOver = true
        demoMode = false
    } else if (!gameOver && !waitingToStart && playerX > 0) {
        playerX -= 1
    }
})

input.onButtonPressed(Button.B, function () {
    if (demoMode) {
        // Exit demo, start real game
        gameOver = true
        demoMode = false
    } else if (!gameOver && !waitingToStart && playerX < 4) {
        playerX += 1
    }
})

// Press A+B to restart or start demo
input.onButtonPressed(Button.AB, function () {
    if (waitingToStart) {
        startDemo()
    } else if (gameOver) {
        startGame()
    }
})

// === Ready Screen ===
function showReady() {
    waitingToStart = true
    basic.showString("A+B")
}

// === Start Game ===
function startGame() {
    waitingToStart = false
    demoMode = false
    playerX = 2
    obstacles = []
    obstacleY = []
    score = 0
    gameOver = false
    speed = 300
    basic.showString("3")
    basic.showString("2")
    basic.showString("1")
    basic.showString("GO")
    gameLoop()
}

// === Demo Mode ===
function startDemo() {
    waitingToStart = false
    demoMode = true
    playerX = 2
    obstacles = []
    obstacleY = []
    score = 0
    gameOver = false
    speed = 300
    basic.showString("DEMO")
    demoLoop()
}

// AI auto-play: find the safest column to move toward
function demoAI() {
    // Check which columns have obstacles closest to the player (row 3 or 4)
    let danger = [0, 0, 0, 0, 0]
    for (let i = 0; i < obstacles.length; i++) {
        if (obstacleY[i] >= 2) {
            danger[obstacles[i]] += 1
        }
    }
    // Move away from danger
    if (danger[playerX] > 0) {
        if (playerX > 0 && danger[playerX - 1] <= danger[playerX]) {
            playerX -= 1
        } else if (playerX < 4 && danger[playerX + 1] <= danger[playerX]) {
            playerX += 1
        }
    }
}

function demoLoop() {
    while (!gameOver) {
        // Move obstacles down
        for (let i = obstacleY.length - 1; i >= 0; i--) {
            obstacleY[i] += 1
            // Remove obstacles that went off screen
            if (obstacleY[i] > 4) {
                obstacles.splice(i, 1)
                obstacleY.splice(i, 1)
                score += 1
            }
        }

        // Spawn new obstacle randomly (70% chance)
        if (Math.randomRange(1, 10) <= 7) {
            obstacles.push(Math.randomRange(0, 4))
            obstacleY.push(0)
        }

        // AI controls the player
        demoAI()

        // Collision check
        for (let i = 0; i < obstacles.length; i++) {
            if (obstacles[i] == playerX && obstacleY[i] == 4) {
                gameOver = true
            }
        }

        if (gameOver) break

        // Draw screen
        basic.clearScreen()

        // Draw obstacles (dim brightness)
        for (let i = 0; i < obstacles.length; i++) {
            led.plotBrightness(obstacles[i], obstacleY[i], 30)
        }

        // Draw player (medium brightness to distinguish from real play)
        led.plotBrightness(playerX, 4, 128)

        // Gradually increase speed
        if (speed > 150) {
            speed -= 2
        }

        basic.pause(speed)
    }

    // Demo ended - go back to ready screen or start real game
    basic.clearScreen()
    if (demoMode) {
        // Demo ended naturally (game over)
        basic.showIcon(IconNames.Skull)
        basic.pause(1000)
        basic.showString("Score:" + score)
        demoMode = false
        showReady()
    } else {
        // Player pressed a button to exit demo - start real game
        startGame()
    }
}

// === Main Game Loop ===
function gameLoop() {
    while (!gameOver) {
        // Move obstacles down
        for (let i = obstacleY.length - 1; i >= 0; i--) {
            obstacleY[i] += 1
            // Remove obstacles that went off screen
            if (obstacleY[i] > 4) {
                obstacles.splice(i, 1)
                obstacleY.splice(i, 1)
                score += 1
            }
        }

        // Spawn new obstacle randomly (70% chance)
        if (Math.randomRange(1, 10) <= 7) {
            obstacles.push(Math.randomRange(0, 4))
            obstacleY.push(0)
        }

        // Collision check
        for (let i = 0; i < obstacles.length; i++) {
            if (obstacles[i] == playerX && obstacleY[i] == 4) {
                gameOver = true
            }
        }

        if (gameOver) break

        // Draw screen
        basic.clearScreen()

        // Draw obstacles (dim brightness)
        for (let i = 0; i < obstacles.length; i++) {
            led.plotBrightness(obstacles[i], obstacleY[i], 30)
        }

        // Draw player (bright)
        led.plotBrightness(playerX, 4, 255)

        // Gradually increase speed
        if (speed > 150) {
            speed -= 2
        }

        basic.pause(speed)
    }

    // Game over
    basic.clearScreen()
    basic.showIcon(IconNames.Skull)
    basic.pause(1000)
    basic.showString("Score:" + score)
    basic.showString("A+B")
}

// === Start! ===
showReady()
