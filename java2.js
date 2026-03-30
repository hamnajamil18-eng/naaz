// chapter 6-9

//  answer1
// var a=10
// console.log(++a) 
// console.log(a)
// console.log(a++) 
// console.log(a)
// console.log(--a) 
// console.log(a)
// console.log(a--) 
// console.log(a)

// // answer2
// var a=2
// var b=1
// var sum= (--a)
// console.log(sum)
// var sum= (--a - --b)
// console.log(sum)
// var sum= (--a - --b + ++b)
// console.log(sum)
// var sum= (--a - --b + ++b + b--)
// console.log(sum)
// var result= (--a - --b + ++b + b--)
// console.log(result)

// // answer3
// var username = prompt('enter your username')
  
// alert('hello' + username + 'welcome')

//  console.log( 'hello' + username + 'welcome')


// //  answer5

// //  answwr6
//  var sub1=prompt("enter your first subject")
//  var sub2=prompt("enter your second subject")
//  var sub3=prompt("enter your third subject")
//  var totalmarks=300
//  var marks1=Number(prompt("enter your first subject marks"))
//  var marks2=Number(prompt("enter your second subject marks"))
//  var marks3=Number(prompt("enter your third subject marks"))
//  var obtainedmarks= Number(marks1)+Number(marks2)+Number(marks3)
//  var percentage=obtainedmarks/totalmarks *100

//  alert("your obtained marks is"+ obtainedmarks+ "and your percentage is"+percentage+"%")






//  chapter 9 and 11
var cityname=prompt('enter your  city name')
alert('welcome to city of lights')
console.log(cityname)

var gender=prompt('enter yuor gender')


  if (gender === "male") {
    message = "good morning sir"
  } else  if(gender === "female") {
    message = "good morning mam"
  } 


  alert(message)


  var traficlight=prompt('enter trafic light color')

  if(traficlight == "red"){
    massage=("must stop")
  } else if(traficlight == "yellow"){
    massage=("ready to move")
  }else if(traficlight =="green"){
    massage=("move on")
  }
  alert(massage)


  var fuel=prompt('enter your remaining fuel in litters')
  if (fuel<0.25){
    alert('please refill your fuel')
  }else if(fuel>0.25){
    alert('you have enough fuel')
  }



  var a=4
  if(++a ===5){
    alert("given condition for a variable a is true")
  }else{
    alert("false")
  }
    
  var b=82
  if(b++ ===83){
    alert("given condition for varible b is true")
  } else{
    alert('false')
  }
  var c=12
  if (++c===13){
    alert("condition 1 is true")
  }else{
    alert("false")
  }
var c=12
if(c++ ===13){
    alert("condition 2 is true")
}else{
    alert("false")
}

if(++c <14){
    alert("condition 3 is true ")
}else{
    alert("false")
}

if(c ===14){
    alert("condition 4 is true")
}else{
    alert("false")
}
var materialcost=20000
var laborcost=2000
var totalcost=materialcost + laborcost
if(totalcost === laborcost + materialcost){
    alert("the cost equals")
}else{
    alert("false")
}

if("car"<"cat"){
    alert("car is smaller than cat")
}else{
    alert("false")
}

// answer6
var sub1=prompt("enter first subject marks")
var sub2=prompt("enter second subject marks")
var sub3=prompt("enter third subject marks")
var totalmarks=prompt("enter total marks")
var obtained=Number(sub1)+Number(sub2)+Number(sub3)
var percentage=obtained/totalmarks*100
if(percentage >=80){
    grade=("A-one")
    remark=("excellent")
}else if(percentage >=70){
     grade=("A")
    remark=("good")
}else if(percentage >=60){
    grade=("B")
    remark=("your need to improve")
}
else if(percentage <=60){
    grade=("fail")
    remark=("sorry")
}
alert("Total:"+totalmarks+"\nObtainedmarks:"+obtained+"\nPercentage:"+percentage+"%"+"\nGrade:"+grade+"\nRemark:"+remark
)
//  answer7
var secretnumber=6
var guess=prompt('guess the secret number')

if(secretnumber==guess){
    alert("bingo correcect answer")
  
}else if(guess+1===secretnumber){
    alert("close enough to the correct answer")
}

// answer10

var temperature=prompt("enter the temperature")

if(temperature >=40){
    alert("it is to hot outside")
}else if(temperature >=30){
    alert("the weather today is normal")
}else if(temperature >=20){
alert("today whether is cool")
}else if(temperature >10){
    alert("omg!today weather is so cool")
}

// answer
var num1=prompt("enter the first number")
var num2=prompt("enter the second number")
var operator=prompt("enter you operator")

if(operator==="+"){
  alert(num1+num2)
}else if(operator==="-"){
  alert(num1-num2)
}else if(operator==="*"){
  alert(num1*num2)
}else if(operator==="/"){
  alert(num1/num2)
}else if(operator==="%"){
  alert(num1%num2)
}else if(operator==="+"){
  alert(num1+num2)
}
// answer8

var number=prompt("enter a number")

if(number%3===0){
  alert("the number is divisible by 3")
}else{
  alert("the number is not divisible by 3")
}


// answer9
 var number=prompt("enter a number")

 if(number%2===0){
     alert("the number is even")
 }else if(number %2===1){
    alert("the number is odd")
}


