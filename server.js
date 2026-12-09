import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

// "extensions: html" permite abrir /cena-ma em vez de /cena-ma.html
app.use(express.static(path.join(__dirname, "public"), { extensions: ["html"] }));

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server working: http://localhost:${port}`);
});
