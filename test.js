let manifest = {
  containerId: 1,
  destination: "Monterey, California, USA",
  weight: 831,
  unit: "lb",
  hazmat: false
}

function normalizeUnits(manifest){
  const copyObj = {...manifest}
 
  if(copyObj.unit === "lb"){
    copyObj.unit = "kg"; 
    copyObj.weight *= 0.45;
  } 
  
  return copyObj;
}

console.log(normalizeUnits(manifest));