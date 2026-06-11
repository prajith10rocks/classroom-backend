import express,{ Express } from "express";
import subjectRouter from "./routes/subject";
import cors from "cors";
import "dotenv/config";

const app = express();
const PORT=3000;
 
//solves different origin problems(frontend-backend)
app.use(cors({
    origin: process.env.FRONTEND_URL, 
    methods: ["GET", "POST", "PUT", "DELETE"], 
    credentials: true
}));

app.use(express.json());
app.use('/api/subjects', subjectRouter);

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    
})
