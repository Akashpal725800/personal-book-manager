import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import errorMiddleware from "./middleware/error.middleware.js";

const app = express();

//Middlewares
// app.use(
//   cors({
//     origin: "http://localhost:3000",
//     credentials: false,
//   })
// );

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:5173",
      "https://personal-book-manager-peach.vercel.app",
    ],
    credentials: false,
  })
);

app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use("/api", routes);
app.use(errorMiddleware);


export default app;