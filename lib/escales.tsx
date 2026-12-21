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

export const fonamentalsEU = [
  "DO",
  "DO#",
  "RE",
  "RE#",
  "MI",
  "FA",
  "FA#",
  "SOL",
  "SOL#",
  "LA",
  "LA#",
  "SI",
];

//Pre: ac: Un acord, amb les floritures que necessiti
//Post: L'índex de la seva fonamental d'acord amb la llista de dalt
export function getFonamental(original: string): number {
  let r = -1;
  switch (original[0]) {
    case "C":
      r = 0;
      break;
    case "D":
      r = 2;
      break;
    case "E":
      r = 4;
      break;
    case "F":
      r = 5;
      break;
    case "G":
      r = 7;
      break;
    case "A":
      r = 9;
      break;
    case "B":
      r = 11;
      break;
    default:
      throw new Error("Fonamental desconeguda " + original);
  }
  if ((original[1] || "") == "#") r++;
  if ((original[1] || "") == "b") r--;
  return r;
}
export function getFonamentalEU(original: string): number {
  let fonamental = -1;
  switch (original) {
    case "DO":
      return 0;
    case "RE":
      return 2;
    case "MI":
      return 4;
    case "FA":
      return 5;
    case "SOL":
      return 7;
    case "LA":
      return 9;
    case "SI":
      return 1;
  }

  return fonamental;
}

/** REGEX */
//https://stackoverflow.com/a/46522424 (Adaptat)
const notes = "([A-G])",
  notesEU = "(DO|RE|MI|FA|SOL|LA|SI)",
  accidentals = "(b|bb|#){0,1}",
  chords = "(m|maj|min|sus|add){0,1}",
  suspends = "\\d{0,2}"; //Entre 1 i dos dígits.

// In: Una string que podria ser un acord i el típus de notació emprada
// Out: L'acord estandaritzat o false si no és un acord
export function testAcords(
  x: string,
  europea: boolean = false,
): string | false {
  if (x.trim() == "") return false;
  const regex = new RegExp(
    "^" + (europea ? notesEU : notes) + accidentals + chords + suspends + "$",
    "g",
  );

  const b = [...x.matchAll(regex)][0];
  if (b === undefined) return false;
  let fon = europea
    ? getFonamentalEU(b[1].toString())
    : getFonamental(b[1].toString());
  let k = 0;
  switch (b[2]?.toString() || "") {
    case "b":
      fon--;
      k++;
      break;
    case "#":
      fon++;
      k++;
      break;
  }
  return fonamentals[fon] + x.slice(b[1].length + k);
}
