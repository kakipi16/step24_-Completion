import { Fetch_Wether } from "../assets/OpenWetherAPI/Weather_Data_Class.js";
import { Irago, Akabane, HamanaLake, Omaezaki } from "../data/Coordinate_data.js";

export const Irago_fishing_Wether = new Fetch_Wether(
    Irago.lat,
    Irago.lng,
    "伊良湖岬"
);
export const Akabane_fishing_Wether = new Fetch_Wether(
    Akabane.lat,
    Akabane.lng,
    "赤羽港"
);
export const HamanaLake_fishing_Wether = new Fetch_Wether(
    HamanaLake.lat,
    HamanaLake.lng,
    "浜名湖"
);
export const Omaezaki_fishing_Wether = new Fetch_Wether(
    Omaezaki.lat,
    Omaezaki.lng,
    "御前崎"
);