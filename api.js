const express = require("express")
const app = express()


const artistsRouter = require("./scripts/artists-router.cjs")
artistsRouter.handleAllArtists(app)
artistsRouter.handleArtistsCountrySearch(app)

const galleriesRouter = require("./scripts/galleries-router.cjs")
galleriesRouter.handleAllGalleries(app)
galleriesRouter.handleGalleriesCountrySearch(app)

let port = 8080; 
app.listen(port, () => { 
    console.log("Server running at port= " + port); 
})
