
const display = document.getElementById("display");
const historyList = document.getElementById("historyList");

function appendNumber(number) {
  display.value += number;
}

function appendOperator(operator) {
  const lastChar = display.value.slice(-1);

 
  if (display.value === '' && ['*', '/', '%'].includes(operator)) return;

  if (!isOperator(lastChar) || ['(', ')'].includes(lastChar)) {
    display.value += operator;
  }
}

function isOperator(char) {
  return ['+', '-', '*', '/', '%'].includes(char);
}


function appendDot() {
  const tokens = display.value.split(/[\+\-\*\/\%\(\)]/);
  const lastToken = tokens[tokens.length - 1];

  if (!lastToken.includes('.')) {
    display.value += '.';
  }
}

function clearDisplay() {
  display.value = '';
}


function deleteLast() {
  display.value = display.value.slice(0, -1);
}


function calculate() {
  try {
    const expression = display.value.replace(/%/g, '/100');
    const result = eval(expression); 

    addToHistory(display.value, result);
    display.value = result;
  } catch (error) {
    display.value = 'Error';
  }
}


function addToHistory(expression, result) {
  const listItem = document.createElement('li');
  listItem.textContent = `${expression} = ${result}`;
  historyList.prepend(listItem); 
}

function toggle() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}


function copyResult() {
  if (display.value) {
    navigator.clipboard.writeText(display.value).then(() => {
      alert("Copied to clipboard!");
    });
  }
}


document.addEventListener("keydown", function (event) {
  const key = event.key;

  if (!isNaN(key) || ['+', '-', '*', '/', '%', '.', '(', ')'].includes(key)) {
    display.value += key;
  } else if (key === 'Enter') {
    event.preventDefault(); 
    calculate();
  } else if (key === 'Backspace') {
    deleteLast();
  } else if (key === 'Escape') {
    clearDisplay();
  }
});
