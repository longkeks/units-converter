/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const inputEl = document.getElementById("input-el")
const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const weightEl = document.getElementById("weight-el")
const convertBtn = document.getElementById("convert-btn")

convertBtn.addEventListener('click', function(){
    if (inputEl.value) {
        conversion(inputEl.value)
    }
})

function conversion(value) {
    lengthEl.textContent = `${value} meters = ${(value*3.281).toFixed(3)} feet | ${value} feet = ${(value/3.281).toFixed(3)} meters`
    volumeEl.textContent = `${value} litres = ${(value*0.264).toFixed(3)} gallons | ${value} gallons = ${(value/0.264).toFixed(3)} litres`
    weightEl.textContent = `${value} kilograms = ${(value*2.204).toFixed(3)} pounds | ${value} pounds = ${(value/2.204).toFixed(3)} kilograms` 
}
