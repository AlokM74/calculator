function restart(){
    window.location="index.html"
}
function addDigitOrOperator(digit){
    let previous_value = document.getElementById('display').value
    let last = previous_value.charAt(previous_value.length-1)
    if((last == "+" || last =="-"||last=="*"||last=="/"||last=="%"||last=='.')&&(digit=="+"||digit=="-"||digit=="*"||digit=="/"||digit=="%" || digit=='.')){
        alert("Please don't write two operators")
    }
    else{
         document.getElementById('display').value = (previous_value+digit)
    }
   
}
function calculateResult(){
    let str = document.getElementById('display').value

    try{
        let answer = eval(str)
        document.getElementById('display').value = answer
    }
    catch{
        alert("Wrong input of numbers")
        document.getElementById('display').value = ''
    }
    
}
function eraseLastDigit(){
    let previous_value = document.getElementById('display').value
    document.getElementById('display').value = previous_value.slice(0,previous_value.length-1)
}
