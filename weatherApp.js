

 const search = document.querySelector('.btn')
 const city = document.querySelector('.city')
 const temprature = document.querySelector('.temp')
 const weatherIcon = document.querySelector('.weather-icon')

 const apiKey="e193a1e2581b78f916318c2fd5f824dd"
const url = 'https://api.openweathermap.org/data/2.5/weather'; // Base URL without query parameters




search.addEventListener('click' , function(){
    const input = document.getElementById("myInput").value;
    console.log(input)
    city.innerHTML= input ;


fetch(`${url}?q=${input}&units=metric&appid=${apiKey}`)
 .then(function(response){
      
    return response.json() ;
 })
 .then(function(response2){
    console.log(response2)
     temprature.innerHTML=response2.main.temp ;
     document.querySelector('.humidity').innerHTML = response2.main.humidity
     document.querySelector('.wind').innerHTML = `${response2.wind.speed}km/h`;
      
     const weathers = response2.weather[0].main ;

     if(weathers == 'Clear'){
       weatherIcon.src = "images/clear.png"
     }
     if(weathers == 'Drizzle'){
      weatherIcon.src = "images/drizzle.png"
     }

      if(weathers == 'Clouds'){
      weatherIcon.src = "images/clouds.png"
     }

      if(weathers == 'Mist'){
      weatherIcon.src = "images/mist.png"
     }
      if(weathers == 'Snow'){
      weatherIcon.src = "images/snow.png"
     }

    
 })
 .catch(function(err){
   console.log(err)
 })


})
