let arr=[1,2,3,4,5];
let num=2;
//method 1:
 let arr1=arr.slice(0,num);
 let arr2=arr.slice(num,arr.length);
console.log(arr2.concat(arr1));

//method 2:
let part1=arr.filter((value,index)=> index>=num);
let part2=arr.filter((value,index)=> index<num);
console.log(part1.concat(part2));