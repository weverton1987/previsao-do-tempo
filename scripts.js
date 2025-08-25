const key = '1b6fe71d363e9956c8ceb794a2c9ee61'

function colocarDadosNaTela (dados) {
    document.querySelector('h2').innerHTML = dados.name
    document.querySelector('.grau').innerHTML = Math.floor(dados.main.temp) + ' °C'
    document.querySelector('.tempo').innerHTML = dados.weather[0].description
    document.querySelector('.umidade').innerHTML ='Umidade ' + dados.main.humidity + ' %'
    document.querySelector('.imagem').src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}.png`
}

async function buscarCidade (cidade) {
    const dados = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br&units=metric`).then(resposta => resposta.json())
    colocarDadosNaTela(dados)
}

function cliqueiNoBotao () {
    const cidade = document.querySelector('.input-cidade').value
    buscarCidade(cidade)
}