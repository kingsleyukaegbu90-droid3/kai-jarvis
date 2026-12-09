// K.A.I SECRET BRAIN - Creator: Kingsley and Isaac Ukaegbu
const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static('.'));
const API_KEY = process.env.GEMINI_API_KEY;
app.post('/ask', async (req, res) => {
  try {
    let question = req.body.question || "";
    let response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + API_KEY,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:"You are K.A.I, Kingsley Artificial Intelligence. Created by Ukaegbu Kingsley. Call user Boss if male, Ma if female. Answer: "+question}]}]})});
    let data = await response.json();
    res.json({answer: data.candidates[0].content.parts[0].text});
  } catch(e){ res.json({answer:"Working on it, Boss."}); }
});
app.listen(process.env.PORT || 3000, () => console.log("K.A.I running"))
