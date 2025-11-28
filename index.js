

// Tableau des questions 
const questions = [
 
  {
    question: "Quel pays faisait partie des Puissances de l'Axe avec l'Allemagne et l'Italie ?",
    options: ["Royaume-Uni", "Japon", "Union Soviétique", "États-Unis"],
    answer: "Japon"
  },
  {
    question: "Qui est a la base de la seconde guerre mondial ?",
    options: ["kim jong hun", "muhamar kadafi", "adolph hitler", "musolini"],
    answer: "adolph hitler"
  },
  {
    question: "Quel pays des Alliés a rejoint la guerre après l'attaque de Pearl Harbor en décembre 1941 ?",
    options: ["Chine", "Canada", "États-Unis", "Australie"],
    answer: "États-Unis"
  },
  {
    question: "Quelle date marque le début officiel de la Seconde Guerre mondiale en Europe ?",
    options: ["6 juin 1944", "1er septembre 1939", "8 mai 1945", "7 décembre 1941"],
    answer: "1er septembre 1939"
  },
  
  {
    question: "Dans quel pays d'Afrique du Nord les Alliés ont-ils lancé l'Opération Torch en 1942 ?",
    options: ["Égypte", "Algérie et Maroc", "Afrique du Sud", "Éthiopie"],
    answer: "Algérie et Maroc"
  },
  {
    question: "Quel rôle principal les colonies et territoires africains ont-ils joué dans l'effort de guerre allié ?",
    options: ["Fournir uniquement des bases navales", "Fournir des troupes, des matières premières et des produits agricoles", "Refuser toute implication militaire", "Servir uniquement de zones de repli pour les chefs d'État"],
    answer: "Fournir des troupes, des matières premières et des produits agricoles"
  },
 
  {
    question: "Quel impact social majeur a suivi la guerre dans les pays colonisés d'Asie et d'Afrique ?",
    options: ["Un renforcement du système colonial", "L'accélération des mouvements d'indépendance (décolonisation)", "Une baisse des impôts et des taxes", "Une diminution des échanges commerciaux internationaux"],
    answer: "L'accélération des mouvements d'indépendance (décolonisation)"
  },
  {
    question: "La création de l'Organisation des Nations Unies (ONU) en 1945 visait principalement à :",
    options: ["Réguler le commerce mondial", "Promouvoir la paix et la coopération internationale", "Financer la reconstruction de l'Europe uniquement", "Établir une monnaie unique mondiale"],
    answer: "Promouvoir la paix et la coopération internationale"
  },
  {
    question: "Quel programme économique a été mis en place par les États-Unis pour aider à la reconstruction de l'Europe après 1947 ?",
    options: ["Le Plan Dawes", "Le Pacte Briand-Kellogg", "Le Plan Marshall", "Le New Deal"],
    answer: "Le Plan Marshall"
  },
  {
    question: "Dans quelle ville les États-Unis ont-ils largué la première bombe atomique en août 1945 ?",
    options: ["Tokyo", "Nagasaki", "Hiroshima", "Kyoto"],
    answer: "Hiroshima"
  },
  {
    question: "Quel général français a lancé l'Appel du 18 juin 1940, marquant le début de la Résistance française ?",
    options: ["Philippe Pétain", "Jean de Lattre de Tassigny", "Charles de Gaulle", "Leclerc"],
    answer: "Charles de Gaulle"
  },

];

// Récupération des éléments HTML
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const scoreEl = document.getElementById('score');
const currentEl = document.getElementById('current');
const totalEl = document.getElementById('total');

// Variables d'état du quiz
let currentIndex = 0;
let score = 0;
let answered = false;

// FONCTIONS DE LOGIQUE DU QUIZ


  // Affiche la question et les options actuelles.
 
function loadQuestion() {
  answered = false;
  nextBtn.disabled = true;
  optionsEl.innerHTML = '';
  scoreEl.style.display = 'none';
  restartBtn.style.display = 'none';
  
  if (currentIndex >= questions.length) {
    showFinalScore();
    return;
  }

  const q = questions[currentIndex];
  questionEl.textContent = q.question;
  currentEl.textContent = currentIndex + 1;

  q.options.forEach(optText => {
    const btn = document.createElement('button');
    btn.className = 'opt';
    btn.type = 'button';
    btn.textContent = optText;
    btn.dataset.value = optText;
    
    // Attacher l'événement de vérification de la réponse
    btn.addEventListener('click', () => handleOptionClick(btn, q.answer));
    optionsEl.appendChild(btn);
  });
}


  // Gère le clic sur une option, vérifie la réponse et met à jour l'affichage.

function handleOptionClick(button, correctAnswer) {
  if (answered) return;
  answered = true;

  // Désactiver tous les boutons d'options après le clic
  const all = Array.from(optionsEl.querySelectorAll('.opt'));
  all.forEach(b => { b.classList.add('disabled'); b.disabled = true; });

  const chosen = button.dataset.value;
  if (chosen === correctAnswer) {
    button.classList.add('correct');
    score++;
  } else {
    button.classList.add('wrong');
    // Mettre en évidence la bonne réponse
    const correctBtn = all.find(b => b.dataset.value === correctAnswer);
    if (correctBtn) correctBtn.classList.add('correct');
  }

  nextBtn.disabled = false; // Activer le bouton Suivant
}

  // Affiche le score et le message de fin de quiz.
 
function showFinalScore() {
  questionEl.textContent = "Quiz terminé !";
  optionsEl.innerHTML = '';
  nextBtn.disabled = true;
  scoreEl.style.display = 'block';
  scoreEl.textContent = `Score final : ${score} / ${questions.length}`;
  restartBtn.style.display = 'inline-block';
  currentEl.textContent = questions.length;
}

// INITIALISATION ET ÉVÉNEMENTS


  // Configure les écouteurs d'événements et démarre le quiz.

function init() {
  // Afficher le nombre total de questions au départ
  totalEl.textContent = questions.length;
  
  // Événement du bouton "Suivant"
  nextBtn.addEventListener('click', () => {
    currentIndex++;
    loadQuestion();
  });

  // Événement du bouton "Recommencer"
  restartBtn.addEventListener('click', () => {
    currentIndex = 0;
    score = 0;
    loadQuestion();
  });

  // Démarrage du quiz
  loadQuestion();
}

// Lancement du quiz
init();
