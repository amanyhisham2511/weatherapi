let todayName = document.getElementById("today-date-day-name");
let todayNumber = document.getElementById("today-date-day-number");
let todayMonth = document.getElementById("today-date-month");

let todayLocation = document.getElementById("today-location");
let todayTemp = document.getElementById("today-temp");
let todayConditionImg = document.getElementById("today-condition-img");
let todayConditionText = document.getElementById("today-condition-text");
let humidity = document.getElementById("humidity");
let wind = document.getElementById("wind");
let windDirection = document.getElementById("wind-direction");

let nextDay = document.getElementsByClassName("next-day-name");
let nextMaxTemp = document.getElementsByClassName("next-max-temp");
let nextMinTemp = document.getElementsByClassName("next-min-temp");

let nextConditionImg = document.getElementsByClassName("next-condition-img");
let nextConditionText = document.getElementsByClassName("next-condition-text");
async function getWeatherData(cityName) {
  let weatherResponse = await fetch(
    `http://api.weatherapi.com/v1/forecast.json?key=5967e941279849d2896214210253007&q=${cityName}&days=7`
  );
  let weatherData = await weatherResponse.json();
  return weatherData;
}


let searchInput = document.getElementById("search");

function  displayTodayData(data){

    let todayDate = new Date()

todayName.innerHTML  =  todayDate.toLocaleDateString ("en-us" ,{weekday :"long"})
todayNumber.innerHTML  =todayDate.getDate()

todayMonth.innerHTML = todayDate.toLocaleDateString ("en-us" ,{month :"long"})




todayLocation.innerHTML = data.location.name ;
todayTemp.innerHTML  = data.current.temp_c;
todayConditionImg.setAttribute("src", "https:" + data.current.condition.icon);
todayConditionText.innerHTML = data.current.condition.text;
humidity.innerHTML = data.current.humidity+"%";
wind.innerHTML = data.current.wind_kph+"km/h";
windDirection.innerHTML = data.current.wind_dir;

}

function  displayNextData(data)
{

    
let  forecastData = data.forecast.forecastday;

for (let i = 0; i < 2; i++) {

    let nextDate  = new  Date(forecastData[i+1].date)

nextDay[i].innerHTML =   nextDate.toLocaleDateString ("en-us" ,{weekday :"long"})


    nextMaxTemp[i].innerHTML = forecastData[i+1].day.maxtemp_c;
    nextMinTemp[i].innerHTML = forecastData[i+1].day.mintemp_c;
   nextConditionImg[i].setAttribute("src", "https:" + forecastData[i+1].day.condition.icon);

    nextConditionText[i].innerHTML = forecastData[i+1].day.condition.text

}
}


  async function  startApp(city ="cairo")
{
    let weatherData =  await getWeatherData(city);

    if(!weatherData.error){
    displayTodayData(weatherData);
    displayNextData(weatherData);
    }
}

 startApp()


 searchInput.addEventListener("input" ,function(){
     startApp(searchInput.value)
   // console.log( searchInput.value    )
 }) 