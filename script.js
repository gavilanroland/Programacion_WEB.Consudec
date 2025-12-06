// Respuestas correctas de los quizzes
// Respuestas correctas de los quizzes
const answers = {
    1: ['b', 'c', 'b'], // Google Drive
    2: ['b', 'b', 'c'], // Google Docs
    3: ['b', 'c', 'c'], // Google Sheets
    4: ['b', 'b', 'b'], // Google Forms
    5: ['b', 'b', 'b']  // Canva
};

// Función para cambiar entre unidades
function showUnit(unitNum, e) { // <-- Se añade el argumento 'e' (evento)
    // Ocultar todos los contenidos
    document.querySelectorAll('.unit-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Desactivar todos los botones
    document.querySelectorAll('.unit-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Mostrar la unidad seleccionada
    document.getElementById('unit' + unitNum).classList.add('active');
    
    // Activar el botón correspondiente
    e.target.closest('.unit-btn').classList.add('active'); // <-- Se usa 'e' en lugar de 'event'
    
    // Scroll suave hacia arriba
    window.scrollTo({top: 0, behavior: 'smooth'});
}

// Función para verificar el quiz
function checkQuiz(unitNum) {
    const form = document.getElementById('quiz' + unitNum);
    const result = document.getElementById('result' + unitNum);
    const correctAnswers = answers[unitNum];
    let score = 0;

    // Verificar cada pregunta
    for (let i = 0; i < correctAnswers.length; i++) {
        const selected = form.querySelector(`input[name="q${i+1}"]:checked`);
        if (selected && selected.value === correctAnswers[i]) {
            score++;
        }
    }

    // Calcular porcentaje
    const percentage = (score / correctAnswers.length) * 100;
    
    // Mostrar resultado
    result.classList.add('show');

    if (percentage >= 70) {
        result.classList.remove('fail');
        result.classList.add('pass');
        result.innerHTML = `<strong>¡Aprobado! 🎉</strong><br>Obtuviste ${score} de ${correctAnswers.length} respuestas correctas (${percentage.toFixed(0)}%). ¡Excelente trabajo!`;
    } else {
        result.classList.remove('pass');
        result.classList.add('fail');
        result.innerHTML = `<strong>No aprobado 📚</strong><br>Obtuviste ${score} de ${correctAnswers.length} respuestas correctas (${percentage.toFixed(0)}%). Necesitas al menos 70% para aprobar. ¡Revisa el material y vuelve a intentarlo!`;
    }

    // Scroll suave hacia el resultado
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Animación de entrada al cargar la página
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});