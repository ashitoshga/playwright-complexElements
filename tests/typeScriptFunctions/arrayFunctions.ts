
//Define a product interface/Object structure
interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    inStock: boolean;
}   

//Initilize an array of products

const inventory: Product[] = [
    {id: 1, name: 'Laptop', price: 1200, category: 'Electronics', inStock: true},
    {id: 2, name: 'Smartphone', price: 800, category: 'Electronics', inStock: false},
    {id: 3, name: 'Desk Chair', price: 150, category: 'Furniture', inStock: true},
    {id: 4, name: 'Coffee Table', price: 200, category: 'Furniture', inStock: true},
    {id: 5, name: 'Headphones', price: 100, category: 'Electronics', inStock: false},
    {id: 6, name: 'Headphones', price: 100, category: 'Electronics', inStock: false},
    {id: 7, name: 'Laptop', price: 100, category: 'Electronics', inStock: false},
];

console.log(inventory.filter(item=>item.price<200 && item.inStock));
//Output: [ { id: 3, name: 'Desk Chair', price: 150, category: 'Furniture', inStock: true } ]

//Using variable to store the filtered array
const inStockItems: Product[] = inventory.filter(item => item.inStock);
console.log(inStockItems);  
//Output: [ { id: 1, name: 'Laptop', price: 1200, category: 'Electronics', inStock: true }, { id: 3, name: 'Desk Chair', price: 150, category: 'Furniture', inStock: true }, { id: 4, name: 'Coffee Table', price: 200, category: 'Furniture', inStock: true } ]

// function findRepeatedProducts(inventory): Product[]{
    
//     const repeatedProductCount = {};

//     for (let i=0; i<inventory.length; i++){
//         const repeatedProductName = inventory[i].name;
//         repeatedProductCount[repeatedProductName] = (repeatedProductCount[repeatedProductName] || 0) + 1;
//     }
//     return repeatedProductCount;
// }



