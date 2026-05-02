controller.A.onEvent(ControllerButtonEvent.Repeated, function () {
    mySprite = sprites.create(assets.image`Mama Dinoee`, SpriteKind.Projectile)
    myDart.throwDart()
    mySprite.sayText("DUMB BOY!!!", 5000, true)
    animation.runImageAnimation(
    mySprite,
    assets.animation`SKULL`,
    500,
    true
    )
    animation.runMovementAnimation(
    mySprite,
    animation.animationPresets(animation.waveRight),
    2000,
    true
    )
})
let myDigit: SevenSegDigit = null
let myCounter: DigitCounter = null
let myDart: Dart = null
let mySprite: Sprite = null
music.play(music.createSong(assets.song`My Song`), music.PlaybackMode.LoopingInBackground)
forever(function () {
    info.startCountdown(10000.5)
    myDart = darts.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . 3 3 3 3 3 3 3 3 3 . . . . 
        . . 3 3 8 8 8 3 3 3 3 3 . . . . 
        . . 3 8 8 8 8 3 . . . 3 . . . . 
        . . 3 8 8 8 8 3 . . . . . . . . 
        . . 3 3 3 3 3 3 . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Player, 10, 110)
    myDart.controlWithArrowKeys(true)
    myCounter = sevenseg.createCounter(SegmentStyle.Thick, SegmentScale.Full, 6)
    myDigit = sevenseg.createDigit(SegmentStyle.Thick, 10000)
    myCounter.setDigitColor(8)
    myCounter.count = Math.abs(120000)
    for (let index = 0; index < 1000000000000; index++) {
        myCounter.count += -1
        pause(-30)
    }
    music.stopAllSounds()
})
