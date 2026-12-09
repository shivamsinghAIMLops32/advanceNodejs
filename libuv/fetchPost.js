function FetchWeather(cityName) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("fetching is started");
      let data = { city: `${cityName}`, temperature: 90 };

      console.log("city data has been downloaded");
      resolve(data);
      console.log("resolve is sent");
    });
  }, 7000);
}

const p = FetchWeather("nyc");

p.then(function onfullfillment(value) {
  console.log("promises result is ", value);
});
