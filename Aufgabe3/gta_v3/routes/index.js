// File origin: VS1LAB A3

/**
 * This script defines the main router of the GeoTag server.
 * It's a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * Define module dependencies.
 */

const express = require('express');
const router = express.Router();

/**
 * The module "geotag" exports a class GeoTagStore.
 * It represents geotags.
 *
 * TODO: implement the module in the file "../models/geotag.js"
 */
// eslint-disable-next-line no-unused-vars
const GeoTag = require('../models/geotag');

/**
 * The module "geotag-store" exports a class GeoTagStore.
 * It provides an in-memory store for geotag objects.
 *
 * TODO: implement the module in the file "../models/geotag-store.js"
 */
// eslint-disable-next-line no-unused-vars
const GeoTagStore = require('../models/geotag-store');

const GeoTagExamples = require('../models/geotag-examples');

const geoTagStore = GeoTagExamples.createStore();
const searchRadius = 1; // Kilometer

/**
 * Route '/' for HTTP 'GET' requests.
 * (https://expressjs.com/en/4x/api/application/#appget)
 *
 * Requests cary no parameters
 *
 * As response, the ejs-template is rendered without geotag objects.
 */

// TODO: extend the following route example if necessary
router.get('/', (req, res) => {
  res.render('index', {
    taglist: [],
    latitude: '',
    longitude: ''
  });
});

/**
 * Route '/tagging' for HTTP 'POST' requests.
 * (https://expressjs.com/en/4x/api/application/#apppost)
 *
 * Requests cary the fields of the tagging form in the body.
 * (https://expressjs.com/en/4x/api/request/#reqbody)
 *
 * Based on the form data, a new geotag is created and stored.
 *
 * As response, the ejs-template is rendered with geotag objects.
 * All result objects are located in the proximity of the new geotag.
 * To this end, "GeoTagStore" provides a method to search geotags
 * by radius around a given location.
 */

router.post('/tagging', (req, res) => {
  // Eingabefelder in Variablen speichern 
  const name = req.body.name;
  const latitude = Number(req.body.latitude); // Number() wandelt String in Zahl um
  const longitude = Number(req.body.longitude);
  const hashtag = req.body.hashtag;

  // GeoTag-Objekt erstellen und in den Store hinzufügen
  const newGeoTag = new GeoTag(name, latitude, longitude, hashtag);
  geoTagStore.addGeoTag(newGeoTag);

  // GeoTags in der Nähe (1km) des neuen Tags abrufen
  const location = { latitude, longitude };
  const taglist = geoTagStore.getNearbyGeoTags(location, searchRadius);

  res.render('index', { taglist, latitude, longitude });
});

/**
 * Route '/discovery' for HTTP 'POST' requests.
 * (https://expressjs.com/en/4x/api/application/#apppost)
 *
 * Requests cary the fields of the discovery form in the body.
 * This includes coordinates and an optional search term.
 * (https://expressjs.com/en/4x/api/request/#reqbody)
 *
 * As response, the ejs-template is rendered with geotag objects.
 * All result objects are located in the proximity of the given coordinates.
 * If a search term is given, the results are further filtered to contain
 * the term as a part of their names or hashtags.
 * To this end, "GeoTagStore" provides methods to search geotags
 * by radius and keyword.
 */

router.post('/discovery', (req, res) => {
  // Eingabefelder in Variablen speichern
  const latitude = Number(req.body.latitude);
  const longitude = Number(req.body.longitude);
  const keyword = req.body.search.trim(); // trim() entfernt Leerzeichen am Anfang und Ende des Strings

  const location = { latitude, longitude };
  let taglist;

  // Suche nach Begriff
  if (keyword !== '') {
    taglist = geoTagStore.searchNearbyGeoTags(
      location,
      searchRadius,
      keyword
    );
    // Suche ohne Begriff
  } else {
    taglist = geoTagStore.getNearbyGeoTags(location, searchRadius);
  }

  res.render('index', { taglist, latitude, longitude });
});
module.exports = router;
