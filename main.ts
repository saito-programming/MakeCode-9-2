function 東を向いているか (方角: number) {
    if (45 <= 方角 && 方角 < 135) {
        return 1
    } else {
        return 0
    }
}
function 西を向いているか (方角: number) {
    if (225 <= 方角 && 方角 < 315) {
        return 1
    } else {
        return 0
    }
}
function 南を向いているか (方角: number) {
    if (135 <= 方角 && 方角 < 225) {
        return 1
    } else {
        return 0
    }
}
function 北を向いているか (方角: number) {
    if (0 <= 方角 && 方角 < 45) {
        return 1
    } else if (315 <= 方角 && 方角 < 360) {
        return 1
    } else {
        return 0
    }
}
let 方角 = 0
basic.showIcon(IconNames.Yes)
basic.forever(function () {
    方角 = input.compassHeading()
    if (北を向いているか(方角) == 1) {
        basic.showString("N")
    } else if (東を向いているか(方角) == 1) {
        basic.showString("E")
    } else if (南を向いているか(方角) == 1) {
        basic.showString("S")
    } else if (西を向いているか(方角) == 1) {
        basic.showString("W")
    } else {
        basic.clearScreen()
    }
})
