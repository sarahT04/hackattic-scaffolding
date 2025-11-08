#!/usr/bin/env node
const fs = require("node:fs");
const path = require('path');

async function main() {
  // checks if folder name exists in argument
  const argv = process.argv;
  if (argv.length < 3) {
    console.log("Incorrect usage. Correct usage: scaffold-hackattic <folder name>")
    return;
  };
  // get folder name from argument and create the new directory path. 
  const folderName = argv[2];
  const directoryPath = path.join(process.cwd(), folderName);
  const templatesPath = path.join(__dirname, "templates")

  // starting the program
  console.log(`Scaffolding new project: ${folderName} in current directory`);
  try {
    // mkdir in this folder, with the new foldername
    fs.mkdirSync(directoryPath, { recursive: true });
    // copying files from /templates/ to new foldername
    fs.cpSync(templatesPath, directoryPath, { recursive: true })
  } catch (err) {
    console.error("File copy failed:", err.message);
    process.exit(1);
  }

  // finishes the program
  console.log(`Template copied succesfully with folder name: ${folderName}.\nDo cd ./${folderName} and npm install`)
}

main().catch(console.error);
