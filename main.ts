// Premier joueur (bouton A)
input.onButtonPressed(Button.A, function () {
    if (jeuTermine) {
        // Si le jeu est terminé, ne rien faire
        return
    }
    nombre1 = Math.randomRange(1, 50)
    basic.showString("J1:")
    basic.showNumber(nombre1)
    basic.pause(500)
    // Vérifier si le nombre est pair
    if (nombre1 % 2 == 0) {
        basic.showIcon(IconNames.Happy)
        // Augmenter le score de 1
        score1 += 1
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1000)
    // Afficher le score actuel
    basic.showString("S1:" + score1)
    basic.pause(500)
    basic.clearScreen()
    // Vérifier si quelqu'un a gagné
    verifierVictoire()
})
// Fonction pour vérifier si le jeu est terminé
function verifierVictoire () {
    if (score1 >= 5) {
        jeuTermine = true
        basic.clearScreen()
        basic.pause(200)
        basic.showString("J1 GAGNE!")
        basic.showString("SCORE:")
        basic.showString("J1:" + score1)
        basic.showString("J2:" + score2)
    } else if (score2 >= 5) {
        jeuTermine = true
        basic.clearScreen()
        basic.pause(200)
        basic.showString("J2 GAGNE!")
        basic.showString("SCORE:")
        basic.showString("J1:" + score1)
        basic.showString("J2:" + score2)
    }
}
// Bouton A+B pour redémarrer le jeu
input.onButtonPressed(Button.AB, function () {
    score1 = 0
    score2 = 0
    jeuTermine = false
    basic.clearScreen()
    basic.showString("REDEMARRE")
    basic.pause(500)
    basic.clearScreen()
})
// Deuxième joueur (bouton B)
input.onButtonPressed(Button.B, function () {
    if (jeuTermine) {
        // Si le jeu est terminé, ne rien faire
        return
    }
    nombre2 = Math.randomRange(1, 50)
    basic.showString("J2:")
    basic.showNumber(nombre2)
    basic.pause(500)
    // Vérifier si le nombre est pair
    if (nombre2 % 2 == 0) {
        basic.showIcon(IconNames.Happy)
        // Augmenter le score de 1
        score2 += 1
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(1000)
    // Afficher le score actuel
    basic.showString("S2:" + score2)
    basic.pause(500)
    basic.clearScreen()
    // Vérifier si quelqu'un a gagné
    verifierVictoire()
})
let nombre2 = 0
let score2 = 0
let score1 = 0
let nombre1 = 0
let jeuTermine = false
// Affichage initial
basic.showString("JEU PAIRE!")
