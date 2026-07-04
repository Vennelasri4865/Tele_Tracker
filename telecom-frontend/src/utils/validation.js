export const validateCallRecord = (call) => {

    if (call.customerName.trim() === "") {
        return "Customer Name is required.";
    }

    if (call.planName.trim() === "") {
        return "Plan Name is required.";
    }

    if (call.startTime.trim() === "") {
        return "Start Time is required.";
    }

    if (call.durationSeconds === "") {
        return "Duration is required.";
    }

    if (Number(call.durationSeconds) <= 0) {
        return "Duration must be greater than 0.";
    }

    if (call.freeMinutes === "") {
        return "Free Minutes is required.";
    }

    if (Number(call.freeMinutes) < 0) {
        return "Free Minutes cannot be negative.";
    }

    if (call.peakCharge === "") {
        return "Peak Charge is required.";
    }

    if (Number(call.peakCharge) < 0) {
        return "Peak Charge cannot be negative.";
    }

    if (call.offPeakCharge === "") {
        return "Off Peak Charge is required.";
    }

    if (Number(call.offPeakCharge) < 0) {
        return "Off Peak Charge cannot be negative.";
    }

    if (call.totalCharge === "") {
        return "Total Charge is required.";
    }

    if (Number(call.totalCharge) < 0) {
        return "Total Charge cannot be negative.";
    }

    return "";

};