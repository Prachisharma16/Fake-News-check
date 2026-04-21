import fs from "fs";
import https from "https";

const apiKey = "AIzaSyBdIJBnkMAubA3EDr_5tk60x4r7vpuA1I8";

const data = JSON.stringify({
  contents: [{ parts: [{ text: "Hello" }] }]
});

const req = https.request(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": data.length
    }
  },
  (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    res.on('data', (d) => process.stdout.write(d));
  }
);

req.on('error', (e) => console.error(e));
req.write(data);
req.end();
