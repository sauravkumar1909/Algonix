const express = require('express')
const app = express();
require('dotenv').config();
const main =  require('./config/db')
const cookieParser =  require('cookie-parser');
const authRouter = require("./routes/userAuth");
const redisClient = require('./config/redis');
const cors = require('cors');
const problemRouter = require("./routes/problemCreator");
const submitRouter = require("./routes/submit")
const aiRouter = require("./routes/aiChatting")
// const videoRouter = require("./routes/videoCreator");

// console.log("Hello")

app.use(cors({
    origin: ["http://localhost:5173",
    "https://algonix-frontend-z5bc.onrender.com"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(cookieParser());

app.use('/user',authRouter);
// Enable these when their route files are added:
app.use('/problem', problemRouter);
app.use('/submission', submitRouter);
app.use('/ai', aiRouter);
// app.use('/video', videoRouter);


const InitalizeConnection = async () => {
    try {
        await Promise.all([
            main(),
            redisClient.connect()
        ]);

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server listening at port number: ${PORT}`);
        });

    } catch (err) {
        console.error("Server startup error:", err);
    }
};

InitalizeConnection();
