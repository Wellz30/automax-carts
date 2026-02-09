import { createApp } from "./app";
import { syncCarts } from "./services/sync.service";

const PORT = process.env.PORT ? Number(process.env.PORT) : 3333;

async function main() {
  const app = createApp();

  try {
    await syncCarts();
    console.log("Initial sync completed");
  } catch (e) {
    console.error("Initial sync failed:", e);
  }

  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
}

main();