// Even/Odd Checker
function evenOddChecker() {
    let num = Number(prompt("Enter a number:"));
    if(num % 2 === 0){
        alert(num + " is Even");
    } else {
        alert(num + " is Odd");
    }
}

// Simple Calculator
function simpleCalculator() {
    let num1 = Number(prompt("Enter first number:"));
    let num2 = Number(prompt("Enter second number:"));
    let operator = prompt("Enter operator (+, -, *, /):");

    let result;
    if(operator === "+"){
        result = num1 + num2;
    } else if(operator === "-"){
        result = num1 - num2;
    } else if(operator === "*"){
        result = num1 * num2;
    } else if(operator === "/"){
        result = num1 / num2;
    } else{
        result = "Invalid operator!";
    }

    alert("Result: " + result);
}
