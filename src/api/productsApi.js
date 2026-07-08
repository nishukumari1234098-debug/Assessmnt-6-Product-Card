const API =
"https://dummyjson.com";



export async function getProducts(){

const response =
await fetch(
`${API}/products`
);


if(!response.ok){

throw new Error(
"Failed to fetch products"
);

}


return response.json();


}



export async function addToCart(product){


const response =
await fetch(
`${API}/carts/add`,
{

method:"POST",

headers:{
"Content-Type":"application/json"
},


body:JSON.stringify({

userId:1,

products:[
{
id:product.id,
quantity:1
}
]


})


}
);



if(!response.ok){

throw new Error(
"Cart failed"
)

}


return response.json();


}