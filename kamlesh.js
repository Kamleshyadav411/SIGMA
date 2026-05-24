// console.log("Hello Kamlesh");
// let a=3;
// let b=5;
// console.log(a+b);

// let c= "Kamlesh";
// console.log(c.length);


// let pencilprice=10;
// let penprice=15;
// //let output="the total price is:"+(pencilprice+penprice)+"rupees";
// let output=`the total price is: ${pencilprice} rupees`;
// console.log(output);

// Arithmetic oprator
// let a=10;
// let b=20;
// console.log(a+b);
// console.log(a-b);
// console.log(a/b);
// console.log(a%b);
// console.log(a*b);
// console.log(a**b);
// console.log(a++);
// console.log(++a);
// console.log(--a);
// console.log(++b);
// console.log(b++);
// b=a
// console.log(b);
// 

// let a=0;
// let b=1;

// console.log(a=="");
// console.log(a=="1");
// console.log(a===b);

// console.log(a=="0");

//Conditional statement...
// Taffic light

// let light="red";

// if(light=="red"){
//     console.log("stop")
// }

// if(light=="green"){
//     console.log("go")
// }

// if(light=="yellow"){
//     console.log("slow")
// }

//grade program.

// let marks=88;

// if(marks>=33){
//     console.log("Pass");
//     if(marks>=80){
//         console.log("Grade : O");
//     } else{
//         console.log("Grade : A");
//     }
// } 
// else{
//     console.log("Better luck next time")
// }

//Program for good string with condition..
// let a="apple";
// if((a[0]==='a') && (a.length>3)){
//     console.log("It is good string");
// }
// else{
//     console.log("not a good string");
// }

// let str="  Kamlesh   ";
// console.log(str.trim(),str.toUpperCase());
// console.log(str.trim().toUpperCase()); // chaining method..


// let name="Kamlesh yadav";
// console.log(name.indexOf("K"));
// console.log(name.slice(0,4));
// console.log(name.slice(-1));
// console.log(name.slice(name.length-1));

// console.log(name.replace("yadav","yaduvanshi"));
// console.log(name.repeat(3));

// console.log(name.slice(0,7).replace("K","k"));


//Assignment solution....
//1 QUESTION....
// let num="20";
// if(num%10==0){
//     console.log("Good number");
// }
// else{
//     console.log("Bad number");
// }

//2nd question....
// let name = prompt("Enter your name:");
// let age= prompt("Enter your age:");
// alert(`${name} is ${age} years old.`); // here we use template literals...

//3rd question....
// let quarter = 1;
// switch(quarter){
//     case 1:{
//         console.log("January","February","March");
//     }
//     break;
//     case2:{
//         console.log("April","May","June");
//     }
//     break;
//     case3:{
//         console.log("July","Agust","September");
//     }
//     break;
//     case4:{
//         console.log("October","Nov","Dec");
//     }
//     break;
//     default:console.log("NOT EXISTS");
    
// }

//4th Question....
// let str=" kamlesh yadav";
// if((str[0]=="a" || "A") && str.length>5 ){
//     console.log("GOOD string");
// }
// else{
//     console.log("not a good string");
// }

//Program of largest number b/w 3 num.....
// let a= 2;
// let b= 3;
// let c= 4;
// if(a>b && a>c){
//     console.log("Largest num is:",a);
// }
// if(b>a && b>c){
//     console.log("Largest num is:",b);
// }
// else{
//     console.log("Largest num is:",c);
// }

//check last digit are same.
// let a=23;
// let b=33;
// if((a%10) ==(b%10)){
//     console.log("same", a%10);
// }
// else{
//     console.log("not same");
// }

//Program using nested condition...
// let marks=86;
// if(marks>=33){
//     if(marks<50 );
//     console.log("Passed");
// }
// if(marks >=50 && marks<80){
//     console.log("Grade B");
// }
// else{
//     console.log("Grade A");
// }


// creating array... and array are mutable...
// let name=["kamlesh","himanshu","riya","akash"];
// console.log(typeof(name));
// name[0]="richa"; // array are mutable
// console.log(name);
// console.log(typeof(name));

// console.log(name.length);
// console.log(name[1]);
// name.push("anil");

// console.log(name);
// name.pop("anil");
// console.log(name); // push and pop both work from and, while shift and unshift work from start

// name.shift();// used for dlt 

// console.log(name);

// name.unshift("ravi"); // used for add
// console.log(name);


// // practice
// let months=["january","july","sep","agust"];
// months.shift();
// console.log(months);
// months.shift();
// console.log(months);
// months.unshift("dec");
// console.log(months);
// months.unshift("may");
// console.log(months);
// console.log(months.indexOf("dec"));
// console.log(months.indexOf("march")); // undefined means return -1
// console.log(months.includes("dec"));
// console.log(months.includes("march"));

// //concat meand merging  two  array
// console.log(name.concat(months)); // in this condition original array does not change or esme ji array k naam pehle likhenge usko pehle print karega
// console.log(months.reverse());

// let color=["green","red","yellow"];
// console.log(color.slice(0,1));
// console.log(color.slice(1));


// console.log(color.slice(1,2));
// console.log(color.slice(-1));
// console.log(color.slice());

// console.log(color.splice(1));// change in original array


// console.log(color.splice(0,1));


// console.log(color.splice(1,0,"black"));

// console.log(color);

// console.log(color.splice(1,1,"pink"));

// console.log(color);
// console.log(color.sort());


// practice
//  let color=["green","yellow","red","pink"];
//  console.log(color.splice(0,2,"black","purple"));
//  console.log(color);

//  console.log(color.reverse().indexOf("purple"));// method chaining

//constant array

// const arr=[1,3,4,5,5,6,]; // aaray are cont.. but we can add or remove  ,but can not change a array completely (arr ke ander address store hota h naki const..)
// console.log(arr);
//  arr.push(7);
//  console.log(arr);
//  arr.pop();
//  console.log(arr);

// nested array : array of arrays
// let arr=[[2,3,4],[5,6,7],[7,8,9]];
// console.log(arr);
// console.log(arr.length);
// console.log(arr[0]);
// console.log(arr[0].length);
// console.log(arr[0][1]);


// tic tac toe game...
// let a=[['x',null,"o"],[null,"x",null],['o',null,"x"]];
// console.log(a);
// a[0][1]="0";
// console.log(a);
// a[1][0]="0"
// console.log(a);

//practice of loops

// for(let i=1;i<=5;i++){
//     console.log(i);
// }

//print odd num....
// let n=10;
// for(let i=1; i<=n;i=i+2){

//         console.log(i);
    
// }

// let n=1;
// for(let i=10; i>=n;i=i-2){

//         console.log(i);
    
// }

// let n=10;
// for(let i=0; i<=n;i=i+2){

//         console.log(i);
    
// }

//printing table..
// let n=4;
// for(let i=n;i<=n*10;i=i+4){
//     console.log(i);
// }

//nested loop...
// for(let i=1;i<=3;i++){
//     for(let j=1;j<=3;j++){
//         console.log(i);
//     }
// }

// let i=1;
// while(i<=5){
//     console.log(i);
//     i++;
//}

//Correct guessing...
// const favMovie="sanam";

// let guess=prompt("guess my favorite movie");

// while((guess!=favMovie) && (guess!="quit")){

//     guess=prompt('wrong guess.plzz try again');
// }

// if(guess == favMovie) {

//     console.log("congrates!!");
// }


//using break statement..
// let i=1;
// while(i<=5){
//     if(i==4){
//         break;// used for  stop...
//     }
//     console.log(i);
//     i++;

    
// }


//Array loops..
// let fruits=["mango","apple","banana","litchi","orange"];
// fruits.push("pinapple");
// for(let i=0; i<fruits.length;i++){
//     console.log(i,fruits[i]);

// }

// for(let i=fruits.length-1;i>=0;i--){ // for reverse ...
//     console.log(i,fruits[i]);
// }



//practice question...
//1...
// let array=[2,3,4,5,6,6,,7,7,8,8,8,9];
// let n=4;
// console.log(array.slice(0,n));
// console.log(array.slice(array.length-3));

//2...str is bad is good or not...
// let str="";
// if(str.length==0){
//     console.log("good str");
// }
// else{
//      console.log("Bad");
// }

//3.....
// let char="kamlesh";
// if(char == char.toLowerCase()){
//     console.log("good");
// }
// else{
//     console.log("bad");
// }

//4...print original string with space and without space.....
// let str=prompt("enter str name:");
// console.log(`original string=${str}`);
// console.log(`string without spaces=${str.trim()}`);

//5..checking wheather the element are exists or not in given array...
// let array=["kamlesh",2,"himanshu","muskan","akash"];
// let element="kamlesh";
// if(array.indexOf(element) != -1){
//     console.log("exists in given array");
// }
// else{
//     console.log("not exists in given array");
// }

//sorting of three num in decending order....program using conditionl.
// let a=3;
// let b=6;
// let c=9;
// if(a>b && a>c) {
//     if(b>c){
//         console.log(a,b,c);
//     }

//     else{
//         console.log(a,c,b);
//     }
// }
// else if(b>a && b>c) {
//     if(a>c){
//         console.log(b,a,c);
    
//     }
//     else{
//         console.log(b,c,a);
//     }
// }
// else if(c>a && c> b){
//     if(a>b){
//         console.log(c,a,b);
//     }
//     else{
//         console.log(c,b,a);
//     }
// }

// sorting in ascending order....   
// let a=2;
// let b=5;
// let c=8;
// if(a<b && a<c) {
//     if(b<c){
//         console.log(a,b,c);
//     }

//     else{
//         console.log(a,c,b);
//     }
// }
// else if(b<a && b<c) {
//     if(a<c){
//         console.log(b,a,c);
    
//     }
//     else{
//         console.log(b,c,a);
//     }
// }
// else if(c<a && c< b){
//     if(a<b){
//         console.log(c,a,b);
//     }
//     else{
//         console.log(c,b,a);
//     }
// }


// nested loop with array...
// let heroes=[["ironman","spiderman","thor"],["superman","wonder women","flash"]];
// for(let i=0;i<heroes.length;i++){
//     console.log(`list #${i}`);
//     for(let j=0;j<heroes[i].length;j++){
//         console.log(heroes[i][j]);
//     }
// }

// let student =[["Aman",95],["Kamlesh",94],["Akash",96]];
//  for(let i=0; i<student.length;i++){
//     console.log(`info of student #${i+1}`);
//     for(let j=0;j<student[i].length; j++){
//         console.log(student[i][j]);
//     }
//  }


//for of loop... example...we can use in array and string

// let student=["kamlesh","mahesh","ravi"];
// for( student of student){
//     console.log(student);

// }

// apply in string

// let char="kamlesh";
// for(char of "kamlesh"){
//     console.log(char);
// }


// nested for of loop..
// let students=[["kamlesh","ravi","riya"],["richa","reena","ravina"]];
// for(list of students){ // gives output in the form of seprate list or array
//     for(students of list){ // used for traverse on only names of students
//         console.log(students);
//     }
// }



//To Do App...in the form of array
//functionality....list to show all todos, to add a todo,to delete a task,to exist the todo
// let todo=[];

// let req = prompt("plzz enter your request");
// while(true){
//     if(req == "quit"){
//         console.log("quitting app");
//         break;
//     }
//     if(req=="list"){
//         console.log("-------------");
//         for(let i=0;i<todo.length;i++){
//             console.log(i,todo[i]);

//         }
//         console.log("-------");
//     }else if(req=="add"){
//         let task = prompt("plzz enter the task you want to add");
//         todo.push(task);
//         console.log("task added");
//     }else if(req="delete"){
//         let idx=prompt("plzz enter the task index");
//         todo.splice(idx,1);
//         console.log("task deleted");
//     }else{
//         console.log("wrong request");
//     }

//     req=prompt("plzz enter your request");
// }


//object litrels....collection of properties(key,values), it has no specific order but  array have specific order.
// let students={ 
//     name:"kamlesh yadav",
//     age:"19",
//     city:"ayodhya"
// };
// console.log(students);

//creating a post....
// let profile={
//     username:"kamlesh yadav",
//     post:"Practice makes perfect",
//     followers:190,
//     following:90
// };
// console.log(profile);


// in js converts auto... obj... to string..
// let name={
//     1:"kamlesh",
//     2:"shiva",
//     null:"shivani",
//     undefined:"kamal"
// };
// console.log(name);
// console.log(name[1]);// 1 auto convert into string this is not index

//add or update a values..
// const student={
//     name:"kamlesh",
//     age:"19",
//     marks:"92",
//     city:"ayodhya"
// };
// student.name="anamika";// update
// student.gender="male";//add new
// delete student.age;// used for dlt..
// student.marks="a";// jaruri nhi ki num... h to ham hi add hoga ham kuch bhi add kr sakte hai
// console.log(student);



// object of objects..storing info.. of multiple students.
// const classinfo={
//     kamlesh:{
//         name:"kamlesh",
//         age:"18",
//         grade:"A"
//     },
//     himanshu:{
//         name:"himanshu",
//         age:"45",
//         grade:"A+"
//     }

// };
// console.log(classinfo);
// console.log(classinfo.kamlesh);
// classinfo.himanshu.age="56";
// console.log(classinfo.himanshu);



//Array of objects.. means storing information of multiple student in array

// const student=[{
//     name:"kamlesh", // obj 1
//     age:"19"
// },
// {
//     name:"himanshu", // obj 2
//     age:"97"
// },
// {
//     name:"ravi", //obj 3
//     age:"45"

// }
// ];
// console.log(student);
// student[0].name="kamlesh yadav";
// console.log(student);


//maths obj...
// console.log(Math.PI);
// console.log(Math.E);
// console.log(Math.abs(-6));
// console.log(Math.pow(2,3));
// console.log(Math.floor(5.5));//roundoff nearest smallest int value
// console.log(Math.ceil(8.5));//roundoff nearest largest int value
// console.log(Math.random());//its gives output between 0 to 1 but it never give out 1 bcz 1 is exclusive 

// Generate a random number between 1 to 10..
// let num=Math.random();
// num=num*10;// jis range ham generate karna chahate h usi ke max value se multiply kar dete h

// num =Math.floor(num); // used for make proper int
// num=num+1;// 10 ko add karne ke liye +1 kiya gya h vrna 9 tk hi krega
// console.log(num);


// in single step...
// let random=Math.floor(Math.random()*10)+1;
// console.log(random);


// guessing game....
// const max=prompt("enter the max number");

// const random=Math.floor(Math.random()*max)+1;
// let guess=prompt("guess the number");
// while(true){
//     if(guess=="quit"){
//         console.log("user quit");
//         break;
//     }


    
//     if(guess==random){
//         console.log("you are right!congrates! random number was",random);

//         break;
//     }
//     else if(guess<random){
//         guess=prompt("your guess was to small.plzz try again");
//     }
//     else{
//         guess=prompt("your guess was too large.plzz try again");
//     }

    
// }



//Functions....
//  function hello(){ // function name
//     console.log("hello");

// }
// hello();// function calling

// function print1to5(){
//     for(let i=1; i<=5;i++){
//         console.log(i);
//     }
// }
// print1to5();

//Create a function to roll a dice and always display the value of the dice(1to6).
// function dicerandom(){
//     const random=Math.floor(Math.random()*6)+1;
//     console.log(random);
// }
// dicerandom();


//Funtion with arguments....
// function nameinfo(naam,age){
//     console.log(`${naam}'s age is ${age}.`);
// }
// nameinfo("kamlesh yadav",15);
// nameinfo("himanshu")


//Create a function that give us the avg of three numbers..
// function avg(a,b,c){
//     let s=(a+b+c)/3;
//     console.log(`Average of given numbers is:${s}`);
    
// }
// avg(1,1,1);


// create a function for printing table..
// function table(n){
//     for(let i=n;i<=n*10;i+=n){
//         console.log(i);
//     }
// }
// table(2);



//used of return keyword in function..
// function sum(a,b){
//     return a+b;// jaha return use ho jata mtlb code stop wahi hoga...aur return key yek baar mein yek hi value return krta h.
// }
// let s=sum(sum(1,2),3);// technique for using of function in three number although our arg is two..
// console.log(s)
// console.log(sum(3,4));



//Create a function that returns the sum of numbers from 1 to 10..
// function sum(n){
//     let s=0;// storing the data
//     for(let i=1;i<=n;i++){
//         s+=i;
//     }
//     return s;
// }
// console.log(sum(3));



//Create a function that return the concatenation of all strings in an array..
// let str=["I ","am ","kamlesh ","yadav"];
// function concatestr(str){
//     let result="";
//     for(let i=0;i<str.length;i++){
//         result+=str[i];
//     }
//     return result;

// }
// console.log(concatestr(str));



//Scope...determine the accessibility of varibles ,obj,and fun.. from diff. parts of the code
// let sum=42;//global scope mtlb ham ese kahi bhi access kar sakte h..

// function calsum(a,b){
//     let sum=a+b;//function scope jise ham bahr nhi access or use kar sakte h aur ese bahar wale sum se koi mtlb nhi h
//     console.log(sum);
// }
// calsum(2,4);// funtion scope is more specific than global  scope thats why funtion have first periority to print or execute but ye sab function ke anr hota h 
// console.log(sum) // agr funtion scope n ho to globl scope direct print kr deta h ...error nhi aata h




//Block scope...{}
// {
//     let a=34;// block scope..not accessible from outside the block
// }
// console.log(a);//error



//Laxical scope...bsicall nested function..
// function outerfun(){
    
    
//     function innerfun(){
//         console.log(y);
//         console.log(x);// agr variable define hone se pehle ham use use kar lete h to vo hoisting process or method kaha jata h
//     }

//     let x=4;
//     let y=3;
//     innerfun();
// }



//What will be the output
// let greet="hello"//globl scope

// function changegreet(){
//     let greet="namaste";// function scope
//     console.log(greet);
//     function innergreet(){
//         console.log(greet);//laxical scope ... ye yaha run nhi kregi kuki hamne call hi nhi kiya innerfuntion ko sirf degine kiya h
//     }
//     //innergreet();// this give namaste..
// }
// console.log(greet);
// changegreet();



// function exp.....or nameless function
// let sum=function(a,b){
//     return a+b;
// }
// console.log(sum(2,3));



// High order function..
// function multiplegreet(func,count){  // take func as an argument..that why this is hight order function
//     for(let i=1;i<=count;i++){
//         func();
//     }
// }
// let greeet=function(){
//     console.log("hello");

// }
// multiplegreet(greet,5);


//Return a function in high order function..
// let request="odd";

// function oddoreventest(request){ // factory function
//     if(request=="odd"){
//         let odd= function(n){ // we can directly return ...return funtion(n) instead of let odd
//             console.log(!(n%2 == 0));

//         }
//         return odd;
        
//     }else if(request=="even"){
//         let even= function(n){
//             console.log(n%2 == 0);
//         }
//         return even;
//     }
//     else{
//         console.log("wrong request");
//     }
// }



//lecture 6 assignment..
//Write a function that return array element larger than a number..
// let array=[2,4,5,3,33,3,3,3,6,7,,8,9,,95,55,5,55,];
// let num = 55;
// function largeElement(array,num){
//     for(let i=0;i<array.length;i++){
//         if(array[i]>num){
//             console.log(array[i]);
//         }
//     }

// }
// largeElement(array,num);




//Write function to extract unique char from a string..
// let str="kkaammlleeeesssshhhhhhh  yyyaaddaaavvvv";
// function unique(str){
//     let ans="";
//     for(let i=0;i<str.length;i++){
//         let currchar = str[i];
//         if(ans.indexOf(currchar) == -1){  
//             // if current char is not added then add it in ans.
//             // otherwise it is a duplicate
//             ans+=currchar;
            
//         }
//     }
//     return ans;
// }
// console.log(unique(str));




//Write a js function that accepts a list of country names as input and returns the longest country name as output.
// let country=["india","germany","united state of america"];
// function longest(country){
//     let output=0;
//     for(let i=0;i<country.length;i++){
//         let outputlen=country[output].length;
//         let lstr=country[i].length;
//         if(lstr>outputlen){
//             output=i;
//         }
//     }
//     return country[output];
// }      
// console.log(longest(country));




//Write a js function to count the number of vowels in a string argument..
// let name="kamlesh yadav";
// function vwl(name){
//     let output =0; // used for storing exucuted data...
//     for(let i=0;i<name.length;i++){
//         if(
//             name.charAt(i) == "a"|| 
//             name.charAt(i) == "e"|| 
//             name.charAt(i) == "o"|| 

//             name.charAt(i) == "i"||
//             name.charAt(i) == "u" 

//         ){
//             output++;
//         }

//     }
//     return output;
// }

//console.log(vwl(name));




//Write a js function to generate a random number within a range (start,end)..
// let start=5;
// let end=10;
// function grm(start, end){
//     let diff = end-start;
//     return Math.floor(Math.random()*diff) +start;
    
// }
// console.log(grm(5,10));




// Part 5 practice question...  

//Create a program that generate a random number representing a dicde roll.[The number should be between 1 to 6].
// let num=6;
// let a=Math.floor(Math.random()*6)+1;
// console.log(a);




//Create an obj representing a car that stores the following properties for the car:name,model,color. Print car name..
// const car = {
//     name:"Honda city",
//     model:"Tata",
//     color:"black"
// };
// console.log(car.name);



//Create an obj person with their name,age and city.
//edit their city original value to chnage it to "new york".
//add a new property country and set it to the united states.
// const person={
//     name:"kamlesh",
//     age:19,
//     city:"ayodhya"
// };
// console.log(person.city)
// person.city="delhi";
// console.log(person.city);
// console.log(person);




//Methods of higher odr function....
// const calculator={
//     sum:function(a,b){
//         return a+b;
//     },
//     mul:function(a,b){
//         return a*b;
//     },
//     sub:function(a,b){
//         return a-b;
//     },
//     div:function(a,b){
//         return a/b;
//     }
// };
// console.log(calculator.sum(1,6));
// console.log(calculator.div(10,5));
// console.log(calculator.mul(10,5));
// console.log(calculator.sum(10,5));
// console.log(calculator.sub(10,5));



//this keyword... this keyword object ko access karne ke liye use kiya jata h , without this keyword we can not access an object...give error.
// syntax  ..(this.obj name)
// const student={
//     name:"kamlesh",
//     math:97,
//     phy:98,
//     eng:98,
//     getavg(){
//         console.log(this);
//         let avg=(this.eng+this.math+this.phy)/3;
//         console.log(`${this.name} got avg marks=${avg}`);
//     }
// }
// student.getavg();



// Try and catch..
// console.log("hello");
// //let kamlesh="kamlesh";
// try{
//     console.log(kamlesh);
// }catch(err){ // err is error
//     console.log("caught an error...");
//     console.log(err);
// }
// console.log("hello2");



//Arrow function..
// const sum=(a,b) => {
//     console.log(a+b);
// };
// sum(2,3);

// const cube=(a) =>{ // in single argument parenthesis become optional ,means we can write  a  instead of(a)
//     console.log(a*a*a);
// };
// cube(3)

// const sub=(a,b) =>{
//     console.log(a-b);
// };
// sub(10,5);


// const hello=() =>{ // if no argument than () is necessary .. nhi to error dega
//     console.log("hello world");
// };
// hello();



//Implicit return..function.  in this function ko kya karna h vo understood rhta h
// const mul=(a,b) =>( // arrow function
//     a*b
// );
// console.log(mul(2,2));


//Set Timeout...
// console.log("hi there!");

// setTimeout( () =>{
//     console.log("Sigmaconcept");
// },4000); // this give output after 4 second
// console.log("welcome to");


//Set interval...ye diye gye time ke according or interval mei multiple time run krega...
// let id=setInterval(()=>{
//     console.log("kamlesh");
// },2000);



//this with arrow function....
//in arrow function this keyword after calling bhi  wahi scope inherit krta h jo scope parents k hota .....esko ham lexical scope bhi bolte h.
//but in normal function calling obj  ke according scope hota h..
// const student={ // normal function
//     name:"kamlesh",
//     marks:95,
//     prop:this,//global scope
//     getname:function(){
//         console.log(this);
//         return this.name;
//     },
//     getmarks:()=>{ // arrow function
//         console.log(this);
//         return this.name;
//     }

// };
// console.log(student);




//Write an arrow function that return the square of a number "a"...
// const getsqr=(a)=>{
//     console.log(a*a);
// };
// getsqr(2);



//Write a function that print "hello" 5 times at interval of 2s each...
// let id=setInterval(()=>{
//     console.log("hello");
// },2000);

// setTimeout(()=>{ // used for stop .... after 12 seconds
//     clearInterval(id);
// },12000);



//Write a function to print a "kamlesh" 5 times at interval of 4second each..
// let id=setInterval(()=>{
//     console.log("kamlesh");
// },4000);
// setTimeout(()=>{
//     clearInterval(id)
// },24000);



//Part 7 practice question....
//Write an arrow function named arrayaverage that accepts an array of number and returns the aversge of those numbers.
// const average=(arr)=>{
//     let output=0;
//     for(let number of arr){
    
//         output+=number;
//     }
//     return output/arr.length;
// };
// let arr=[2,23,3,3,3,33,3,34,4,43,4,343,4,23,43,4,3,34,234,2];
// console.log(average(arr));


// const average=(arr)=>{
//     let output=0;
//     for(let i=0;i<arr.length;i++){
    
//         output+=arr[i];
//     }
//     return output/arr.length;
// };
// let arr=[2,23,3,3,3,33,3,34,4,43,4,343,4,23,43,4,3,34,234,2];
// console.log(average(arr));



// const average=(arr)=>{
//     let output=0;
//     let i=0;
//     while(i<arr.length){
    
//         output+=arr[i];
//         i++;
        
//     }
//     return output/arr.length;
// };
// let arr=[2,23,3,3,3,33,3,34,4,43,4,343,4,23,43,4,3,34,234,2];
// console.log(average(arr));


//Write a arrow function to find a product of element in array...
// const ff=(arr)=>{
//     let output=1;
//     for(let number of arr){
    
//         output*=number;
//     }
//     return output;
// };
// let arr=[2,2,4];
// console.log(ff(arr));



//Write an arrow function named is even() that takes a single number as argument and returns if it is even or not..
// const even=(num)=>{
//     if(num%2==0){
//         console.log("even");
//     }else{
//         console.log("odd");
//     }
// };
// let num=5;
// console.log(even(num));


//Qs3.Whatistheoutputofthefollowingcode:
// const object={
//     message:'Hello,World!',
//     logMessage(){
//         console.log(this.message);
//     }
// };

// setTimeout(object.logMessage,1000);




// Qs4.Whatistheoutputofthefollowingcode
// let length=4;
// function callback(){
// console.log(this.length);
// }
// const object={
//     length:5,
//     method(callback){
//         callback();
//     },

// };
// object.method(callback,1,2);




//Part 8.... Array method..
//foreach method ...run on one by one on each element...
// let arr=[1,2,3,4,5];
// let print=function (el){
//     console.log(el);
// }
// arr.forEach(print);

// //or
// arr.forEach(function(el){
//     console.log(el);
// });

// //arrow function
// arr.forEach((el)=>{
//     console.log(el);
// });


//implentation of foreach on obj...
// let array=[{
//     name:"kamlesh",
//     marks:98,
// },{
//     name:"kamal",
//     marks:99,
// }];
// array.forEach((el)=> {
//     console.log(el.marks)

// });



//Map function....it is same as foreach method but it make new array which is same as original array size..
// let num=[1,2,3,3,4,4,5,5,];
// let double= num.map((el)=>{
//     return el*el;//agr ye return n hota toh ye undefined retrun karta har yek value ko..
// });
// console.log(double);



// //map method on obj... 
// let student=[{
//     name:"kamlesh",
//     marks:94,
// },{
//     name:"kamal",
//     marks:95,
// }];
// let gpa=student.map((el)=>{
//     return el.marks/10;
// });
// console.log(gpa);



//Filter method..
// let num=[1,2,3,34,3,6,56];
// let ans=num.filter((el)=>{
//     return el%2==0;//filter acording the condition..
// });
// console.log(ans);



//Every method...retrun true if every element of array gives true for each some function.else return false.
// let num=[2,4,6];
// //ye method same as And operator eork krta h..
// let ans=num.every((el)=>{
//     return el%2==0;
// });
// console.log(ans);



//Some method.....work as or ..
// let num=[2,5,6];
// //ye method same as or operator eork krta h..
// let ans=num.some((el)=>{
//     return el%2==0;
// });
// console.log(ans);




//Reduce method....reduces the array in a single value...
// let num=[1,2,,45,45,5];
// let ans=num.reduce((res,el)=>{ // (accumulator,element)
//     return (res+el);
// });
// console.log(ans)




//Finding the max num in array...
// let array=[1,2,2,3,445,6,56];
// let max=0;
// for(let i=0;i<array.length;i++){
//     if(max<array[i]){
//         max=array[i];
//     }
// }
// console.log(max);


//using reduce function..find max number...
// let max=array.reduce((max,el)=>{
//     if(el>max){
//         return el;
//     }
// else{
//     return max;
// }
// });
// console.log(max)



//Check if all numbers in our array are multiple of 10 or not...
// let num=[20,50,40];

// for(let i=0;i<num.length;i++){
//     if(num[i]%10 == 0){
//         console.log("true");
//     }
//     else{
//         console.log("false");

//     }
// }


// let num = [20, 50, 40];

// num.forEach(n => {
//   if (n % 10 == 0) {
//     console.log("true");
//   } else {
//     console.log("false");
//   }
// });


// let num=[20,40,30];
// let ans=num.every((el)=>{
//     return el%10==0;
// });
// console.log(ans)




//Create a function to find a min number in an array.
// let num=[121324,5,46,56,7,67,6];
// let uotput=0;
// for(let i=0;i<num.length;i++){
//     if(uotput<num[i]){
//         uotput=num[i]
//     }
// };
// console.log(uotput)



// let min=num.reduce((min,el)=>{
//     if(min<el){
//         return min;
//     }else{
//         return el;
//     }
// });
// console.log(min)




// function getmin(num){
//     let min=num.reduce((min,el)=>{
//         if(min<el){
//             return min;
//         }else{
//             return el;
//         }
//     });
//     return min;
// };
// console.log(getmin(num))



//Default parameters....
// function sum(a,b,c=1){
//     return a+b+c;
// };
// console.log(sum(2,3));


//value are assgn by ordr....
// function sum(a=1,b){
//     return a+b;
// };
// console.log(sum(2))// error...dega bcz b is not defined




//Spread method...
// let str="kamlesh";
// function spread(str){
//     console.log(...str);
// };
// spread(str);


//Finding min num using spread function with math module...
// let arr=[12,3,43,54,56,5,767,6];
// console.log(Math.min(...arr));//...arr spread all element one by one.


// let arr=[12,3,43,54,56,5,767,6];
// console.log(Math.max(...arr));//...arr spread all element one by one.




//Spread with array literals...
// let arr=[1,2,3,434,4];
// let newarr=[...arr];
// console.log(newarr);


// let char =[..."hello"];
// console.log(char);

// let odd=[3,5,7,9];
// let even=[2,4,6];
// let num=[...even,...odd];
// console.log(num);



//Spread with obj literal...
// const data={
//     email:"iron@gmail.com",
//     password:"abcd",
// };
// const datacpy={...data,id:123};
// console.log(datacpy);


// let arr=[1,2,3,4];//values..
// let obj1={...arr};//key:value...key is inedx of ellement
// console.log(obj1);




//Rest..function to take an indefinit num of arg  and bundle them in an array.
// function sum(...arg){
//     return arg.reduce((sum,el)=>sum+el);

// };
// console.log(sum(1,2,3));



// function min(...args){
//     return args.reduce((min,el)=>{
//         if(min>el){
//             return el;
//         }else{
//             return min;
//         }
//     })
// };
// console.log(min(1,2,3,34,5,656));



//args...mein ham message bhi print karwa sakte h..
// function min(msg,...args){//msg mei ham koi bhi data type enter karenge to bhi vo as a msg hi consider karega
//     console.log(msg);
//         return args.reduce((min,el)=>{
//             if(min>el){
//                 return el;
//             }else{
//                 return min;
//             }
//         })
//     };
//     console.log(min("hello",1,2,3,34,5,656));

    



//Destructuring....storing values of array into multiple variables...
// let names=["kamlesh","kamal","priya"];
// let [winner,runnerup]=names;
// console.log(winner,runnerup);//"kamlesh","kamal"


//We can use a rest method in distructuring ...
// let names=["kamlesh","kamal","priya"];
// let n=[winner,runnerup, ...others] = names;//"kamlesh","kamal"
// console.log(n)//...others work as rest concept...




//Distructring on objects...
// const student={
//     name:"kamlesh",
//     age:18,
//     class:"BCA",
//     subject:["maths","dsa","cpp"],
//     username:"kamlesh@123",
//     password:"abc"
// }
// let username=student.username;  // simople method
// console.log(username);


//using distructuring method..
// let{username,password}=student;
//let{username:user,password}=student;
// let{username,password,city="ayodhya"}=student;//we can add a data at here...





//Call stack... basically calling of many function  yaha stcak ke ander function ki calls store hoti h 

// function demo1(){
//     console.log("hello");
// }

// function demo2(){
//     demo1();
// }
// console.log(demo2());





//Call back hell....
h1=document.querySelector("h1");

function changecolor(color,delay,nextchangecolor){ // nextchangecolor is call back function
    setTimeout(()=>{
        h1.style.color=color;
        if(nextchangecolor) nextchangecolor();
    },delay);
}

changecolor("red",1000,()=>{
    changecolor("orange",1000,()=>{
        changecolor("green",1000,()=>{
            changecolor("pink",1000); // call back hell...means nesting of calling of function
        });
    });
});

