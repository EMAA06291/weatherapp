const formsub = document.getElementById("myForm");
let todayName = document.getElementById("todayName");
let todayMonthNumber = document.getElementById("todayNumber");
let todayMonthName = document.getElementById("todayMonth");

let todayLocatinCity = document.getElementById("todayLocatin");
let todayTempNumbr = document.getElementById("todayTemp");
let TodayImgeCondition = document.getElementById("TodayImge");
let todayConditionText = document.getElementById("todayCondition");
let humidity = document.getElementById("humidiy");
let wind = document.getElementById("wind");
let winddirectionn = document.getElementById("windDirection");
let inputS = document.getElementById("search");

let nextdayName = document.getElementsByClassName("NextDayName");
let maxt = document.getElementsByClassName("nextMaxTemp");
let mint = document.getElementsByClassName("nextMinTemp");
let nextdayImge = document.getElementsByClassName("nextDayImage");
let nextdayCond = document.getElementsByClassName("next-condition");

formsub.addEventListener("submit", function (e) {
  e.preventDefault();
});
async function weather(SearchCountry) {
  let weatherUrl = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=c70e0c2453274853ae7150207242209&q=${SearchCountry}&days=3&aqi=no&alerts=no`
  );
  let weatherData = await weatherUrl.json();
  return weatherData;
}

function displayToday(dataa) {
  todayLocatinCity.innerHTML = dataa.location.name;
  todayTempNumbr.innerHTML = dataa.current.temp_c;
  TodayImgeCondition.setAttribute("src", dataa.current.condition.icon);
  todayConditionText.innerHTML = dataa.current.condition.text;
  humidity.innerHTML = dataa.current.humidity + "%";
  wind.innerHTML = dataa.current.wind_kph + "km/h";
  winddirectionn.innerHTML = dataa.current.wind_dir;
  let todayN = new Date();
  todayName.innerHTML = todayN.toLocaleDateString("en-us", { weekday: "long" });
  todayMonthNumber.innerHTML = todayN.getDate();
  todayMonthName.innerHTML = todayN.toLocaleDateString("en-us", {
    month: "long",
  });
}
function nextDays(dataa) {
  for (let i = 0; i < 2; i++) {
    maxt[i].innerHTML = dataa.forecast.forecastday[i + 1].day.maxtemp_c;
    mint[i].innerHTML = dataa.forecast.forecastday[i + 1].day.mintemp_c;
    nextdayImge[i].setAttribute(
      "src",
      dataa.forecast.forecastday[i + 1].day.condition.icon
    );
    nextdayCond[i].innerHTML =
      dataa.forecast.forecastday[i + 1].day.condition.text;
    let nextdatee = new Date(dataa.forecast.forecastday[i + 1].date);
    nextdayName[i].innerHTML = nextdatee.toLocaleDateString("en-us", {
      weekday: "long",
    });
  }
}

async function everything(city = "alex") {
  let weatherData = await weather(city);
  if (!weatherData.error) {
    displayToday(weatherData);
    nextDays(weatherData);
  }
}
everything();
inputS.addEventListener("input", function () {
  everything(inputS.value);
});
