const http = require("http")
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

const server = http.createServer((request, response) => {
    console.log("request from " + request.url); 
    response.writeHead(200, {"Content-Type": "text/plain"}); 
    response.write("Hello to our first node.js application\n"); 
    response.end(); 
})

const port = 8080; 
server.listen(port); 

console.log("Server running at port=" + port);  