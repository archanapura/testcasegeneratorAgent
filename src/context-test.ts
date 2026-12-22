import { loadApplicationContext } from "./services/contextService.js";

async function main() {
  try {
    const context = await loadApplicationContext();

    console.log("\nLoaded Application Context:");

    console.log(JSON.stringify(context, null, 2));

  } catch (error) {
    console.error("Context loading failed:", error);
  }
}

main();