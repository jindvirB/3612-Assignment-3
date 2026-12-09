const helper = require("./helper.cjs")
const galleries = helper.loadJson("galleries.json")

const handleAllGalleries = (app) => {
    app.get("/api/galleries", (req, resp) => {
        resp.json(galleries)
    })
}

const handleGalleriesCountrySearch = (app) => {
    app.get("/api/galleries/:country", (req, resp) => {
        const countryToMatch = req.params.country.toLowerCase()
        const matches = galleries.filter(g => g.GalleryCountry.toLowerCase() === countryToMatch)
        
        if (matches.length > 0) {
            resp.json(matches)
        } else {
            resp.json(helper.jsonMessage(`No country matches found for ${countryToMatch}`))
    }
    })
}

module.exports = {
    handleAllGalleries,
    handleGalleriesCountrySearch
}