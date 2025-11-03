let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons);
arr.forEach(button => {
    button.addEventListener('click', (e) =>{
        if(e.target.innerHTML == '='){
            string = eval(string);
            input.value = string;
        }

        else if(e.target.innerHTML == 'AC'){
            string = "";
            input.value = string;
        }
        else if(e.target.innerHTML == 'DEL'){
            string = string.substring(0, string.length-1);
            input.value = string;
        }
        else{
            string += e.target.innerHTML;
            input.value = string;
        }
        
    })
})

document.addEventListener('keydown', (event) => {
    let key = event.key;

    // Allow numbers and basic operators
    if((key >= '0' && key <= '9') || key === '+' || key === '-' || key === '*' || key === '/' || key === '.' || key === '%') {
        string += key;
        input.value = string;
    }

    // Press Enter to calculate
    else if (key === 'Enter') {
        string = eval(string);
        input.value = string;
    }

    // Press Backspace to delete last digit
    else if (key === 'Backspace') {
        string = string.substring(0, string.length - 1);
        input.value = string;
    }

    // Press Escape to clear all
    else if (key === 'Escape') {
        string = "";
        input.value = string;
    }
});


