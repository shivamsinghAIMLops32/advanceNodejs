import { readFile } from "fs/promises";

const pathTOFile = new URL("./index.js", import.meta.url);
console.log(pathTOFile);

const data = await readFile(pathTOFile.toString())


