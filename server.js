import express from "express";
import router from "./src/routes/indexRoutes.js";

const app = express();

app.use(express.json());
app.use(router);

app.get("/", (req, res)=>{
    res.send("Ola Mundo!");
})

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Escola de cursos em http://localhost:${PORT}`);
});
