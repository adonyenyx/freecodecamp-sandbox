let manifest = {
  containerId: 1,
  destination: "Monterey, California, USA",
  weight: 50,
  unit: "lb",
  hazmat: false
}

let manyfest = { containerId: 0, destination: 405, weight: -84, unit: "pounds", hazmat: "no" }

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
  } else if(typeof manifest.containerId !== "number" || manifest.containerId <= 0 || !Number.isInteger(manifest.containerId)){
    errors.containerId = "Invalid"; 
  } if(!(manifest.hasOwnProperty("destination"))){ 
    errors.destination = "Missing";
  } else if(typeof manifest.destination !== "string" || manifest.destination.trim() === ""){
    errors.destination = "Invalid"; 
  } if(!(manifest.hasOwnProperty("weight"))){ 
    errors.weight = "Missing";
  } else if(typeof manifest.weight !== "number" || manifest.weight <= 0 || Number.isNaN(manifest.weight) || !Number.isFinite(manifest.weight) ){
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


function processManifest(manifest){
  const errors = validateManifest(manifest);

  if(Object.keys(errors).length === 0){
    console.log(`Validation success: ${manifest.containerId}`);
    console.log(`Total weight: ${normalizeUnits(manifest).weight + " " + normalizeUnits(manifest).unit}`);
  } else{
    console.log(`Validation error: ${manifest.containerId}`)
    console.log(errors);
  }
}

processManifest({ destination: "Watsonville", hazmat: true });