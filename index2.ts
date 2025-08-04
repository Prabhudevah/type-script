// console.log("hello welcome to 2nd ts");
// const arr: any[]=[2,3,4,5,6]
// const arr2: Array<number>=[2,3,5,6,7,8,]//genric array

//problem1
function prob1(num:number, callback:()=> void): void{
    console.log("heyy"+ num);
    callback();
}

function callback()
{
    console.log("Hello");
}

prob1(4, callback);




//problem2

// function prob2( p: Promise< |object>, num:number,callback:()=> void): 
// Promise< number | string>{
//     console.log("hgnln");
    
//     let x=9;
//     if(x!=9){
//         return 9;
//     }
//     return 9;

// }