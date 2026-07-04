export const APP_NAME = "Telecom Billing System";

export const API_URL = "http://localhost:8081";

export const PLAN_OPTIONS = [
    "Gold",
    "Silver",
    "Platinum"
];

export const INITIAL_FORM = {

    customerName: "",
    planName: "",
    startTime: "",
    durationSeconds: "",
    freeMinutes: "",
    peakCharge: "",
    offPeakCharge: "",
    totalCharge: ""

};

export const TABLE_HEADERS = [

    "Customer",
    "Plan",
    "Start Time",
    "Duration",
    "Free Minutes",
    "Peak Charge",
    "Off Peak Charge",
    "Total Charge",
    "Actions"

];