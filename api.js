const express = require("express")
const app = express()


const fs = require("fs")
const path = require("path")

const galleriesPath = path.join(__dirname, "data", "galleries.json")
const paintingsPath = path.join(__dirname, "data", "paintings-nested.json")

const galleriesJson = fs.readFileSync(galleriesPath, "utf-8")
const paintingsJson = fs.readFileSync(paintingsPath, "utf-8")

const galleries = JSON.parse(galleriesJson)
const paintings = JSON.parse(paintingsJson)


const artistsRouter = require("./scripts/artists-router.cjs")
artistsRouter.handleAllArtists(app)
artistsRouter.handleArtistsCountrySearch(app)

let port = 8080; 
app.listen(port, () => { 
    console.log("Server running at port= " + port); 
})
