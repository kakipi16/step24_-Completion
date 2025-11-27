
export class Fetch_Wether {
    constructor(lat, lng, place) {
        this.lat = lat;
        this.lng = lng;
        this.place = place;
    }
    
    async weather_data() {
        try {
            const weather_api = import.meta.env.VITE_OPEN_WEATHER_API; //VITEでenvファイルを読み込む際はVITE_を必ずつける。
            const weather_response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${this.lat}&lon=${this.lng}&appid=${weather_api}&units=metric`);
            const weather_data = await weather_response.json();
            const weather_temp = Math.floor(weather_data.main.temp);
            return `<div class="marker_title" style="font-size:16px"><strong>${this.place}</strong><br> 気温:${weather_temp}℃</div>`;
        }catch(error) {
            throw new Error("ResponseError", error);
        }
    }
}
//todo
//このexportでobjが帰ってしまう。
//HTMLにしたい。