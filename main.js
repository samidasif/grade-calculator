let name = "Samid"
let num  =  12
// let third_type_type = "boolean" 
// "true","false"
//    1  ,  0
console.log(6 == 5)
console.log(true+true)
// == only compare value         ==>values barabr ho
// === compare value as well as data type ==>values aur datab type dono barabr hoon
// !   not operator              ==> opposite krta hai
// >   greater than              ==> bara ho
// <   smaller than              ==> chota ho
// !=  not equal to              ==> barabr nhi ho
// !== not double equal          ==> value barabr nhi ho
// >=  greater than and equal to ==> ya bara ho ya barabr
// <= less than and equal to     ==> ya chota ho ya barabr
console.log(1 === true)
console.log(1 == true)
console.log( true + 1)
console.log(true + 1 - true)
console.log(!false)
console.log(!true)
console.log(!1)
console.log(!0)
console.log(!-27)
console.log(!"hello world")
console.log(!"")
// let user_name = prompt("Enter Your Name: ")
// console.log(user_name === "Samid")


//greater than 100 ==> invalid
//less than 0      ==> invalid
//80-100           ==>A*
//70-80            ==>A
//60-70            ==>B
//50-60            ==>C
//40-50            ==>D
//30-40            ==>E
//less than 30     ==>Fail

let percentage = Number(prompt("enter your percentage"))
console.log(percentage)
if (percentage > 100){ 
    alert("invalid")
} else if (percentage < 0){
    alert("invalid")
} else if (percentage >= 80){
    alert("A*")
} else if (percentage >= 70){
    alert("A")
} else if (percentage >= 60){
    alert("B")
} else if (percentage >= 50){
    alert("C")
} else if (percentage >= 40){
    alert("D")
} else if (percentage >= 30){
    alert("E")
} else {
    alert("FAIL")
}