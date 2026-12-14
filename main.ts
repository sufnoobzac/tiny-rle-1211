import { readFileSync, readdirSync, writeFileSync } from "fs";
const name = readdirSync("/input")[0]
writeFileSync("/output/"+name.slice(0, -2)+"out", readFileSync("/input/"+name).toString().replace(/^.+\n/,"").replace(/([A-Z])\1*/g, m=>m.length+m[0]));
