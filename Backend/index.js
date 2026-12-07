const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

// Parser za JSON podatke
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
// CORS
app.use(cors({origin: '*'}))

app.post("/korisnik", (req, res) => {
  const k_ime = req.body.ime;
  const k_prezime = req.body.prezime;
  results = k_ime + " " + k_prezime;
  console.log("Rezultat: "+results);
  return res.send(results);
});

app.put("/korisnik", (req, res) => {
  const k_ime = req.body.ime;
  const k_prezime = req.body.prezime;
  const k_id = req.body.id;
  
  results = k_id + " " + k_ime + " " + k_prezime;
  console.log("Rezultat: "+results);
  return res.send(results);
});


app.listen(port, function () {
    console.log('Node app is running on port '+ port);
});

