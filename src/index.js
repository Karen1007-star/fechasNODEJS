function getFechaActual(){
    return Date.now()
}

function getFechaLarga(pais = 'es-ES'){
    const opciones ={
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        timeZoneName: 'short'
    }
    return new Date().toLocaleString(pais,opciones)
}

module.exports={
    getFechaActual,
    getFechaLarga
}