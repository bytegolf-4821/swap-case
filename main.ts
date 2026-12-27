import * as fs from "node:fs";

const [name] = fs.readdirSync("/input");
const bytes = fs.readFileSync("/input/" + name);

for (let index = 0; index < bytes.length; index++) {
  const letter = bytes[index] | 32;
  if (letter >= 97 && letter <= 122) {
    bytes[index] ^= 32;
  }
}

fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", bytes);
