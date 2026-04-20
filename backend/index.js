import express from "express";
import cors from "cors"
import bookRoutes from './books.js'

const app = express();
const port = 4000;

app.use(express.json());
app.use(cors());
app.use("/books", bookRoutes);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
