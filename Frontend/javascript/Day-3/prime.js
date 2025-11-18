// let n=11
// let factors=0
// for(let i=1;i<=n;i++){
//     if(n%i==0){
//         factors++;
//         console.log(i)
//     }
// }
// console.log(factors)
// if(factors>2){
//     console.log("not a prime number")
// }
// else{
//     console.log("prime number")
// }



// n=18
// let factors=0
// for(let i=2;i<=Math.floor(n/2);i++){
//     if(n%i==0)
//         factors++;
//     // console.log(i)
// }
// console.log(factors)
// if(factors>0){
//     console.log("prime number")
// }
// else{
//     console.log("not a prime number")
// }


// let n=12
// let sqrtvalue=Math.sqrt(n)
// let factors=0
// for(let i=2;i<=Math.floor(sqrtvalue);i++){
//     if(n%i==0){
//         factors++;
//     }
// }
// console.log(factors)
// if(factors>0){
//     console.log("not a prime number")
// }
// else{
//     console.log("prime number")
// }

let n=5
for(let i=1;i<=n;i++){
    let s=""
for(let j=1;j<=i;j++){
    s+="*"
}
console.log(s)
}