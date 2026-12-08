const fs = require("fs")
const path = require("path")

const loadJson = (fileName) => {
    const jsonPath = path.join(__dirname, "../data", fileName)
    const jsonData = fs.readFileSync(jsonPath, "utf-8")
    return JSON.parse(jsonData)
}

const jsonMessage = (msg) => { 
    return { message : msg }; 
}

module.exports = {
    loadJson,
    jsonMessage
}