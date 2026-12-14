// File origin: VS1LAB A3

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * A class for in-memory-storage of geotags
 * 
 * Use an array to store a multiset of geotags.
 * - The array must not be accessible from outside the store.
 * 
 * Provide a method 'addGeoTag' to add a geotag to the store.
 * 
 * Provide a method 'removeGeoTag' to delete geo-tags from the store by name.
 * 
 * Provide a method 'getNearbyGeoTags' that returns all geotags in the proximity of a location.
 * - The location is given as a parameter.
 * - The proximity is computed by means of a radius around the location.
 * 
 * Provide a method 'searchNearbyGeoTags' that returns all geotags in the proximity of a location that match a keyword.
 * - The proximity constrained is the same as for 'getNearbyGeoTags'.
 * - Keyword matching should include partial matches from name or hashtag fields. 
 */
class InMemoryGeoTagStore {

    // Array für die Speicherung der GeoTags
    #tagList = [];

    // GeoTag in das Array hinzufügen
    addGeoTag(geoTag) {
        this.#tagList.push(geoTag);
    }

    // GeoTag aus dem Array entfernen
    removeGeoTag(name) {
        // Liste durchgehen, alle GeoTags mit [name] werden ignoriert und die neue Liste überschreibt die alte
        this.#tagList = this.#tagList.filter(tag => tag.name !== name);
    }

    // Entfernung zwischen zwei Punkten auf der Erde berechnen
    calculateDistance(point1, point2) {
        const toRadians = degrees => degrees * Math.PI / 180;

        const lat1 = toRadians(point1.latitude);
        const lat2 = toRadians(point2.latitude);
        const dLat = toRadians(point2.latitude - point1.latitude);
        const dLon = toRadians(point2.longitude - point1.longitude);

        // Haversine-Formel
        const a =
            Math.sin(dLat / 2) ** 2 +
            Math.cos(lat1) * Math.cos(lat2) *
            Math.sin(dLon / 2) ** 2;

        return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)); // Ergebnis in Kilometern (Erdradius = 6371 km)
    }

    // Alle GeoTags in der Nähe eines Standorts zurückgeben
    getNearbyGeoTags(location, radius) {
        // filter entfernt dann alle Tags, die nicht im Radius liegen
        return this.#tagList.filter(tag => {
            // point für das aktuelle Tag wird in der Parameterliste erstellt und an calculateDistance übergeben
            const distance = this.calculateDistance(location, { latitude: tag.latitude, longitude: tag.longitude });
            return distance <= radius;
        }); // Gibt neues Array mit gefilterten GeoTags zurück
    }

    // Alle GeoTags in der Nähe eines Standorts zurückgeben, die einem Suchbegriff entsprechen
    searchNearbyGeoTags(location, radius, keyword) {
        // getNearbyGeoTags gibt nur Tags im Radius zurück
        // filter entfernt dann alle Tags, die das keyword nicht im Namen oder Hashtag enthalten
        return this.getNearbyGeoTags(location, radius).filter(tag => {
            const nameMatch = tag.name.toLowerCase().includes(keyword.toLowerCase());
            const hashtagMatch = tag.hashtag.toLowerCase().includes(keyword.toLowerCase());
            return nameMatch || hashtagMatch; // True, wenn Name oder Hashtag das Keyword enthalten
        });
    }
}

module.exports = InMemoryGeoTagStore
