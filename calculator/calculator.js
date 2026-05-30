function calculate(operator) {
    // Get values from the two input fields
    const val1 = parseFloat(document.getElementById('num1').value); 
    const val2 = parseFloat( document.getElementById('num2').value);
    const resultElement = document.getElementById('result');
     let total = 0;

    // 1.Check if any field is empty
    if (val1 === "" || val2 === "") {
        alert("Fields cannot be empty!"); 
        return;
    }

    // Convert inputs to numbers
    const n1 = parseFloat(val1);
    const n2 = parseFloat(val2);

    // 2.Check if inputs are valid numbers 
    if (isNaN(n1) || isNaN(n2)) {
        alert("Please enter valid numbers!"); 
        return;
    }

    // 3. Perform Calculations 
    switch (operator) {
        case '+':
        total = n1 + n2;
        break; 
        case '-':
        total = n1 - n2;
        break; 
        case '*': 
        total = n1 * n2; 
        break; 
        case '/': 
        // Handle division by zero
            if (n2 === 0) {
                alert("Cannot divide by zero!"); 
                return;
            }
            total = n1 / n2;
            break;
    }

    // 4. Display Result dynamically 
    resultElement.innerText = total;
}

// Reset
function resetInputs() {
    document.getElementById('num1').value = "";
    document.getElementById('num2').value = "";
    document.getElementById('result').innerText = "0";
}

function calculate(operator) {
    // 1. Get the raw values first to check for empty strings
    const raw1 = document.getElementById('num1').value; 
    const raw2 =document.getElementById('num2').value;
    const resultElement = document.getElementById('result');

    // 2. Validate: Check if any field is empty
    if (raw1 === "" || raw2 === "") {
        alert("Fields cannot be empty!");
        return;
    }

    const n1 = parseFloat(raw1);
    const n2 = parseFloat(raw2);

    // 4. Validate: Check if inputs are valid numbers 
    if (isNaN(n1) || isNaN(n2)) {
        alert("Please enter valid numbers!"); 
        return;
    }

    let total = 0;
    switch (operator) {
        case '+':
            total = n1 + n2; 
            break; 
        case '-':
            total = n1 - n2; 
            break; 
        case '*': 
            total = n1 * n2; 
            break; 
        case '/': 
            // Handle division by zero 
            if (n2 === 0) {
                alert("Cannot divide by zero!");
                return;
            }
            total = n1 / n2;
            break;
    }

    //Display Result dynamically 
    resultElement.innerText = total;
}

// Reset function to clear inputs 
function clearAll() {
    document.getElementById('num1').value = 0;
    document.getElementById('num2').value = 0;
    // document.getElementById('result').innerText = "0";
}