let manifest = {
  containerId: 1,
  destination: "Monterey, California, USA",
  weight: 831,
  unit: "banna",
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

function validateManifest(manifest){

  const errors = {};
  const validUnits = ["kg", "lb"]

  if(!(manifest.hasOwnProperty("containerId"))){ 
    errors.containerId = "Missing";
  } else if(typeof manifest.containerId !== "number"){
    errors.containerId = "Invalid"; 
  } if(!(manifest.hasOwnProperty("destination"))){ 
    errors.destination = "Missing";
  } else if(typeof manifest.destination !== "string"){
    errors.destination = "Invalid"; 
  } if(!(manifest.hasOwnProperty("weight"))){ 
    errors.weight = "Missing";
  } else if(typeof manifest.weight !== "number" || manifest.weight < 0){
    errors.weight = "Invalid"; 
  } if(!(manifest.hasOwnProperty("unit"))){ 
    errors.unit = "Missing";
  } else if(typeof manifest.unit !== "string" || !validUnits.includes(manifest.unit)){
    errors.unit = "Invalid"; 
  } if(!(manifest.hasOwnProperty("hazmat"))){ 
    errors.hazmat = "Missing";
  } else if(typeof manifest.hazmat !== "boolean"){
    errors.hazmat = "Invalid"; 
  } 
   return errors; 
}


// console.log(normalizeUnits(manifest));
validateManifest(manifest); 