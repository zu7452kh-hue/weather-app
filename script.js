

const getWeather = (city) => {

    cityName.innerHTML = city;

    fetch(`https://wttr.in/${city}?format=j1`)
    .then(res => res.json())
    .then(data => {

        const current = data.current_condition[0];
        const today = data.weather[0];

        document.getElementById("temp").innerHTML = current.temp_C;
        document.getElementById("temp2").innerHTML = current.temp_C;
        document.getElementById("feels_like").innerHTML = current.FeelsLikeC;
        document.getElementById("humidity").innerHTML = current.humidity;
        document.getElementById("humidity2").innerHTML = current.humidity;
        document.getElementById("wind_speed").innerHTML = current.windspeedKmph;
        document.getElementById("wind_speed2").innerHTML = current.windspeedKmph;
        document.getElementById("wind_degrees").innerHTML = current.winddirDegree;

        document.getElementById("max_temp").innerHTML = today.maxtempC;
        document.getElementById("min_temp").innerHTML = today.mintempC;

        document.getElementById("sunrise").innerHTML = today.astronomy[0].sunrise;
        document.getElementById("sunset").innerHTML = today.astronomy[0].sunset;

    })
    .catch(err => console.log(err));
}

submit.addEventListener("click",(e)=>{
    e.preventDefault()
    getWeather(city.value)
})

getWeather("Delhi")



const cities = ["Shanghai", "Boston", "Lucknow", "Kolkata"];

const getOtherCitiesWeather = () => {

    cities.forEach(async (city) => {

        const res = await fetch(`https://wttr.in/${city}?format=j1`);
        const data = await res.json();

        const current = data.current_condition[0];
        const today = data.weather[0];

        document.getElementById(city.toLowerCase()).innerHTML = `
            <th>${city}</th>
            <td>${current.cloudcover}</td>
            <td>${current.FeelsLikeC}</td>
            <td>${current.humidity}</td>
            <td>${today.maxtempC}</td>
            <td>${today.mintempC}</td>
            <td>${today.astronomy[0].sunrise}</td>
            <td>${today.astronomy[0].sunset}</td>
            <td>${current.temp_C}</td>
            <td>${current.winddirDegree}</td>
            <td>${current.windspeedKmph}</td>
        `;
    });
};

getOtherCitiesWeather();

