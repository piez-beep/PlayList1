/**
 * @file playlist.js
 * @description Gestione playlist
 */

let playlist = [];
let idCorrente = 1;

/**
 * Genera ID
 * @returns {number}
 */
function generaId() {
    return idCorrente++;
}

/**
 * Crea un brano
 * @param {string} titolo
 * @param {string} artista
 * @param {number} durata
 * @returns {Object}
 */
function creaBrano(titolo, artista, durata) {
    return {
        id: generaId(),
        titolo,
        artista,
        durata,
        preferito: false
    };
}

/**
 * Aggiunge brano
 * @param {Object} brano
 */
function aggiungiBrano(brano) {
    playlist.push(brano);
}

/**
 * Rimuove brano
 * @param {number} id
 */
function rimuoviBrano(id) {
    playlist = playlist.filter(b => b.id !== id);
}

/**
 * Restituisce playlist
 * @returns {Array<Object>}
 */
function getPlaylist() {
    return playlist;
}

/**
 * Toggle preferito
 * @param {number} id
 */
function togglePreferito(id) {
    const brano = playlist.find(b => b.id === id);
    if (brano) {
        brano.preferito = !brano.preferito;
    }
}

/**
 * Durata totale
 * @returns {number}
 */
function calcolaDurataTotale() {
    return playlist.reduce((tot, b) => tot + b.durata, 0);
}

/**
 * Sposta brano (posizioni umane)
 * @param {number} posizioneDa
 * @param {number} posizioneA
 */
function spostaBrano(posizioneDa, posizioneA) {
    let da = posizioneDa - 1;
    let a = posizioneA - 1;

    if (da < 0 || da >= playlist.length) return;
    if (a < 0 || a >= playlist.length) return;

    let temp = playlist[da];
    playlist.splice(da, 1);
    playlist.splice(a, 0, temp);
}

module.exports = {
    creaBrano,
    aggiungiBrano,
    rimuoviBrano,
    getPlaylist,
    togglePreferito,
    calcolaDurataTotale,
    spostaBrano
};