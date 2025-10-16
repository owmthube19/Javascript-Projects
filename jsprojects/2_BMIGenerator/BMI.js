const form = document.querySelector('form')

form.addEventListener('submit', function(event){
    event.preventDefault()

    const height = parseInt(document.querySelector('#height').value)
    const weight = parseInt(document.querySelector('#weight').value)
    const results = document.querySelector('#results')

    if(height === '' || height < 0 || isNaN(height) ){
        results.innerHTML = `Please give a valid height ${height}`

    } else if(weight === '' || weight < 0 || isNaN(weight) ){
        results.innerHTML = `Please give a valid weight ${weight}`

    } else {
       const BMI = (weight / ((height*height)/10000)).toFixed(2)
       //SHOW THE RESULT
       results.innerHTML = `<span> ${BMI} </span>`

       if (BMI <= 18.6) {
        results.textContent = `Under weight: ${BMI}`
       } else if (BMI > 18.6 && BMI < 24.9) {
        results.textContent = ` normal weight: ${BMI}`
        
       } else {
        results.textContent = ` overweight: ${BMI}`
       }
    }
})