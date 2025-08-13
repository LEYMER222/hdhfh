
  function hisob(op) {
    let a = parseFloat(document.getElementById('a').value);
    let b = parseFloat(document.getElementById('b').value);
    let natijaMatn = document.getElementById('natija');


    let res;
    if (op === '+') { res = a + b; }
    if (op === '-') { res = a - b; }
    if (op === '*') { res = a * b; }
    if (op === '/') {
      if (b === 0) {
        natijaMatn.innerText = "Natija: Nolga bo'lib bo'lmaydi!";
        return;
      }
      res = a / b;
    }

    natijaMatn.innerText = "Natija: " + res;
  }

  function tozalash(){
    document.getElementById('a').value = "";
    document.getElementById('b').value = "";
    document.getElementById('natija').innerText = "Natija: —";
  }