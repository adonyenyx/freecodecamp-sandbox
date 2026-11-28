/*
[*] Add a song to the playlist.
[*] Remove a specific song by its name.
[*] Replace an existing song.
[*] Move a selected song to the beginning.
[*] Create a reversed copy without modifying the original.
[*] Display the playlist as a formatted string.

*/


const playlist = ["Song A", "Song B",  "Song C", "Song D"]; 


function addSong(playlist, song){
  playlist.push(song); 
  console.log(`${song} added to playlist. `)
}; 

function removeSong(playlist, song){
  if(playlist.includes(song)){
    playlist.splice(playlist.indexOf(song), 1); 
    console.log(`${song} removed from the playlist`);
  } else{
    console.log(`The song "${song}" does not exist in the current playlist.`); 
  }
}

function replaceSong(playlist, song, replacer){
  if(playlist.includes(song)){
    playlist.splice(playlist.indexOf(song), 1, replacer); 
    console.log(`"${song}" was replaced by "${replacer}" in the current playlist.`); 
  } else {
    console.log(`"${song}" is not in the current playlist.`)
  }
}

function moveSongToStart(playlist, song){
  if(playlist.includes(song)){
    const selectedSong = playlist.splice(playlist.indexOf(song), 1); 
    playlist.unshift(selectedSong[0]); 
    console.log(`"${song}" was moved to the beginning of the playlist`); 
  } else {
    console.log(`"${song}" is not in the current playlist.`)
  }
}

function reversePlaylist(playlist){
  const copyPlaylist = [...playlist]; 
  copyPlaylist.reverse(); 
  console.log(copyPlaylist); 
}

function showPlaylist(playlist){
  console.log(`Current Playlist: ${playlist.join(",\t")}`); 
}


// showPlaylist(playlist); 
// addSong(playlist, "Money Bag"); 
// showPlaylist(playlist); 
// replaceSong(playlist, "Song A", "Chi Chi");
// showPlaylist(playlist); 
// moveSongToStart(playlist, "Song B"); 
// showPlaylist(playlist); 










