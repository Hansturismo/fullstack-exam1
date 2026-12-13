// Initialize deed array
const deeds = [];

// Generates random coordinates with 4 decimals
function generateCoordinates() {
    const min = 1;
    const max = 90;
    const coordinates = Math.random() * (max - min) + min;
    return coordinates.toFixed(4);
}
function generatePrice() {
    const min = 999;
    const max = 67000000;
    const price = Math.round(Math.random() * (max - min) + min);
    return "$" + price.toLocaleString("en-US");
}

function generateDeeds(min, max) {
    // We need to define how many deeds should be generated.
    const amountOfDeeds = Math.floor(Math.random() * (max - min)) + min;
    console.log(`Generating ${amountOfDeeds} deeds`);
    // Loop to create the objects and in the end push these to the list that should be renderered
    for (let i = 0; i < amountOfDeeds; i++) {
        const deedTemplate = {
            id: crypto.randomUUID().slice(0, 8),
            coordinateY: generateCoordinates(),
            coordinateX: generateCoordinates(),
            status: false,
            price: generatePrice(),
        };
        deeds.push(deedTemplate);
    }
    console.log(deeds);
}

generateDeeds(8, 16);

// console.log(generateCoordinates());
