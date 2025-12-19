function getWeather() {

    let cityName = document.getElementById("city").value;
    let result = document.getElementById("result");

    if (cityName === "") {
        result.innerHTML = "Please enter a city name";
        return;
    }

    try {
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&APPID=3d4021f32c19235f00f8e666fc6caa72`)
            .then(function (response) {

                if (!response.ok) {
                    throw new Error("City not found");
                }

                return response.json();
            })
            .then(function (data) {
                result.innerHTML =
                    "Temperature: " + data.main.temp + " °C<br>" +
                    "Humidity: " + data.main.humidity + " %<br>" +
                    "Weather Condition: " + data.weather[0].description;
            })
            .catch(function (error) {
                result.innerHTML = "Error Invalid city name. Please try again.";
            });

    } catch (error) {
        result.innerHTML = "Something went wrong ";
    }
}
