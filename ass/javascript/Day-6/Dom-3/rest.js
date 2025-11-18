let [a,b,...c]=[1,2,3,4,5,6,7,8]
console.log(a)
console.log(b)
console.log(c)


function sum(...numbers){
    console.log(numbers.reduce((a,b)=>a+b,0))
}
sum(1,2,3,4,5,6,7,8)