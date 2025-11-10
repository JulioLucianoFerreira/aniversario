
const dataDoEvento = new Date("mar 20, 2028 19:00:00");
const timeStampDoEvento = dataDoEvento.getTime();

const contaAsHoras = setInterval(function() {
    const agora = new Date();
    const timeStampAtual = agora.getTime();

    const distanciaAteOEvento = timeStampDoEvento - timeStampAtual;

    const diaEmMs = 1000 * 60 * 60 *24;
    const horaEmms = 1000 * 60 * 60;
    const minutoEmMS = 1000 * 60;

    const diasAteOEvento = Math.floor(distanciaAteOEvento / diaEmMs);
    const horasAteOEvento = Math.floor((distanciaAteOEvento % diaEmMs) / horaEmms);
    const minutosAteOEvento = Math.floor((distanciaAteOEvento % horaEmms) / minutoEmMS);
    const segundosAteOEvento = Math.floor((distanciaAteOEvento % minutoEmMS) / 1000);

    document.getElementById('dias').innerHTML = `${diasAteOEvento}`;
    document.getElementById('horas').innerHTML = `${horasAteOEvento}`;
    document.getElementById('minutos').innerHTML = `${minutosAteOEvento}`;
    document.getElementById('segundos').innerHTML = `${segundosAteOEvento}`;

    if (distanciaAteOEvento < 0) {
        clearInterval(contaAsHoras);
        document.getElementById('contador').innerHTML = 'Evento expirado';
    }
}, 1000);