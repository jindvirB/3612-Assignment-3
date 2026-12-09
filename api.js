const express = require("express")
const app = express()


const artistsRouter = require("./scripts/artists-router.cjs")
artistsRouter.handleAllArtists(app)
artistsRouter.handleArtistsCountrySearch(app)

const galleriesRouter = require("./scripts/galleries-router.cjs")
galleriesRouter.handleAllGalleries(app)
galleriesRouter.handleGalleriesCountrySearch(app)

const paintingsRouter = require("./scripts/paintings-router.cjs")
paintingsRouter.handleAllPaintings(app)
paintingsRouter.handlePaintingId(app)
paintingsRouter.handlePaintingsGallerySearch(app)
paintingsRouter.handlePaintingsArtistSearch(app)
paintingsRouter.handlePaintingsYearSearch(app)
paintingsRouter.handlePaintingsTitleSearch(app)
paintingsRouter.handlePaintingsColorSearch(app)

let port = 8080; 
app.listen(port, () => { 
    console.log("Server running at port= " + port); 
})
