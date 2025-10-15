// File: script.js - Versi dengan pilihan jumlah soal

document.addEventListener("DOMContentLoaded", () => {
  // === Elemen utama ===
  const startScreen = document.getElementById("start-screen");
  const startButton = document.getElementById("start-button");
  const quizScreen = document.getElementById("quiz-screen");
  const timerSelect = document.getElementById("timer-select");
  const questionCountSelect = document.getElementById("question-count-select"); // BARU
  const questionElement = document.getElementById("question");
  const optionsContainer = document.getElementById("options-container");
  const feedbackContainer = document.getElementById("feedback-container");
  const nextButton = document.getElementById("next-button");
  const correctScoreElement = document.getElementById("correct-score");
  const incorrectScoreElement = document.getElementById("incorrect-score");
  const progressBarElement = document.getElementById("progress-bar");
  const timerElement = document.getElementById("timer");
  const questionListScreen = document.getElementById('question-list-screen');
  const questionListContainer = document.getElementById('question-list-container');
  const backToStartButton = document.getElementById('back-to-start');
  const quizId = document.getElementById("quiz-id");
  const viewAllButton = document.getElementById('view-all-button');

  // === Dark mode toggle ===
  const darkModeToggle = document.createElement("button");
  darkModeToggle.textContent = "🌙";
  darkModeToggle.classList.add("dark-mode-toggle");
  document.body.appendChild(darkModeToggle);

  darkModeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    darkModeToggle.textContent = document.body.classList.contains("dark-mode")
      ? "☀️"
      : "🌙";
  });

  // === State ===
  let allQuestions = [];
  let timerDuration = 20;
  let timerInterval;
  let currentQuestionIndex = 0;
  let correctScore = 0;
  let incorrectScore = 0;

  // === Fungsi acak array ===
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  // === [DIMODIFIKASI] Load soal dari utility.js sesuai permintaan ===
  async function loadQuestions(count) {
    // Hanya buat ulang soal jika jumlah yang diminta berbeda dari yang sudah ada
    if (allQuestions.length === count) {
      console.log(`Sudah ada ${count} soal. Tidak perlu membuat ulang.`);
      return;
    }

    startButton.disabled = true;
    viewAllButton.disabled = true;
    startButton.textContent = `⏳ Membuat ${count} soal...`;

    console.log(`Memanggil generateUniqueQuizSet untuk ${count} soal...`);

    // Dibuat async agar UI tidak freeze saat membuat banyak soal
    return new Promise(resolve => {
      setTimeout(() => {
        const generatedQuiz = generateUniqueQuizSet(count);
        allQuestions = generatedQuiz.map((quiz, index) => ({
          id: index + 1,
          question: quiz.question,
          options: quiz.options,
          answer: quiz.correctOption
        }));
        console.log(`${allQuestions.length} soal berhasil dibuat.`);

        startButton.disabled = false;
        viewAllButton.disabled = false;
        startButton.textContent = "Mulai Latihan";
        resolve();
      }, 0);
    });
  }

  // === [DIMODIFIKASI] Tombol Mulai quiz ===
  startButton.addEventListener("click", async () => {
    const questionCount = parseInt(questionCountSelect.value);

    // Tunggu sampai soal selesai dibuat sebelum memulai kuis
    await loadQuestions(questionCount);

    if (allQuestions.length === 0) {
      alert("Gagal membuat soal. Silakan coba lagi.");
      return;
    }

    timerDuration = parseInt(timerSelect.value);
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    startQuiz();
  });

  function startQuiz() {
    correctScore = 0;
    incorrectScore = 0;
    correctScoreElement.textContent = 0;
    incorrectScoreElement.textContent = 0;
    currentQuestionIndex = 0;
    shuffleArray(allQuestions);
    displayQuestion();
  }

  // === Tampilkan pertanyaan (menggunakan .innerHTML) ===
  function displayQuestion() {
    feedbackContainer.innerHTML = "";
    optionsContainer.innerHTML = "";
    nextButton.style.display = "none";
    updateProgressBar();

    if (currentQuestionIndex >= allQuestions.length) {
      showFinalScore();
      return;
    }

    const question = allQuestions[currentQuestionIndex];
    questionElement.innerHTML = question.question;

    for (const key in question.options) {
      const btn = document.createElement("button");
      btn.className = "option-button";
      btn.innerHTML = `<span>${question.options[key]}</span>`;
      btn.dataset.answer = key;
      btn.addEventListener("click", selectAnswer);
      optionsContainer.appendChild(btn);
    }
    quizId.textContent = "#ID" + String(question.id).padStart(3, "0");
    startTimer();
  }

  // === Timer, Handle Timeout, Select Answer (Tidak ada perubahan) ===
  function startTimer() {
    clearInterval(timerInterval);
    let timeLeft = timerDuration;
    timerElement.textContent = timeLeft;
    timerElement.classList.remove("low", "critical");
    timerInterval = setInterval(() => {
      timeLeft--;
      timerElement.textContent = timeLeft;
      if (timeLeft <= 15 && timeLeft > 5) timerElement.classList.add("low");
      else if (timeLeft <= 5) {
        timerElement.classList.remove("low");
        timerElement.classList.add("critical");
      }
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        handleTimeout();
      }
    }, 1000);
  }

  function stopTimer() { clearInterval(timerInterval); }

  function handleTimeout() {
    const question = allQuestions[currentQuestionIndex];
    document.querySelectorAll(".option-button").forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.answer === question.answer) btn.classList.add("correct");
    });
    incorrectScore++;
    incorrectScoreElement.textContent = incorrectScore;
    feedbackContainer.innerHTML = `<p style="color: var(--danger); font-weight:600;">⏰ Waktu Habis!</p><p>Jawaban benar ditandai dengan warna hijau.</p>`;
    nextButton.style.display = "inline-block";
  }

  function selectAnswer(event) {
    stopTimer();
    const selected = event.currentTarget;
    const selectedAnswer = selected.dataset.answer;
    const question = allQuestions[currentQuestionIndex];
    document.querySelectorAll(".option-button").forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.answer === question.answer) btn.classList.add("correct");
    });
    if (selectedAnswer === question.answer) {
      correctScore++;
      correctScoreElement.textContent = correctScore;
      selected.classList.add("correct");
      feedbackContainer.innerHTML = `<p style="color: var(--success); font-weight:600;">✅ Jawaban Benar!</p>`;
    } else {
      incorrectScore++;
      incorrectScoreElement.textContent = incorrectScore;
      selected.classList.add("incorrect");
      feedbackContainer.innerHTML = `<p style="color: var(--danger); font-weight:600;">❌ Jawaban Salah!</p>`;
    }
    nextButton.style.display = "inline-block";
  }

  // === Progress bar (Tidak ada perubahan) ===
  function updateProgressBar() {
    const progress = (currentQuestionIndex / allQuestions.length) * 100;
    progressBarElement.style.width = `${progress}%`;
  }

  // === Tampilkan semua soal (menggunakan .innerHTML) ===
  function displayAllQuestions() {
    questionListContainer.innerHTML = "";
    allQuestions.forEach((q, index) => {
      const div = document.createElement("div");
      div.className = "question-item";
      let optionsHTML = "<ul>";
      for (const key in q.options) {
        const isCorrect = key === q.answer;
        optionsHTML += `<li class="${isCorrect ? 'correct' : ''}">${key}. ${q.options[key]}</li>`;
      }
      optionsHTML += "</ul>";
      div.innerHTML = `<h3>${index + 1}. ${q.question}</h3>` + optionsHTML;
      questionListContainer.appendChild(div);
    });
  }

  // === Skor akhir (Tidak ada perubahan) ===
  function showFinalScore() {
    stopTimer();
    updateProgressBar();
    questionElement.textContent = "🎉 Latihan Selesai!";
    optionsContainer.innerHTML = `<p>Skor Akhir Anda:</p><p style="font-size: 1.5em; font-weight: bold;">✅ ${correctScore} Benar — ❌ ${incorrectScore} Salah</p>`;
    feedbackContainer.innerHTML = "";
    nextButton.textContent = "Lihat Semua Soal";
    nextButton.style.display = "block";
    nextButton.onclick = () => {
      quizScreen.classList.add('hidden');
      questionListScreen.classList.remove('hidden');
      displayAllQuestions();
    };
  }

  // === Tombol Lanjutkan ===
  nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    displayQuestion();
  });

  // === [DIMODIFIKASI] Tombol Lihat Semua Soal ===
  viewAllButton.addEventListener('click', async () => {
    const questionCount = parseInt(questionCountSelect.value);

    // Buat soal jika belum ada atau jika jumlahnya berbeda
    await loadQuestions(questionCount);

    startScreen.classList.add('hidden');
    questionListScreen.classList.remove('hidden');
    displayAllQuestions();
  });

  backToStartButton.addEventListener('click', () => {
    location.reload();
  });

  // TIDAK ADA LAGI loadQuestions() OTOMATIS DI SINI
});