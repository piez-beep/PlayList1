/**
 * @file main.js
 * @description Menu principale
 */

const prompt = require("prompt-sync")();
const pl = require("./playlist");

/**
 * Menu
 */
function menu() {
    let scelta;

    do {
        console.log("\n--- MENU ---");
        console.log("1. Aggiungi brano");
        console.log("2. Rimuovi brano");
        console.log("3. Visualizza playlist");
        console.log("4. Preferito");
        console.log("5. Durata totale");
        console.log("6. Sposta brano");
        console.log("0. Esci");

        scelta = prompt("Scelta: ");

        switch (scelta) {
            case "1":
                let titolo = prompt("Titolo: ");
                let artista = prompt("Artista: ");
                let durata = parseInt(prompt("Durata: "));

                let brano = pl.creaBrano(titolo, artista, durata);
                pl.aggiungiBrano(brano);
                break;

            case "2":
                let id = parseInt(prompt("ID: "));
                pl.rimuoviBrano(id);
                break;

            case "3":
                let lista = pl.getPlaylist();

                if (lista.length === 0) {
                    console.log("Playlist vuota");
                } else {
                    for (let i = 0; i < lista.length; i++) {
                        let b = lista[i];
                        console.log(
                            (i + 1) + ". [" + b.id + "] " +
                            b.titolo + " - " +
                            b.artista + " (" +
                            b.durata + "s) " +
                            (b.preferito ? "⭐" : "")
                        );
                    }
                }
                break;

            case "4":
                let idPref = parseInt(prompt("ID: "));
                pl.togglePreferito(idPref);
                break;

            case "5":
                console.log("Totale:", pl.calcolaDurataTotale(), "sec");
                break;

            case "6":
                let da = parseInt(prompt("Posizione da: "));
                let a = parseInt(prompt("Posizione a: "));
                pl.spostaBrano(da, a);
                break;
        }

    } while (scelta !== "0");
}

menu();