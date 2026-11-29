/*
Sentence Analyzer Requirements: 
[*] Count the total number of words.
[*] Display the first and last words.
[*] Reverse the order of the words.
[*] Check whether a specific word exists.
[*] Extract the first three words.
[*] Reconstruct the sentence from an array.
*/

const sentence = "I am learning JavaScript every day";
const arrSen = sentence.split(" ");
const total = arrSen.length; 


function showFirstAndLast(sentence){
  const first = sentence[0]; 
  const last = sentence[sentence.length - 1]; 
  console.log(`First word : "${first}"`);
  console.log(`Last word: "${last}"`)
}

function reverseSentence(sentence){
  const copy = sentence.slice(); 
  copy.reverse(); 
  console.log(`Reversed Sentence: "${copy.join(" ")}"`);
}

function checkWord(sentence, word){
  if(sentence.includes(word)){
    console.log(`"${word}" is a word in the sentence`)
  } else{
    console.log(`"${word}" does not exist in the sentence`); 
  }
}

function firstThree(sentence){
  let firstThreeWords = sentence.slice(0, 3); 
  console.log(`First three words: "${firstThreeWords.join(" ")}"`); 
}

function reconstruct(arry){
  console.log(arry.join(" ")); 
}
