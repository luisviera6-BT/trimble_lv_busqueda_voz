const startBtn = document.getElementById('start-btn');
const resultado = document.getElementById('resultado');
const filtroTipo = document.getElementById('filtro-tipo');
const tablaBody = document.querySelector('#tabla-resultados tbody');

// Simulación de archivos (esto vendría de Trimble Connect en el futuro)
const archivos = [
  { nombre: 'puente.ifc', tipo: '.ifc', version: 'v2.3' },
  { nombre: 'plano.dwg', tipo: '.dwg', version: '2022' },
  { nombre: 'manual.pdf', tipo: '.pdf', version: '1.0' },
  { nombre: 'edificio.ifc', tipo: '.ifc', version: 'v4' }
];

// Reconocimiento de voz
const reconocimiento = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
reconocimiento.lang = 'es-ES';

startBtn.addEventListener('click', () => {
  reconocimiento.start();
  resultado.textContent = "Escuchando...";
});

reconocimiento.onresult = (event) => {
  const transcript = event.results[0][0].transcript.toLowerCase();
  resultado.textContent = `Dijiste: "${transcript}"`;
  buscarArchivo(transcript);
};

function buscarArchivo(texto) {
  const filtro = filtroTipo.value;
  const resultados = archivos.filter(archivo => {
    const coincideTexto = archivo.nombre.toLowerCase().includes(texto.replace('busca archivo ', ''));
    const coincideTipo = filtro ? archivo.tipo === filtro : true;
    return coincideTexto && coincideTipo;
  });

  mostrarResultados(resultados);
}

function mostrarResultados(resultados) {
  tablaBody.innerHTML = '';
  resultados.forEach(archivo => {
    const fila = `<tr>
      <td>${archivo.nombre}</td>
      <td>${archivo.tipo}</td>
      <td>${archivo.version}</td>
    </tr>`;
    tablaBody.innerHTML += fila;
  });
}