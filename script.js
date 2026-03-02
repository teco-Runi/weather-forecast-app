const apiKey = "a689aa6d33baebd4e1314f4cc4365bdd";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBtn = document.querySelector(".search button");
const searchInput = document.querySelector(".search input");
const toggleBtn = document.querySelector(".toggle");

const weatherDiv = document.querySelector(".weather");
const errorDiv = document.querySelector(".error");
const loadingDiv = document.querySelector(".loading");
const body = document.body;
const icon = document.querySelector(".weather-icon");

// Default theme (Dark)
body.classList.add("dark");

async function checkWeather(city){

    if(city === "") return;

    loadingDiv.style.display = "block";
    errorDiv.style.display = "none";
    weatherDiv.classList.remove("show");

    try{
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        const data = await response.json();

        if(!response.ok){
            throw new Error("City not found");
        }

        // Set Weather Data
        document.querySelector(".city").innerText = data.name;
        document.querySelector(".temp").innerText = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerText = data.main.humidity + "%";
        document.querySelector(".wind").innerText = data.wind.speed + " km/h";
        document.querySelector(".date").innerText = new Date().toDateString();

        // Set Weather Icon (Professional Object Mapping)
        const weatherIcons = {
            Clear: "images/clear.png",
            Clouds: "images/clouds.png",
            Drizzle: "images/drizzle.png",
            Rain: "images/rain.png",
            Snow: "images/snow.png",
            Mist: "images/mist.png",
            Haze: "images/mist.png",
            Fog: "images/mist.png"
        };

        icon.src = weatherIcons[data.weather[0].main] || "images/clouds.png";

        // Change Background
        changeBackground(data.weather[0].main);

        weatherDiv.classList.add("show");

    }catch(error){
        errorDiv.style.display = "block";
    }

    loadingDiv.style.display = "none";
}

// Background changer
function changeBackground(condition){

    if(condition.includes("Rain")){
        body.style.background = "linear-gradient(145deg, #ffffff, #cce0ff)";
    }
    else if(condition.includes("Clear")){
        body.style.background = "linear-gradient(160deg, #a1c4fd, #c2e9fb)";
    }
    else if(condition.includes("Cloud")){
        body.style.background = "linear-gradient(120deg, #ffffff, #d9dfe6)";
    }
    else if(condition.includes("Snow")){
        body.style.background = "linear-gradient(160deg, #ffffff, #e8f2fa, #d9ebf9)";
    }
    else{
        body.style.background = "linear-gradient(135deg, #1f1c2c, #928dab)";
    }
}

// Search click
searchBtn.addEventListener("click", ()=>{
    checkWeather(searchInput.value.trim());
});

// Enter key
searchInput.addEventListener("keypress",(e)=>{
    if(e.key === "Enter"){
        checkWeather(searchInput.value.trim());
    }
});

// Toggle theme
toggleBtn.addEventListener("click", ()=>{
    body.classList.toggle("light");

    if(body.classList.contains("light")){
        toggleBtn.innerText = "☀️";
    } else {
        toggleBtn.innerText = "🌙";
    }
});