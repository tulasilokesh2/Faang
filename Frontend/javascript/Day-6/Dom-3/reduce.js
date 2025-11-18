let a=[1,2,3,4,5]
let b=a.reduce((acc,y)=>acc+(y*y),3)
console.log(b)

// let a=[1,2,3,4,5]
// let b=a.reduce((acc,y)=>acc+(y*y),1)
// console.log(b)


let product=1
for(let i=0;i<a.length;i++){
    product*=a[i]
}
console.log(product)