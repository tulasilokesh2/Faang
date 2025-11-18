// Write a program to display a suitable message according to temperature state below?
let temperature=50

if(temperature<0){
    console.log("Freezing cold")
} 
else if(temperature>=0 && temperature<=10){
    console.log("very cold weather")
}
 else if(temperature>10 && temperature<=20){
    console.log("cold weather")
}
else if(temperature>20 && temperature<=30){
    console.log("normal weather")
}
else if(temperature>30 && temperature<=40){
    console.log("it's getting hot")
}
else{
    console.log("it's extremely hot")
}
