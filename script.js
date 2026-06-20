const API_KEY = "65b045c4041ea971031fe972a1a39740";

async function getWeather(){

const city =
document.getElementById("city").value;

if(city===""){
alert("Enter city name");
return;
}

const loader =
document.getElementById("loader");

loader.style.display="block";

try{

const currentRes =
await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
);

const currentData =
await currentRes.json();

if(currentData.cod!=200){
throw new Error();
}

const forecastRes =
await fetch(
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
);

const forecastData =
await forecastRes.json();

displayCurrentWeather(currentData);

displayForecast(forecastData);

}
catch{

alert("City not found");

}
finally{

loader.style.display="none";

}

}

function displayCurrentWeather(data){

const card =
document.getElementById("weatherCard");

card.style.display="block";

const sunrise =
new Date(
data.sys.sunrise*1000
).toLocaleTimeString();

const sunset =
new Date(
data.sys.sunset*1000
).toLocaleTimeString();

card.innerHTML=`

<div class="weather-top">

<div>

<h2>${data.name}</h2>

<h1>${Math.round(data.main.temp)}°C</h1>

<p>${data.weather[0].description}</p>

</div>

<img src=
"https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

</div>

<div class="details">

<div class="detail-box">
<h3>Humidity</h3>
<p>${data.main.humidity}%</p>
</div>

<div class="detail-box">
<h3>Wind</h3>
<p>${data.wind.speed} km/h</p>
</div>

<div class="detail-box">
<h3>Sunrise</h3>
<p>${sunrise}</p>
</div>

<div class="detail-box">
<h3>Sunset</h3>
<p>${sunset}</p>
</div>

</div>

`;

}

function displayForecast(data){

const container =
document.getElementById(
"forecastContainer"
);

container.innerHTML="";

const daily =
data.list.filter(item =>
item.dt_txt.includes("12:00:00")
);

daily.forEach(day=>{

container.innerHTML += `

<div class="forecast-card">

<h4>

${new Date(day.dt_txt)
.toLocaleDateString()}

</h4>

<img src=
"https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">

<h3>

${Math.round(day.main.temp)}°C

</h3>

<p>${day.weather[0].main}</p>

</div>

`;

});

}