var unit = +prompt("Enter the number of units consumed");
var time = prompt("Enter the day or night");

if (unit > 300 && time === "day" ) {
    console.log('Your per unit rate is RS.12');
    
}else if (unit > 300 && time === "night") {
    console.log('Your per unit rate is RS.10');

}else if (unit < 300 && time === "day") {
    console.log('Your per unit is RS.5');
    
}else if (unit < 300 && time === "night") {
    console.log('Your per unit rate is RS.6');
    
}