// Initialize a deed array, automatically populated from generateDeeds
const deeds = [];

// Generates random coordinates with 4 decimal. This isn't accurate at all, but works for an imaginary website.
function generateCoordinates() {
    const min = 1;
    const max = 90;
    const coordinates = Math.random() * (max - min) + min;
    return coordinates.toFixed(4);
}

// Generates a random numeric value and returns that as a formatted price
function generatePrice(min, max) {
    const price = Math.round(Math.random() * (max - min) + min);
    return "$" + price.toLocaleString("en-US");
}

function generateDeeds(min, max) {
    // We need to define how many deeds should be generated.
    const amountOfDeeds = Math.floor(Math.random() * (max - min)) + min;
    console.log(`Generating ${amountOfDeeds} deeds`);
    // Loop to create the objects and at the end, push these to the array that should be renderered
    for (let i = 0; i < amountOfDeeds; i++) {
        const deedTemplate = {
            id: crypto.randomUUID().slice(0, 8),
            coordinateY: generateCoordinates(),
            coordinateX: generateCoordinates(),
            status: false,
            price: generatePrice(999, 67000000),
        };
        deeds.push(deedTemplate);
    }
    console.log(deeds);
}

generateDeeds(8, 17);

// console.log(generateCoordinates());
