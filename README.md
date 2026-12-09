# Node API
### COMP 3612 Assignment 3

## Overview

Contains code for an API hosted on Render that fetches information about artists, galleries, and paintings in a JSON format. Uses Node + Express.

![Static Badge](https://img.shields.io/badge/Node-26.13.1-green) ![Static Badge](https://img.shields.io/badge/Express-5.3.0-orange) ![Static Badge](https://img.shields.io/badge/Hosted_on-Render-purple)

## API Endpoints

| API Endpoint | Description |
| --- | -- |
| `/api/paintings` | Get all paintings |
| `/api/painting/:id` | Get painting by ID |
| `/api/painting/gallery/:id` | Get paintings by gallery ID |
| `/api/painting/artist/id` | Get painting by artist ID |
| `/api/painting/year/min/max` | Get paintings between two years |
| `/api/painting/title/text` | Get painting with title containing given text |
| `/api/painting/color/name` | Get paintings containing given color |
| `/api/artists` | Get all artists |
| `/api/artists/country` | Get artists by country |
| `/api/gallery` | Get all gallery |
| `/api/gallery/country` | Get gallery by country |

### Example:

Request: `/api/galleries/Scotland`

Response: 

```bash
[
  {
    "GalleryID": 50,
    "GalleryName": "National Gallery of Scotland",
    "GalleryNativeName": "National Gallery of Scotland",
    "GalleryCity": "Edinburgh",
    "GalleryAddress": "The Mound",
    "GalleryCountry": "Scotland",
    "Latitude": 55.950917,
    "Longitude": -3.195667,
    "GalleryWebSite": "http://www.nationalgalleries.org/",
    "FlickrPlaceID": "AtPXsOpTUrrN5fImVw",
    "YahooWoeID": 20094252,
    "GooglePlaceID": "ChIJ68bm6kjGh0gRkyF0XlT5Rww"
  }
]
```

## Installation

1. 
    ```bash
    npm install
    ```
2.
    ```bash
    node api.js
    ```

## Project Files

| File | Description |
| --- | -- |
| `api.js` | Code for server |
| `scripts/artists-router.cjs` | Handles routes for artists |
| `scripts/galleries-router.cjs` | Handles routes for galleries |
| `scripts/paintings-router.cjs` | Handles routes for paintings |
| `scripts/helper.cjs` | Helper functions for data loading and error messages |

## Test Links
* [/api/paintings](https://three612-assignment-3-s75e.onrender.com/api/paintings)
* [/api/painting/433](https://three612-assignment-3-s75e.onrender.com/api/painting/433)
* [/api/painting/43374534856](https://three612-assignment-3-s75e.onrender.com/api/painting/43374534856)
* [/api/painting/gallery/7](https://three612-assignment-3-s75e.onrender.com/api/painting/gallery/7)
* [/api/painting/gallery/43374534856](https://three612-assignment-3-s75e.onrender.com/api/painting/gallery/43374534856)
* [/api/painting/artist/106](https://three612-assignment-3-s75e.onrender.com/api/painting/artist/106)
* [/api/painting/artist/43374534856](https://three612-assignment-3-s75e.onrender.com/api/painting/artist/43374534856)
* [/api/painting/year/1850/1900](https://three612-assignment-3-s75e.onrender.com/api/painting/year/1850/1900)
* [/api/painting/year/2200/2400](https://three612-assignment-3-s75e.onrender.com/api/painting/year/2200/2400)
* [/api/painting/title/self](https://three612-assignment-3-s75e.onrender.com/api/painting/title/self)
* [/api/painting/title/dfjkghdfkgh](https://three612-assignment-3-s75e.onrender.com/api/painting/title/dfjkghdfkgh)
* [/api/painting/color/NAPA](https://three612-assignment-3-s75e.onrender.com/api/painting/color/NAPA)
* [/api/painting/color/coffee%20bean](https://three612-assignment-3-s75e.onrender.com/api/painting/color/coffee%20bean)
* [/api/painting/color/kcvhvxchbkcj](https://three612-assignment-3-s75e.onrender.com/api/painting/color/kcvhvxchbkcj)
* [/api/artists](https://three612-assignment-3-s75e.onrender.com/api/artists)
* [/api/artists/Netherlands](https://three612-assignment-3-s75e.onrender.com/api/artists/Netherlands)
* [/api/artists/sdfjjsdf](https://three612-assignment-3-s75e.onrender.com/api/artists/sdfjjsdf)
* [/api/galleries](https://three612-assignment-3-s75e.onrender.com/api/galleries)
* [/api/galleries/france](https://three612-assignment-3-s75e.onrender.com/api/galleries/france)
* [/api/galleries/kcvhvxchbkcj](https://three612-assignment-3-s75e.onrender.com/api/galleries/kcvhvxchbkcj)