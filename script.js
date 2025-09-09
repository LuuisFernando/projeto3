document.querySelector('.busca').addEventListener('submit', async (event) => {
    event.preventDefault() //previne o comportamento padrão que o formulario deveria ter


    let input = document.querySelector('#searchInput').value // verifica o que usuario digitou
    

    if(input !== '') {
        showWarning('Carregando...')
    }

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(input)}&appid=ca6a344a4ac896e9d9583cebf6e2b75c&units=metric&lang=pt_br`
    
    let results = await fetch(url)
    let json = await results.json()

    if(json.cod === 200) {
        clearInfo()
        showInfo({
            name: json.name,
            country: json.sys.country,
            temp: json.main.temp,
            tempIcon: json.weather[0].icon,
            windSpeed: json.wind.speed,
            windAngle: json.wind.deg
        })
    } else{
        clearInfo()
        showWarning('Não encontramos esta locaização.')

    }

})


function showWarning(msg) {
    document.querySelector('.aviso').innerHTML = msg
}


function showInfo(json){
    showWarning('')

    document.querySelector('.resultado').style.display = 'block'

    document.querySelector('.titulo').innerHTML = `${json.name}, ${json.country}`
    document.querySelector('.tempInfo').innerHTML = `${json.temp} <sup> ºC </sup>`
    document.querySelector('.ventoInfo').innerHTML = `${json.windSpeed} <span>km/h</span>`


    document.querySelector('.ventoPonto').style.transform = `rotate(${json.windAngle-90}deg)`
    document.querySelector('.temp img').setAttribute('src', `http://openweathermap.org/img/wn/${json.tempIcon}.png`)

}

function clearInfo(){
    showWarning('')
    document.querySelector('.resultado').style.display = 'none'
   
}