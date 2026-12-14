// File origin: VS1LAB A3

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * A class representing example geoTags at HKA
 * 
 * TODO: populate your InMemoryGeoTagStore with these tags
 * 
 */

// Module importieren
const GeoTag = require('./geotag');
const GeoTagStore = require('./geotag-store');

class GeoTagExamples {
    /**
     * Provides some geoTag data
     */
    static get tagList() {
        return [
            ['Castle', 49.013790, 8.404435, '#sight'],
            ['IWI', 49.013790, 8.390071, '#edu'],
            ['Building E', 49.014993, 8.390049, '#campus'],
            ['Building F', 49.015608, 8.390112, '#campus'],
            ['Building M', 49.016171, 8.390155, '#campus'],
            ['Building LI', 49.015636, 8.389318, '#campus'],
            ['Auditorium He', 49.014915, 8.389264, '#campus'],
            ['Building R', 49.014992, 8.392365, '#campus'],
            ['Building A', 49.015738, 8.391619, '#campus'],
            ['Building B', 49.016843, 8.391372, '#campus'],
            ['Building K', 49.013190, 8.392090, '#campus'],
        ];
    }

    static createStore() {
        const store = new GeoTagStore();

        GeoTagExamples.tagList.forEach(function (data) { // data = ['Castle', 49...], dann ['IWI', 49...], ...
            const [name, latitude, longitude, hashtag] = data; // Array-Destructuring: name = 'Castle', latitude = 49..., ...
            const geoTag = new GeoTag(name, latitude, longitude, hashtag); // GeoTag-Objekt erstellen
            store.addGeoTag(geoTag); // GeoTag-Objekt in den Store hinzufügen
        });

        return store;
    }
}

module.exports = GeoTagExamples;
