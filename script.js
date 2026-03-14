const quizQuestions = [
    {
        question: "What is 10 divided by 2?",
        answers: {
            a: '3',
            b: '5',
            c: '115'
        },
        correctAnswer: 'b'  // Key for scoring
    },
    {
        question: "What is 30 divided by 3?",
        answers: {
            a: '3',
            b: '5',
            c: '10'
        },
        correctAnswer: 'c'
    }
    // Add more: { question: "...", answers: {...}, correctAnswer: 'a' }
];

// STEP 2: Generate HTML for all questions
function generateQuestions(questionsArray, containerElement) {
    let outputHTML = '';  // Build HTML string
    let answerOptions;

    for (let questionIndex = 0; questionIndex < questionsArray.length; questionIndex++) {
        answerOptions = [];  // Reset for each question
        
        // Loop through answer choices (a, b, c)
        for (let choiceKey in questionsArray[questionIndex].answers) {
            answerOptions.push(
                `<label>
                    <input type="radio" 
                           name="question${questionIndex}" 
                           value="${choiceKey}">
                    ${choiceKey}: ${questionsArray[questionIndex].answers[choiceKey]}
                </label>`
            );
        }
        
        // Add question + answers to output
        outputHTML += `
            <div class="question">
                ${questionsArray[questionIndex].question}
            </div>
            <div class="answers">
                ${answerOptions.join('')}
            </div>
        `;
    }
    
    // Insert into page
    containerElement.innerHTML = outputHTML;
}

// STEP 3: Calculate and show score with color feedback
function calculateScore(questionsArray, quizContainer, resultsElement) {
    const answerContainers = quizContainer.querySelectorAll('.answers');
    let correctCount = 0;
    
    for (let questionIndex = 0; questionIndex < questionsArray.length; questionIndex++) {
        // Get user's selected answer
        const selectedRadio = answerContainers[questionIndex].querySelector(
            `input[name="question${questionIndex}"]:checked`
        );
        const userChoice = selectedRadio ? selectedRadio.value : null;
        
        // Check and color feedback
        if (userChoice === questionsArray[questionIndex].correctAnswer) {
            correctCount++;
            answerContainers[questionIndex].style.color = 'lightgreen';
            answerContainers[questionIndex].style.background = '#e8f5e8';
        } else {
            answerContainers[questionIndex].style.color = '#d32f2f';
            answerContainers[questionIndex].style.background = '#ffebee';
        }
    }
    
    // Display final score
    resultsElement.innerHTML = `${correctCount} / ${questionsArray.length} Correct!`;
}

// STEP 4: Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    const quizContainer = document.getElementById('quizContainer');
    const resultsContainer = document.getElementById('resultsContainer');
    const submitButton = document.getElementById('submitButton');
    
    // Generate questions on load
    generateQuestions(quizQuestions, quizContainer);
    
    // Handle submit click
    submitButton.addEventListener('click', function() {
        calculateScore(quizQuestions, quizContainer, resultsContainer);
    });
});
