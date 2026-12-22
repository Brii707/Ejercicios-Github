/**1. getTrackList(playlist) : devuelve un array de textos con el formato Título · Artista 
2. .getCleanPlaylist(playlist) : devuelve la playlist sin las canciones con contenido explícito (para cuando su sobrino le coge el móvil).
3. getTotalSeconds(playlist) : devuelve la duración total en segundos.
4. getSongsByArtist(playlist, artist) : devuelve los títulos de las canciones de ese artista*/


const Coolplaylist = [
    { title: 'Perreo en el cercanías', artist: 'Rodofasio', durationSeconds: 185, isExplicit: true },
    {
        title: 'Lunes otra vez', artist: 'La Ruperta', durationSeconds: 210, isExplicit: false
    },
    {
        title: 'Paella a las 3', artist: 'Rodofasio', durationSeconds: 162, isExplicit: false
    },
    { title: 'Modo avión', artist: 'Xindasvinto', durationSeconds: 243, isExplicit: true },
];

function getTrackList(playlist) {
  return playlist.map(song => song.title + ' · ' + song.artist);
}

console.log(getTrackList(Coolplaylist)); 

function getCleanPlaylist(playlist) {
  return playlist.filter(song => !song.isExplicit);
}

console.log(getCleanPlaylist(Coolplaylist));

function getTotalSeconds(playlist) {
  let total = 0;

  playlist.forEach(song => {
    total = total + song.durationSeconds;
  });

  return total;
}

console.log(getTotalSeconds(Coolplaylist)); 

function getSongsByArtist(playlist, artist) {
  return playlist
    .filter(song => song.artist === artist)
    .map(song => song.title);
}

console.log(getSongsByArtist(Coolplaylist, 'Rodofasio'));