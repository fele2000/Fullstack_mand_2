import "dotenv/config";
import express from "express";
import authRouter from "./routers/authRouter.js";
import cardsRouter from "./routers/cardsRouter.js";
import commandersRouter from "./routers/commandersRouter.js";
import favoritesRouter from "./routers/favoritesRouter.js";
import testRouter from "./routers/testRouter.js";

const app = express();

app.use(express.json());

// Routers
app.use(authRouter);
app.use(cardsRouter);
app.use(commandersRouter);
app.use(favoritesRouter);
app.use(testRouter);

const PORT = process.env.PORT ?? 9090;

const server = app.listen(PORT, (error) => {
  if (error) {
    console.log("Error starting the server", error);
    return;
  }

  console.log(`Server is running on port: ${server.address().port}`);
});
