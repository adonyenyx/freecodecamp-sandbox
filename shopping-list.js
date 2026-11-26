/*

Requirements:

[*]Add an item to the end of the list.
[*] Add a priority item to the beginning.
[*] Remove the last item.
[*] Remove the first item.
[*] Check whether a specific item exists.
[*] Display the total number of items.

*/



const shoppingList = ["Milk", "Eggs", "Beef Patties", "Oats", "Yogurt", "Peanut Butter", "Honey"];

function addPriority(shoppingList, item){
  shoppingList.unshift(item); 
  console.log(`"${item}" added to the shopping list as priority`); 
}

function addToEnd(shoppingList, item){
  shoppingList.push(item); 
  console.log(`"${item}" add to the shopping list`);
}

function removeLast(shoppingList){
  let lastItem = shoppingList.pop();
  console.log(`"${lastItem}" removed from the shopping list`); 
}

function removeFirst(shoppingList){
  let firstItem = shoppingList.shift();
  console.log(`"${firstItem}" removed from the shopping list`); 
}

function checkItem(shoppingList, item){
  const includes = shoppingList.includes(item); 
  console.log(`${item} included? ${includes}`); 
}

function showShoppingList(shoppingList){
  console.log(shoppingList);
}

function showTotal(shoppingList){
  let total = shoppingList.length; 
  console.log(`total amount of items: ${total}`);
}

