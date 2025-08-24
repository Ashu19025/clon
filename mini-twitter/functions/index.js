const functions = require("firebase-functions");
const express = require("express");
const cors = require("cors");
const admin = require("firebase-admin");


admin.initializeApp();
const db = admin.firestore();
const app = express();

app.use(cors({origin:true}));
app.use(express.json());

app.post("/",async (req,res)=>{
    const {user , text} = req.body;
    if(!user || !text){
        return res.status(400).json({error:"Missing User data"});
    }
 
    const tweet = {
        user,
        text,
        Timestamp:Date.now(),
    };

    await db.collection("tweets").add(tweet);
    res.json({message:"tweet created successfully",tweet});
})

app.get("/", async (req, res) => {
    const {user , text} = req.body;
    if(!user || !text){
        return res.status(400).json({error:"Missing User data"});
    }
  const snapshot = await db.collection("tweets")
    .orderBy("timestamp", "desc")
    .get();
  const tweets = snapshot.docs.map(doc => doc.data());
  return res.json({ tweets });
});
exports.api = functions.https.onRequest(app);