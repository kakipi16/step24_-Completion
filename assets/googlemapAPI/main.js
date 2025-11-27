import { Irago_fishing_Wether, Akabane_fishing_Wether, HamanaLake_fishing_Wether, Omaezaki_fishing_Wether } from "../OpenWetherAPI/Coordinate_Weather_Data";
import { Irago, Akabane, HamanaLake, Omaezaki } from "../googlemapAPI/coordinate_data.js";

const apiKey = import.meta.env.VITE_GOOGLE_MAP_API_KEY;
const mapId = import.meta.env.VITE_GOOGLE_MAP_ID;

async function initMap() {
    const mapElement = document.getElementById("map")
    // 必要なライブラリを読み込み
    const { Map, InfoWindow } = await google.maps.importLibrary("maps");
    const { AdvancedMarkerElement } = await google.maps.importLibrary("marker");

    const infoWindow = new InfoWindow();

    // 地図作成
    const map = new Map( mapElement, {
        center: { lat: 34.716216939136, lng: 137.65626712680375 }, // 初期値の地図の中心（豊橋市役所）
        zoom: 10,
        mapId: mapId
    });

    const fishing_Ports = [
        { weather: Irago_fishing_Wether, markers: Irago },
        { weather: Akabane_fishing_Wether, markers: Akabane },
        { weather: HamanaLake_fishing_Wether, markers: HamanaLake },
        { weather: Omaezaki_fishing_Wether, markers: Omaezaki }
    ]

    fishing_Ports.forEach(({weather, markers}) => {
        // 🎯 AdvancedMarkerElement でマーカーを作成
        const  marker = new AdvancedMarkerElement({
            map,
            position: markers,
            // title : "" ,//ここにH文字列を入れる
            gmpClickable: true,
        });
        marker.addListener('click', async() => {
            //このfishing_WetherをforEachで回したい。
            const html = await weather.weather_data();
            infoWindow.setContent(html);
            infoWindow.open(marker.map, marker);
            // infoWindow.close();//即閉じるような設計担ってる。
        });
    });
}

window.initMap = initMap;

// Google Maps スクリプトを読み込み
const script = document.createElement("script");
script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap&libraries=maps,marker`;
script.async = true;
document.head.appendChild(script);