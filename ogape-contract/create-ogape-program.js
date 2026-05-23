const { Keypair } = require("@solana/web3.js");
const fs = require("fs");

const program = Keypair.generate();

fs.writeFileSync(
  "OG_APE_PROGRAM_KEYPAIR.json",
  JSON.stringify(Array.from(program.secretKey))
);

fs.writeFileSync(
  "OG_APE_PROGRAM_ADDRESS.txt",
  program.publicKey.toBase58()
);

console.log("OG_APE Program Address Created:");
console.log(program.publicKey.toBase58());

console.log("");
console.log("Saved:");
console.log("OG_APE_PROGRAM_KEYPAIR.json");
console.log("OG_APE_PROGRAM_ADDRESS.txt");

console.log("");
console.log("IMPORTANT:");
console.log("Keep the keypair file private.");