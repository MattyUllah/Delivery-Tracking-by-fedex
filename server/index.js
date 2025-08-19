import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import web from './routes/web.js';
import cors from 'cors';

const app = express();
const Port = 5000;

app.use(cors({
  origin: 'http://localhost:3001',
}));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/fedex",web);
app.get("/", (req, res) => {
    res.send("hahahah");
});


app.listen(Port, () => 
    console.log(`Server is running on http://localhost:${Port}`)
);
