const unitButton = document.getElementById("unit-button")
const unitInput = document.getElementById("unit-input")
const lengthUnit = document.getElementById("length-unit-value")
const volumeUnit = document.getElementById("volume-unit-value")
const massUnit = document.getElementById("mass-unit-value")

function convertUnits(unit) {
    
    unitButton.addEventListener("click", function() {
        let unit = unitInput.value

        let lengthInFeet = unit * 3.281
        let lengthInMeters = unit / 3.281

        let volumeInLiters = unit * 0.264
        let volumeInGallons = unit / 0.264

        let massInKG = unit * 2.204
        let massInLB = unit / 2.204

        let displayLength = `${unit} Meters = ${lengthInFeet.toFixed(3)} Feet | ${unit} Feet = ${lengthInMeters.toFixed(3)} Meters`
        console.log(displayLength)
        lengthUnit.textContent = displayLength

        let displayVolume = `${unit} Liters = ${volumeInLiters.toFixed(3)} Gallons | ${unit} Gallons = ${volumeInGallons.toFixed(3)} Liters`
        volumeUnit.textContent = displayVolume

        let displayMass = `${unit} Kilograms = ${massInKG.toFixed(3)} Pounds | ${unit} Pounds = ${massInLB.toFixed(3)} Kilograms`
        massUnit.textContent = displayMass

    })
}

convertUnits(unitInput)

// 1 liter = 0.264 gallon
// 1 kilogram = 2.204 pound