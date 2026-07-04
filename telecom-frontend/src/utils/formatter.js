export const formatCurrency = (amount) => {

    if (amount === "" || amount === null || amount === undefined) {
        return "₹0.00";
    }

    return "₹" + Number(amount).toFixed(2);

};

export const formatDuration = (seconds) => {

    if (seconds === "" || seconds === null || seconds === undefined) {
        return "0 min";
    }

    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${mins} min ${secs} sec`;

};

export const formatTime = (time) => {

    if (!time) {
        return "";
    }

    return time;

};

export const capitalize = (text) => {

    if (!text) {
        return "";
    }

    return text.charAt(0).toUpperCase() + text.slice(1);

};