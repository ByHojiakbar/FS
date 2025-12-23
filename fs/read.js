const fs = require("node:fs");






for (let i = 1; i <= 50; i++) {
  fs.writeFileSync(`src/main${i}.txt`, `Men ${i}-txt fileman`);
}

