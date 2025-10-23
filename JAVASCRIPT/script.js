document.addEventListener('DOMContentLoaded', () => {
    // Seleciona todos os botões de pergunta
    const questions = document.querySelectorAll('.faq-question');

    questions.forEach(question => {
        question.addEventListener('click', () => {
            // Seleciona o elemento resposta associado
            const answer = question.nextElementSibling;
            
            // Alterna a classe 'active' no botão de pergunta
            question.classList.toggle('active');

            // Alterna o ícone
            const icon = question.querySelector('.icon');
            if (question.classList.contains('active')) {
                icon.textContent = '—'; // Muda para um traço (ou 'x')
                // Abre a resposta, ajustando a altura para o scrollHeight (altura real do conteúdo)
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                icon.textContent = '+'; // Muda para um sinal de mais
                // Fecha a resposta
                answer.style.maxHeight = null;
            }
        });
    });
});