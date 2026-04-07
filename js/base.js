// console - navegador
console.log('Olá, eu sou o console');
console.log('Aprendendo JavaScript');

// variáveis Let ou const
let nome = 'Diego';
let email = 'theodiegocnsl@gmail.com';
let logado = true;
let id = 789456;
let dataNascimento = '01/06';


// exibindo o console
console.log(nome);
console.log(email, logado, id, dataNascimento);

logado = false;
console.log(logado);

// template string
// deve ininciar e terminar com crase
// usamos $() para chamar a variável
console.log(`Nome do Usuário: ${nome} - email: ${email} - logado: ${logado}`);
