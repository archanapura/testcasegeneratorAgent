import { buildApplicationContext } from "./services/documentService.js";

async function main() {

  try {

    const context = await buildApplicationContext();

    console.log("\nApplication Context:");

    //console.log(
    //  JSON.stringify(context, null, 2)
    //);

  } catch (error) {

    console.error(
      "Document processing failed:",
      error
    );

  }
}

main();