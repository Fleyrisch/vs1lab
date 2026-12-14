// File origin: VS1LAB A2

/* eslint-disable no-unused-vars */

// This script is executed when the browser loads index.html.

// "console.log" writes to the browser's console.
// The console window must be opened explicitly in the browser.
// Try to find this output in the browser...
console.log("The geoTagging script is going to start...");

/**
 * TODO: 'updateLocation'
 * A function to retrieve the current location and update the page.
 * It is called once the page has been fully loaded.
 */
// ... your code here ...

function updateLocation() {
    const taggingLatitude = document.getElementById("taggingLatitude");
    const taggingLongitude = document.getElementById("taggingLongitude");

    const updatePage = (latitude, longitude) => {
        // Koordinaten in beide Formulare eintragen
        taggingLatitude.value = latitude;
        taggingLongitude.value = longitude;
        document.getElementById("discoveryLatitude").value = latitude;
        document.getElementById("discoveryLongitude").value = longitude;

        // Karte anzeigen
        const mapManager = new MapManager();
        mapManager.initMap(latitude, longitude);

        const mapElement = document.getElementById("map");
        const tags = JSON.parse(mapElement.dataset.tags || "[]");

        mapManager.updateMarkers(latitude, longitude, tags);

        // Platzhalter entfernen
        document.getElementById("mapView").remove();
        document.querySelector("#map span").remove();
    };

    const latitude = taggingLatitude.value;
    const longitude = taggingLongitude.value;

    if (latitude !== "" && longitude !== "") {
        // Koordinaten sind bereits im HTML vorhanden
        updatePage(latitude, longitude);
    } else {
        // Beim ersten Laden sind noch keine Koordinaten vorhanden
        LocationHelper.findLocation((helper) => {
            updatePage(helper.latitude, helper.longitude);
        });
    }
}

document.addEventListener("DOMContentLoaded", updateLocation);



/**  Wait for the page to fully load its DOM content, then call updateLocation
document.addEventListener("DOMContentLoaded", () => {
    alert("Please change the script 'geotagging.js'");

});
*/
