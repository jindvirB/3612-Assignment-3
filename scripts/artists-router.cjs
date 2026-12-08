const fs = require("fs")
const path = require("path")

const artistsPath = path.join(__dirname, "../data", "artists.json")
const artistsJson = fs.readFileSync(artistsPath, "utf-8")
const artists = JSON.parse(artistsJson)

const jsonMessage = (msg) => { 
    return { message : msg }; 
}

const handleAllArtists = (app) => {
    app.get("/api/artists", (req, resp) => {
        resp.json(artists)
    })
}

const handleArtistsCountrySearch = (app) => {
    app.get("/api/artists/:country", (req, resp) => {
        const countryToMatch = req.params.country.toLowerCase()
        const matches = artists.filter(a => a.Nationality.toLowerCase() === countryToMatch)
        
        if (matches.length > 0) {
            resp.json(matches)
        } else {
            resp.json(jsonMessage(`No country matches found for ${countryToMatch}`))
    }
    })
}

module.exports = {
    handleAllArtists,
    handleArtistsCountrySearch
}