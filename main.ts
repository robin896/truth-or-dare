function truth_or_dare () {
    truth_or_dare2 = game.askForNumber("" + players[turn] + ", truth or dare?", 1)
    if (truth_or_dare2 == 0) {
        outcome = game.askForNumber(truths._pickRandom(), 1)
        if (outcome == 0) {
            game.splash("failure")
        } else if (outcome == 1) {
            score[turn] = score[turn] + 1
            game.splash("good boy")
        } else {
            truth_or_dare()
        }
    } else if (truth_or_dare2 == 1) {
        outcome = game.askForNumber(dares._pickRandom(), 1)
        if (outcome == 0) {
            game.splash("failure")
        } else if (outcome == 1) {
            score[turn] = score[turn] + 1
            game.splash("good boy")
        } else {
            truth_or_dare()
        }
    } else {
        truth_or_dare()
    }
}
let outcome = 0
let truth_or_dare2 = 0
let turn = 0
let score: number[] = []
let players: string[] = []
let dares: string[] = []
let truths: string[] = []
scene.setBackgroundColor(8)
truths = [
"what is your weirdest habit",
"you got lucky, skip",
"do you regret picking truth?",
"pass or smash: pikachu",
"pass or smash: the person next to you",
"kiss marry kill: pikachu, closest person to you, and hatsune miku",
"kiss marry kill: your mom, Le bron, hatsune miku ",
"how much aura do you have?",
"are you skibidi",
"do you watch skibidi toilet?",
"what is your favorite book series?",
"you got unlucky, forfeit",
"the truth is you pick dare",
"have you ever stolen anything?",
"what was your last dream like?",
"the truth is you chose dare",
"if you could talk to someone, who would it be?",
"when was the last time you wet your bed?",
"when was the last time you mewed",
"do you like the smell of dirty socks?",
"did you wear deodorant today?",
"what is your favorite movie"
]
dares = [
"wear your socks on your hands for the rest of the game",
"don't blink for 30 seconds",
"pick truth next time",
"pick dare next time",
"you got lucky, skip",
"tell the closest person to you \"6-7\"",
"do whatever the closest person to you says for 3 min",
"prank call a random number",
"improvise you own stand-up comedy for 5 min",
"rizz up the closest person to you",
"you got unlucky, forfeit",
"can't talk for the rest of the game",
"pick truth",
"pick another dare",
"try to hypnotize one willing person of your choosing",
"instantly skip a dare or truth of your choosing",
"g-mail a rizzing guide to someone of your choosing",
"DANCE CONTEST!!!",
"mew",
"fart as loud as you can",
"put on deodorant",
"don't move for 30 sec"
]
players = []
score = []
game.splash("Ready?")
let howmanyplayers = game.askForNumber("how many players")
for (let index = 0; index < howmanyplayers; index++) {
    players.push(game.askForString("name your self"))
    score.push(0)
}
let rounds = game.askForNumber("how many rounds do you want to play?", 2)
game.splash("(0 for truth and 1 for dare)")
for (let index = 0; index < rounds; index++) {
    game.splash("0 for forfeit, 1 for success, 2 for can't do")
    turn = 0
    for (let index = 0; index < howmanyplayers; index++) {
        truth_or_dare()
        turn += 1
    }
}
turn = 0
for (let index = 0; index < howmanyplayers; index++) {
    game.splash("" + players[turn] + " got " + score[turn] + " out of " + rounds + " points.")
    turn += 1
}
game.splash("gg")
game.reset()
