//Samuel Roberto Dias Batista Amate 3°DS AMS0

let nome = "Ana";
const idade = 17;

console.log(nome, idade);

if (idade >= 18){
    console.log('Pode Entrar');
} else {
    console.log('Não pode entrar');
}

for (let i = 0; i < 5; i++){
    console.log(i);
}

function cumprimentar(nome){
    console.log("Olá " + nome)
}

cumprimentar("Ana");
cumprimentar("Carlos");

/*let alunos = ['Ana', 'Carlos'];

alunos.push('Beatriz');

console.log(alunos);
*/
//programa controle alunos

let alunos = [];

function adicionarAluno(nome){
    alunos.push(nome);
    console.log("Aluno adicionado: ", nome);
}

function listarAlunos(){
    console.log("Lista de alunos:");
    for (let i = 0; i < alunos.length; i++){
        console.log(i + " - " + alunos[i]);
    }
}

function removerAluno(nome){
    let index = alunos.indexOf(nome);
if (index > -1) {
    alunos.splice(index, 1);
    console.log("Aluno removido: ", nome);
} else {
    console.log("Aluno não encontrado");
}

}

adicionarAluno("Geleia");
adicionarAluno("Romero");
adicionarAluno("Gustavo");
listarAlunos();
removerAluno("Romero");
listarAlunos();


