const express = require("express");
const redis = require("redis");
const cors = require("cors");

const app = express();
app.use(cors()); // Pozwala Reactowi pytać serwer

const client = redis.createClient({
  socket: {
    host: "redis-server",
    port: 6379,
  },
});

// Obsługa błędów (żeby serwer nie padł, jak Redis jeszcze wstaje)
client.on("error", (err) => console.log("Redis Client Error", err));

(async () => {
  await client.connect();
  console.log("Połączono z Redisem!");
})();

app.get("/", async (req, res) => {
  const visits = await client.incr("visits");
  res.json({ visits });
});

app.listen(5000, () => {
  console.log("Serwer działa na porcie 5000");
});
