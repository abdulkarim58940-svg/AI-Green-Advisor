function calculateCarbon() {

    let source = document.getElementById("source").value;
    let units = Number(document.getElementById("units").value);

    let carbon = 0;

    if (source === "Electricity") {
        carbon = units * 0.82;
    } else if (source === "Bike") {
        carbon = units * 0.05;
    } else if (source === "Car") {
        carbon = units * 0.21;
    } else if (source === "Bus") {
        carbon = units * 0.10;
    }

    let message = "";
    let advice = "";

    if (carbon < 100) {
        message = "🌱 Low carbon footprint";
        advice = "Great! Your carbon footprint is low. Keep using eco-friendly options.";
    } 
    
    else if (carbon < 300) {
        message = "⚠️ Medium carbon footprint";
        advice = "Your emissions are moderate. Consider reducing electricity consumption.";
    } 
    
    else {
        message = "🚨 High carbon footprint";
        advice = "Your emissions are high. Switch to public transport and renewable energy.";
    }

    document.getElementById("result").innerHTML =
        "Carbon emission: " +
        carbon.toFixed(2) +
        " kg CO₂ <br><br>" +
        message;

    document.getElementById("advice").innerHTML = advice;
}
