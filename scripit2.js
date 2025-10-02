function calculartotal(){
    //getelementbyd procura o mesmo elemento com mesmo nome
    let precoprato= parseInt(document.getElementById('prato').value)
    //vou pegar o valor atribuido ao campo de quantidade
    let quantidade= parseInt(document.getElementById('quantidade').value)

    if(precoprato===0){
        document.getElementById('resultado').textContent= 'selecione um prato, por favor'
    }else{
        let total= precoprato * quantidade;
        // faco a varredura do meu html, e vejo onde tem uma tag chaamda ' resultad, 
        //e insiro o texto com o textcontent
        //tofixed(2) sao duas casas decimais
        document.getElementById('resultado').textContent= 'total a pagar' + total.toFixed(2);    
    }
}       