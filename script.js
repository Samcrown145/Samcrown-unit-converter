const celsiusInput = document.getElementById('celsius')
const fahrenheitInput = document.getElementById('fahrenheit')
const kilometerInput = document.getElementById('km')
const milesInput = document.getElementById('miles')

celsiusInput.addEventListener('input', () => {
    const celsius = Number(celsiusInput.value)
    fahrenheitInput.value = celsiusInput.value === "" ? "" : (celsius * 9/5) + 32
})

fahrenheitInput.addEventListener('input', () => {
    const fahrenheit = Number(fahrenheitInput.value)
    celsiusInput.value = fahrenheitInput.value === "" ? "" : (fahrenheit - 32) * 5/9
})

kilometerInput.addEventListener('input', () => {
    const km = Number(kilometerInput.value)
    milesInput.value = kilometerInput.value === "" ? "" : km * 0.621371
})

milesInput.addEventListener('input', () => {
    const miles = Number(milesInput.value)
    kilometerInput.value = milesInput.value === "" ? "" : miles / 0.621371
})