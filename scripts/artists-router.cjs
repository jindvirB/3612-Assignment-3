const helper = require("./helper.cjs")
const artists = helper.loadJson("artists.json")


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
            resp.json(helper.jsonMessage(`No country matches found for ${countryToMatch}`))
    }
    })
}

module.exports = {
    handleAllArtists,
    handleArtistsCountrySearch
}