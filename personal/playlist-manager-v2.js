const album1 = [
  "Love Stories", 
  "Afternoon", 
  "Regretful", 
  "Yyy", 
  "Slow Water Row", 
  "Get Lost In The Minds Ocean", 
  "Cypress", 
  "Tv", 
  "Yasmin Fall"
];

const album2 = [
  "Longitude", 
  "Tears Of Clown", 
  "Male Intuition"
]; 

const completed = [
  "Love Stories", 
  "Afternoon", 
  "Regretful", 
  "Yyy", 
  "Slow Water Row", 
  "Tv",
]; 


function checkCompleted(playlist, song){
  if(playlist.includes(song) && completed.includes(song)){
    console.log(`"${song}" is completed`); 
  } else if(!(playlist.includes(song))) {
    console.log(`"${song}" is not in the playlist`); 
  } else {
    console.log(`"${song} has not been completed yet"`); 
  }
}

function transferSong(playlist, song, playlist2){
  if(playlist.includes(song)){
    const stripedSong = playlist.splice(playlist.indexOf(song), 1);
    playlist2.push(stripedSong[0]); 
    console.log(`${song} was removed from the first playlist and added to the second one`)
  }
}


