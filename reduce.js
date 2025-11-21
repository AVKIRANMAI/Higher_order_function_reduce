
let products=["electronics", "clothing", "electronics", "toys", "clothing", "toys", "toys"]
let result=products.reduce((accumulator,product)=>{
    accumulator[product]=(accumulator[product] || 0)+1;
    return accumulator
},{})
console.log(result)