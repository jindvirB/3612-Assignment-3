const helper = require("./helper.cjs")
const paintings = helper.loadJson("paintings-nested.json")

const handleAllPaintings = (app) => {
    app.get("/api/paintings", (req, resp) => {
        resp.json(paintings)
    })
}

const handlePaintingId = (app) => {
    app.get("/api/paintings/:id", (req, resp) => {
            const idToMatch = req.params.id
            const matches = paintings.filter(p => p.paintingID == idToMatch)
            
            if (matches.length > 0) {
                resp.json(matches)
            } else {
                resp.json(helper.jsonMessage(`No painting with id ${idToMatch}`))
        }
        })
}

const handlePaintingsGallerySearch = (app) => {
    app.get("/api/paintings/gallery/:id", (req, resp) => {
            const galleryToMatch = req.params.id
            const matches = paintings.filter(p => p.gallery.galleryID == galleryToMatch)
            
            if (matches.length > 0) {
                resp.json(matches)
            } else {
                resp.json(helper.jsonMessage(`No paintings in gallery with id ${galleryToMatch}`))
        }
        })
}

const handlePaintingsArtistSearch = (app) => {
    app.get("/api/paintings/artist/:id", (req, resp) => {
            const artistToMatch = req.params.id
            const matches = paintings.filter(p => p.artist.artistID == artistToMatch)
            
            if (matches.length > 0) {
                resp.json(matches)
            } else {
                resp.json(helper.jsonMessage(`No paintings by artist with id ${artistToMatch}`))
        }
        })
}

const handlePaintingsYearSearch = (app) => {
    app.get("/api/paintings/year/:min/:max", (req, resp) => {
            const minYear = req.params.min
            const maxYear = req.params.max
            const matches = paintings.filter(p => p.yearOfWork > minYear && p.yearOfWork < maxYear)
            
            if (matches.length > 0) {
                resp.json(matches)
            } else {
                resp.json(helper.jsonMessage(`No paintings made between ${minYear} and ${maxYear}`))
        }
        })
}

const handlePaintingsTitleSearch = (app) => {
    app.get("/api/paintings/title/:text", (req, resp) => {
            const titleSubString = req.params.text.toLowerCase()
            const matches = paintings.filter(p => p.title.toLowerCase().includes(titleSubString))
            
            if (matches.length > 0) {
                resp.json(matches)
            } else {
                resp.json(helper.jsonMessage(`No paintings with ${titleSubString} in title`))
        }
        })
}

const handlePaintingsColorSearch = (app) => {
    app.get("/api/paintings/color/:name", (req, resp) => {
            const colorName = req.params.name.toLowerCase()
            const matches = paintings.filter(p => p.details.annotation.dominantColors.some(c => c.name.toLowerCase() === colorName))
            
            if (matches.length > 0) {
                resp.json(matches)
            } else {
                resp.json(helper.jsonMessage(`No paintings with dominant color ${colorName}`))
        }
        })
}

module.exports = {
    handleAllPaintings,
    handlePaintingId,
    handlePaintingsGallerySearch,
    handlePaintingsArtistSearch,
    handlePaintingsYearSearch,
    handlePaintingsTitleSearch,
    handlePaintingsColorSearch
}
