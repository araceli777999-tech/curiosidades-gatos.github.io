const frases = [
  'Los gatos disfrutan más el hogar cuando tienen refugios, juego y rutinas estables.',
  'Observar cambios en el apetito, el sueño o el ánimo ayuda a cuidar mejor a un gato.',
  'Un espacio tranquilo, limpio y seguro mejora mucho la convivencia con los felinos.',
  'El juego corto y frecuente suele ser mejor que sesiones largas e intensas.'
];

const fotos = [
  { src: 'media/imagen-1.jpg', texto: 'Los gatos necesitan juego, descanso, alimentación adecuada y espacios tranquilos.' },
  { src: 'media/imagen-2.jpg', texto: 'El juego ayuda a estimular su mente y a gastar energía de forma saludable.' },
  { src: 'media/imagen-3.jpg', texto: 'El descanso es una parte esencial de su bienestar diario.' },
  { src: 'media/imagen-4.jpg', texto: 'Explorar el entorno les permite sentirse activos y seguros.' }
];

const galeria = [
  { src: 'media/imagen-1.jpg', texto: 'Observación y curiosidad: una característica muy común en los gatos.' },
  { src: 'media/imagen-2.jpg', texto: 'Juego: actividad importante para su desarrollo y equilibrio.' },
  { src: 'media/imagen-3.jpg', texto: 'Descanso: los gatos pasan muchas horas durmiendo o relajados.' },
  { src: 'media/imagen-4.jpg', texto: 'Exploración: conocer su entorno les da seguridad.' },
  { src: 'media/imagen-5.jpg', texto: 'Rutina: la alimentación y el agua limpia son básicas.' },
  { src: 'media/imagen-6.jpg', texto: 'Bienestar: tranquilidad, higiene y afecto respetuoso.' }
];

const temas = ['theme-warm', 'theme-forest'];
let indiceFrase = 0;
let indiceFoto = 0;
let indiceTema = -1;
let indiceGaleria = 0;

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const btnTexto = document.getElementById('btnTexto');
const btnImagen = document.getElementById('btnImagen');
const btnColor = document.getElementById('btnColor');
const fraseDinamica = document.getElementById('fraseDinamica');
const fotoPrincipal = document.getElementById('fotoPrincipal');
const textoFoto = document.getElementById('textoFoto');
const formulario = document.getElementById('catForm');
const resultadoFormulario = document.getElementById('resultadoFormulario');
const btnGaleria = document.getElementById('btnGaleria');
const galeriaDestacada = document.getElementById('galeriaDestacada');
const galeriaTexto = document.getElementById('galeriaTexto');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const abierto = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(abierto));
  });
}

if (btnTexto && fraseDinamica) {
  btnTexto.addEventListener('click', () => {
    indiceFrase = (indiceFrase + 1) % frases.length;
    fraseDinamica.textContent = frases[indiceFrase];
  });
}

if (btnImagen && fotoPrincipal && textoFoto) {
  btnImagen.addEventListener('click', () => {
    indiceFoto = (indiceFoto + 1) % fotos.length;
    fotoPrincipal.src = fotos[indiceFoto].src;
    textoFoto.textContent = fotos[indiceFoto].texto;
  });
}

if (btnColor) {
  btnColor.addEventListener('click', () => {
    temas.forEach((tema) => document.body.classList.remove(tema));
    indiceTema = (indiceTema + 1) % temas.length;
    document.body.classList.add(temas[indiceTema]);
  });
}

if (formulario && resultadoFormulario) {
  formulario.addEventListener('submit', (event) => {
    event.preventDefault();

    const datos = new FormData(formulario);
    const nombre = datos.get('nombre');
    const edad = Number(datos.get('edad'));
    const tema = datos.get('tipo');
    const actividad = datos.get('actividad');
    const energia = Number(datos.get('energia'));
    const cuidados = datos.getAll('cuidado');

    let etapa = 'adulto';
    if (edad < 1) etapa = 'cachorro';
    if (edad >= 8) etapa = 'senior';

    let mensaje = `${nombre}, tu gato se encuentra en etapa ${etapa}. `;
    mensaje += `El tema que más te interesa es ${tema} y observas que suele ${actividad}. `;

    if (cuidados.length >= 3) {
      mensaje += 'Tu rutina de cuidado va bastante bien; conviene mantenerla con constancia. ';
    } else {
      mensaje += 'Puedes reforzar la rutina con agua limpia, arenero higiénico, juego y revisión veterinaria. ';
    }

    if (energia >= 8) {
      mensaje += 'Como tiene mucha energía, es buena idea ofrecer más momentos de juego durante el día.';
    } else if (energia <= 3) {
      mensaje += 'Si notas energía baja de forma repentina, conviene observar otros cambios en su conducta.';
    } else {
      mensaje += 'El nivel de energía parece equilibrado para una rutina tranquila.';
    }

    resultadoFormulario.textContent = mensaje;
  });
}

if (btnGaleria && galeriaDestacada && galeriaTexto) {
  btnGaleria.addEventListener('click', () => {
    indiceGaleria = (indiceGaleria + 1) % galeria.length;
    galeriaDestacada.src = galeria[indiceGaleria].src;
    galeriaTexto.textContent = galeria[indiceGaleria].texto;
  });
}
