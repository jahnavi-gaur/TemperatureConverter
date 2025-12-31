const celsiusBox = document.getElementById('celsius')
const fahrenheitBox = document.getElementById('fahrenheit')
const kelvinBox = document.getElementById('kelvin')

let tempInCelcius = 0
let tempInfahrenheit = 0
let tempInKelvin = 0

celsiusBox.addEventListener('change',()=>{
    tempInCelcius = Number(celsiusBox.value)
    tempInfahrenheit = (tempInCelcius * 9) / 5 + 32
    tempInKelvin = tempInCelcius + 273.15

    fahrenheitBox.value = tempInfahrenheit
    kelvinBox.value = tempInKelvin
})

fahrenheitBox.addEventListener('change',()=>{
    tempInfahrenheit = Number(fahrenheitBox.value)
    tempInCelcius = (tempInfahrenheit - 32) / 1.8
    tempInKelvin = ((tempInfahrenheit - 32) / 1.8) + 273.15

    celsiusBox.value = tempInCelcius
    kelvinBox.value = tempInKelvin
})

kelvinBox.addEventListener('change',()=>{
    tempInKelvin = Number(kelvinBox.value)
    tempInCelcius = tempInKelvin - 273.15
    tempInfahrenheit = (tempInKelvin - 273.15)*1.8 + 32

    celsiusBox.value = tempInCelcius
    fahrenheitBox.value = tempInfahrenheit
})



// input → converts instantly while typing
// change → converts after Enter or blur
// focusout -> User must click outside the input to see result.