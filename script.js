document.addEventListener('DOMContentLoaded', () => {
  const cityInput =  document.getElementById('City-Input')
  const getWeatherInput = document.getElementById('get-weather-btn')
  const WeatherInfo = document.getElementById('Weather-info')
  const CityName = document.getElementById('City-Name')
  const Temperature = document.getElementById('Temperature')
  const Description = document.getElementById('Description')
  const ErrorMessage = document.getElementById('error-message')

 // API key
  const API_KEY = "7d3e9f709bc7692c212049ddf8ea7685" //Env variables

  // Adding EventListner in weatherinput
  getWeatherInput.addEventListener('click', async () => {
   const city = cityInput.value.trim()
    if(!city) return

   //it may throw error
   // server and database is always in another continent

   try {
    const weatherData =  await getweatherdata(city)
    displayweatherdata(weatherData)
   } catch (error) {
    showError()
   }

  })

   //Web request fetching and displaying

   async function getweatherdata(city){
    //gets the data
    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`

    const response = await fetch(URL)
    console.log(typeof response);
    console.log("RESPONSE", response)

    if(!response.ok){
        throw new Error("City Not Found")
    }

    const data = await response.json()
    return data
   }

   function displayweatherdata(data){
    //display the data
    console.log(data)
    const {name, main, weather} = data
    CityName.textContent = name
    Temperature.textContent = `Temperature: ${main.temp}`
    Description.textContent = `weather: ${weather[0].Description}`

    //unlock the disply
    WeatherInfo.classList.remove('hidden')
    ErrorMessage.classList.add('hidden')
    
   }

   function showError(){
    // At first
    // WeatherInfo.classList.add('hidden')
    WeatherInfo.classList.add('hidden')
    // WeatherInfo.classList.remove('hidden')
    ErrorMessage.classList.remove('hidden')
   }
})