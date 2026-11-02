
const days = [
    "Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
];

const months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

const search = document.querySelector(".search");
const form = document.querySelector("#locationInput");
const app = document.querySelector(".weather-app");
const temp = document.querySelector(".temp span");
const cityName = document.querySelector(".name");
const timeOutput = document.querySelector(".time");
const dateOutput = document.querySelector(".date");
const icon = document.querySelector(".icon");
const condition = document.querySelector(".condition");
const cloud = document.querySelector(".cloud");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");

function getWeatherInfo(city) {

    const cityname = city || search.value.trim();

    if (!cityname) {
        alert("Please enter city name");
        return;
    }

    const API = `https://api.weatherapi.com/v1/current.json?key=e26ee2f87b994c98863100552231608&q=${encodeURIComponent(cityname)}`;

    fetch(API)
        .then((res) => {
            if (!res.ok) {
                throw new Error("City not found");
            }
            return res.json();
        })
        .then((data) => {

            console.log(data);
            const current = data.current;
            const location = data.location;
            temp.innerText = current.temp_c;
            cityName.innerText = location.name;
            condition.innerText = current.condition.text;
            icon.src = "https:" + current.condition.icon;
            cloud.innerText = current.cloud + "%";
            humidity.innerText = current.humidity + "%";
            wind.innerText = current.wind_kph + " km/h";
            const localDate = new Date(location.localtime.replace(" ", "T"));
            let hours = localDate.getHours();
            let minutes = localDate.getMinutes();
            let ampm = hours >= 12 ? "PM" : "AM";
            hours = hours % 12;
            hours = hours ? hours : 12;
            minutes = minutes < 10 ? "0" + minutes : minutes;
            timeOutput.innerText = `${hours}:${minutes} ${ampm}`;
            const day = days[localDate.getDay()];
            const month = months[localDate.getMonth()];
            dateOutput.innerText =
                `${day}, ${localDate.getDate()} ${month} ${localDate.getFullYear()}`;

            const urlpoint = current.is_day ? "day" : "night";
            const code = current.condition.code;

            if (code === 1000) {
                app.style.backgroundImage =
                    `url("./image/${urlpoint}/clear.jpg")`;
            }
            else if ([1003, 1006, 1009, 1030, 1135, 1147].includes(code)) {
                app.style.backgroundImage =
                    `url("./image/${urlpoint}/cloudy.jpg")`;
            }
            else if ([1063, 1069, 1072, 1150, 1153, 1168, 1171,
                1180, 1183, 1186, 1189, 1192, 1195, 1198,
                1201, 1204, 1207, 1240, 1243, 1246,
                1249, 1252, 1273, 1276].includes(code)) {
                app.style.backgroundImage =
                    `url("./image/${urlpoint}/rainy.jpg")`;
            }
            else {
                app.style.backgroundImage =
                    `url("./image/${urlpoint}/snowy.jpg")`;
            }
            search.value = "";
        })
        .catch((error) => {
            alert(error.message);
            console.log("Weather Error:", error);
        });
}

form.addEventListener("submit", function (e) {
    e.preventDefault();
    getWeatherInfo();
});

document.querySelector(".cities").addEventListener("click", function (e) {
    if (e.target.classList.contains("city")) {
        const city = e.target.innerText;
        search.value = city;
        getWeatherInfo(city);
    }
});

getWeatherInfo("Rajkot");
