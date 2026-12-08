const express = require("express")
const app = express()


const fs = require("fs")
const path = require("path")

const artistsPath = path.join(__dirname, "data", "artists.json")
const galleriesPath = path.join(__dirname, "data", "galleries.json")
const paintingsPath = path.join(__dirname, "data", "paintings-nested.json")

const artistsJson = fs.readFileSync(artistsPath, "utf-8")
const galleriesJson = fs.readFileSync(galleriesPath, "utf-8")
const paintingsJson = fs.readFileSync(paintingsPath, "utf-8")

const artists = JSON.parse(artistsJson)
const galleries = JSON.parse(galleriesJson)
const paintings = JSON.parse(paintingsJson)


app.get("/", (req, resp) => {
    console.log("request from " + req.url)
    resp.status(200).type('text').send('OK')
})

let port = 8080; 
app.listen(port, () => { 
    console.log("Server running at port= " + port); 
})
