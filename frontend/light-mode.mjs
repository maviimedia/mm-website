import { readFileSync, writeFileSync } from "node:fs";

const path = "src/app/globals.css";
let text = readFileSync(path, "utf8");
const before = text;
text = text.split("#c5151b").join("#0022FF");
writeFileSync(path, text);
console.log("globals.css changed:", text !== before);
console.log("red #c5151b remaining:", text.includes("#c5151b"));
console.log("blue #0022FF present:", text.includes("#0022FF"));
