const friends=['rafik','salam','jabbar','khalid'];
console.log(friends);
console.log(friends.includes('rafik'));
if(friends.includes('salam'))
{
    console.log("i will go");
}
else{
    console.log("i will not go",friends);
}
// it's mainly check the array value
// if the value is find then it will
// give a answer is like :
// if salam name is present then 
// it will says i will go 
// it means it's a also a condition in array 
// it's case sensitive

console.log(friends.indexOf('khalid'));
console.log(friends.indexOf('sajid'));
// index of is search the where the 
// element position in array
// if we search index of value which 
// is not present in array it will give negative value
