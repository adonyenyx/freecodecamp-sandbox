/*

Requirements:

Add an item to the end of the list.
[*] Add a priority item to the beginning.
[*] Remove the last item.
[*] Remove the first item.
[*] Check whether a specific item exists.
[ ] Display the total number of items.

*/



const shoppingList = ["Milk", "Eggs", "Beef Patties", "Oats", "Yogurt", "Peanut Butter", "Honey"];

function addToShoppingList(shoppingList, item){
  shoppingList.unshift(item); 
  console.log(`"${item}" added to the shopping list`); 
  // console.log(shoppingList); 

  return shoppingList; 
}

function removeLast(shoppingList){
  let lastItem = shoppingList.pop();
  console.log(`"${lastItem}" removed from the shopping list`); 
   
  return shoppingList; 
}

function removeFirst(shoppingList){
  let firstItem = shoppingList.shift();
  console.log(`"${firstItem}" removed from the shopping list`); 

  return shoppingList; 
}

function checkItem(shoppingList, item){
  const includes = shoppingList.includes(item); 
  console.log(`${item} included? ${includes}`); 

  return shoppingList; 
}

function showShoppingList(shoppingList){
  return console.log(shoppingList);
}


addToShoppingList(shoppingList, "Cake")
showShoppingList(shoppingList); 
checkItem(shoppingList, "Cake"); 
removeLast(shoppingList); 
showShoppingList(shoppingList); 
checkItem(shoppingList, "Honey"); 

