/** Miscel·lani d'`"àlgebra musical" */

export const fonamentals = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
];

//Pre: ac: Un acord, amb les floritures que necessiti
//Post: L'índex de la seva fonamental d'acord amb la llista de dalt
export function getFonamental(original: string): number {
  let fonamental = -1;
  switch (original) {
    case "C":
      fonamental = 0;
      break;
    case "D":
      fonamental = 2;
      break;
    case "E":
      fonamental = 4;
      break;
    case "F":
      fonamental = 5;
      break;
    case "G":
      fonamental = 7;
      break;
    case "A":
      fonamental = 9;
      break;
    case "B":
      fonamental = 11;
      break;
  }
  console.log(original, fonamental)
  return fonamental;
}


function getFonamentalEU(original:string):number{
  let fonamental = 0;
  if(original.startsWith("DO")) fonamental = 0
  else if(original.startsWith("RE")) fonamental = 2;
  else if(original.startsWith("MI")) fonamental = 4;
  else if(original.startsWith("FA")) fonamental = 5;
  else if(original.startsWith("SOL")) fonamental = 7;
  else if(original.startsWith("LA")) fonamental = 9;
  else if(original.startsWith("SI")) fonamental = 11;

  if (original.includes("#")) fonamental++;
  else if (original.includes("b")) fonamental--;

  return fonamental;
}

/** REGEX */
//https://stackoverflow.com/a/46522424 (Adaptat)
const notes = "([A-G])",
  notesEU = "(DO|RE|MI|FA|SOL|LA|SI)",
  accidentals = "(b|bb|#){0,1}",
  chords = "(m|maj|min|sus|add){0,1}",
  suspends = "\\d{0,2}"; //Entre 1 i dos dígits.

export function testAcords(x: string, europea:boolean = false): string | false {
  const regex = new RegExp(
    "^" + (europea?notesEU:notes) + accidentals + chords + suspends + "$",
    "g",
  );

  const b = [... x.matchAll(regex)][0]
  if (b === undefined) return false;
  //if (!x.includes("b")) return x;
  console.log(b[1].toString(), "x")
  let fon = (europea?getFonamentalEU(x):getFonamental(b[1].toString()));
  let k = 0;
  switch(b[2]?.toString() || ''){
    case "b": fon--; k++; break;
    case "#": fon++; k++; break;
  }
  return fonamentals[fon]+ x.slice(b[1].length + k)
}