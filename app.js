function executarFor() {
    let output = document.getElementById('output-for');
    output.innerHTML = '';
    
    for (let i = 1; i <= 10; i++) {
        output.innerHTML += i + ' ';
    }
    output.innerHTML += '<br><br>';
    
    for (let i = 2; i <= 20; i += 2) {
        output.innerHTML += i + ' ';
    }
    output.innerHTML += '<br><br>';
    
    for (;;) {
        let senha = prompt('Digite a senha:');
        if (senha === '1234') {
            output.innerHTML += 'Senha correta!';
            break;
        }
        alert('Senha incorreta!');
    }
}

function executarWhile() {
    let output = document.getElementById('output-while');
    output.innerHTML = '';
    
    let i = 1;
    while (i <= 10) {
        output.innerHTML += i + ' ';
        i++;
    }
    output.innerHTML += '<br><br>';
    
    let j = 2;
    while (j <= 20) {
        output.innerHTML += j + ' ';
        j += 2;
    }
}

function executarDoWhile() {
    let output = document.getElementById('output-dowhile');
    output.innerHTML = '';
    
    let i = 1;
    do {
        output.innerHTML += i + ' ';
        i++;
    } while (i <= 10);
    output.innerHTML += '<br><br>';
    
    let j = 2;
    do {
        output.innerHTML += j + ' ';
        j += 2;
    } while (j <= 20);
}
