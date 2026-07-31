// SISTEMA BÁSICO DE COMO VAI FUNCIONAR O SAAS DE GERENCIAMENTO DE CAIXA 

const prompt = require('prompt-sync')();
function Comeco(){
    const sistema = prompt("SISTEMA DE GERENCIAMENTO\n\n1 - CAIXA\n2 - VENDAS\n3 - RELATÓRIOS\n4 - DASHBOARD\n: ");
    let resp_sistema = Number(sistema)

    if(resp_sistema === 1){        
        Caixa();
    }
    else if(resp_sistema === 2){
        Vendas();
    }
    else if(resp_sistema === 3){
        Relatorios();
    }
    else if(resp_sistema === 4){
        Dashboard();
    }
    function Caixa(){
        const opcoes_caixa = prompt("CAIXA\n")
        const opcoes_caixa_funcoes = prompt("CAIXA\n\n1 - SALDO\n2 - SANGRIA\n3 - REFORÇO\n4 - SAIR");
    }
    function Vendas(){
        console.log("Teste 2");
    }
    function Relatorios(){
        console.log("Teste 3");
    }
    function Dashboard(){
        console.log("Teste 4");
    }
}


Comeco();