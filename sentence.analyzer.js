/*
Sentence Analyzer Requirements: 
[*] Count the total number of words.
[*] Display the first and last words.
[*] Reverse the order of the words.
[*] Check whether a specific word exists.
[ ] Extract the first three words.
[ ] Reconstruct the sentence from an array.
*/

const sentence = "I am learning JavaScript every day";
const arrSen = sentence.split(" ");

const total = arrSen.length; 
const first = arrSen[0]; 
const last = arrSen[total - 1]; 


function showFirstAndLast(sentence){
  const first = sentence[0]; 
  const last = sentence[total - 1]; 
  console.log(`First word : "${first}"`);
  console.log(`Last word: "${last}"`)
}

function reverseSentence(sentence){
  sentence.reverse(); 
  console.log(`Reversed Sentece: "${sentence.join(" ")}"`);
}

function checkWord(sentence, word){
  if(sentence.includes(word)){
    console.log(`"${word}" is a word in the sentence`)
  } else{
    console.log(`"${word}" does not exist in the sentence`); 
  }
}

checkWord(arrSen, "Happy"); 
