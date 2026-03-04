//part 1
//1
let x= Number(123)
console.log(x+7);
//.............................................
//2
let y= 0
if (y==0)
    console.log("fasly")

else console.log("truthy")
//.............................................
//3

for (let i = 0; i < 10; i++) {
  if (i+=1)
    console.log(i);
    
}
//.................................................
//4
let arr1=[1,2,3,4,5,6,7,8,9]

let evens =arr1.filter(Number=>Number%2==0)
console.log(evens);
//...............................................
//5
let arrr1=[1,2,3,4]
let arrr2=[5,6,7,8]
let merge = [...arrr1,...arrr2]
console.log(merge);
//..............................................
//6
let day=1

switch (day) {
    case 1:
        console.log("sunday");
                
    case 2:
        console.log("monday")
    case 3:
        console.log("tuesday")
    case 4:
            console.log("wednesday")
    case 5:
        console.log("thursday")
    case 6:
        console.log("friday")
    case 7:
        console.log("saturday");
                
    default:
        ("error day")
       
}
//......................................................
//7
let chars =["a","ab","abc"]
let maped= chars.map(chars=>chars.length)
console.log(maped)
//........................................................
//8

function divisable_by_35(num) {
    if (num%3==0 && num%5==0)
        console.log("divisable")
    else
        console.log("not divisable")

    
}
divisable_by_35(45)
//............................................................
//9
const squaredNumber= (number) => console.log(number**2)
squaredNumber(8)
//............................................................
//10

function person (name, age)
{

    console.log( `${name} is ${age} years old`)
}
person("john",25)
//..........................................................
//11
const nums=[1,2,,3,4,5,6,7,8,9,10]
summed=nums.reduce((acc,val)=>acc+val+0)
console.log(summed)
//........................................................
//12
//......................................................
//13
function largest(arr) {
  let largest = arr[0]; 

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largestnum = arr[i];
    }
  }
console.log(largestnum)

}
largest([1,2,5,3,50,80])
//.....................................................
//14
function keys(object)
{
    console.log(Object.keys(object))

}
keys({name:"ahmed",age:22,city:"paris" ,job:"doctor"})
//.....................................................
//15

function split(array[]){
   return (array.slice(""))
}
split(["46457"])