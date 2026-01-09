window.onload = function () {
  // -----------------------------
  // 0. 학생 이름 설정
  // -----------------------------
  const urlParams = new URLSearchParams(window.location.search);
  const studentNameValue = urlParams.get("studentName") || "이름 정보 없음";

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // =============================
  // 1. 데이터 세트 정의 (이미지 기반 320단어)
  // =============================

  // 세트 A (image_a9d72a.jpg 기반)
  const setA = [
  ["zipper", "지퍼"],
  ["miner", "광부"],
  ["emotion", "감정"],
  ["unhealthy", "건강하지 못한, 건강에 해로운"],
  ["toothbrush", "칫솔"],
  ["fiber", "섬유, 섬유질"],
  ["degree", "(각도, 온도 단위인) 도 / 정도"],
  ["vivid", "생생한, 선명한"],
  ["violent", "폭력적인"],
  ["oath", "맹세, 서약"],
  ["examination", "조사/검사"],
  ["important", "중요한"],
  ["shelter", "주거지/피신처[대피]"],
  ["countryside", "시골 지역"],
  ["via", "(어떤 장소를) 경유하여[거쳐] / 통하여"],
  ["plow", "갈다, 경작하다, 쟁기"],
  ["polish", "빛나게 하다"],
  ["amazing", "놀라운"],
  ["page", "페이지, 쪽"],
  ["health", "건강"],
  ["lastly", "마지막으로"],
  ["praise", "칭찬, 칭찬하다"],
  ["background", "배경"],
  ["program", "프로그램"],
  ["tear", "눈물, 찢다"],
  ["applicant", "지원자"],
  ["knock", "두드리다, 노크하다"],
  ["splash", "(물을) 튀기다"],
  ["sandy", "모래로 뒤덮인"],
  ["column", "기둥/세로줄"],
  ["brain", "뇌"],
  ["billiard", "당구, 당구의"],
  ["unfair", "불공평한"],
  ["syndrome", "증후군"],
  ["jet", "제트기"],
  ["observer", "보는 사람, 목격자, 관찰자"],
  ["soak", "담그다[담기다] / 흠뻑 적시다"],
  ["charming", "매력적인, 멋진"],
  ["neither", "어느 것도 ~아니다"],
  ["equation", "방정식, 등식"],
  ["enemy", "적"],
  ["link", "관련, 관계"],
  ["lucky", "운이 좋은, 행운의"],
  ["assure", "장담하다, 확언하다, 확인하다, 보장하다"],
  ["magnetic", "자성의"],
  ["elf", "요정"],
  ["champion", "챔피언, 우승자"],
  ["admiral", "해군 장성, 제독"],
  ["ability", "능력, 재능"],
  ["minimize", "최소화하다"],
  ["punch", "주먹으로 치다"],
  ["rumor", "소문, 유언비어, 소문내다"],
  ["rider", "타는 사람, 라이더"],
  ["theater", "공연장, 극장"],
  ["normal", "보통의, 평범한"],
  ["scout", "스카우트(단원, 조직), 정찰하다"],
  ["psychology", "심리학"],
  ["stomach", "위, 복부, 배, 속"],
  ["upload", "업로드하다, 업로드"],
  ["movement", "움직임, 이동, 운동"],
  ["volcanic", "화산의"],
  ["bonfire", "모닥불"],
  ["note", "메모, 쪽지"],
  ["slope", "경사지, 비탈면"],
  ["covering", "덮개"],
  ["kindness", "친절함"],
  ["frighten", "겁먹게 만들다"],
  ["tobacco", "담배"],
  ["rank", "매기다[평가하다], 지위, 게급"],
  ["oat", "귀리, 귀리로 만든"],
  ["maker", "~을 만드는 사람[회사/기계]"],
  ["existence", "존재, 실재, 현존"],
  ["advance", "진전, 발전"],
  ["obtain", "얻다"],
  ["garage", "차고"],
  ["seatbelt", "안전벨트"],
  ["carnation", "카네이션"],
  ["settle", "자리를 잡다 / 해결하다"],
  ["breathe", "호흡하다"],
  ["roast", "굽다"],
  ];

  // 세트 B (image_aaa5dc.jpg 기반)
  const setB = [
  ["skyscraper", "고층건물"],
  ["stool", "(등받이와 팔걸이가 없는) 의자"],
  ["first", "우선, 맨 먼저"],
  ["composer", "작곡가"],
  ["outlet", "콘센트/할인점, 아울렛"],
  ["chemistry", "화학"],
  ["comfortable", "편한"],
  ["x-ray", "X선, 엑스선"],
  ["stance", "입장, 자세"],
  ["circulation", "순환/유통"],
  ["reduce", "줄이다[축소하다]"],
  ["inquiry", "연구, 탐구, 조사 / 질문, 문의"],
  ["orchestra", "오케스트라"],
  ["enable", "~을 할 수 있게 하다"],
  ["gazelle", "가젤(작은 영양)"],
  ["resource", "자원"],
  ["belief", "신념, 확신"],
  ["magician", "마술사"],
  ["stable", "안정적인, 마구간"],
  ["mass", "덩어리, 군중, 대량의"],
  ["offer", "제공하다"],
  ["porcelain", "도자기"],
  ["recent", "최근의"],
  ["lately", "최근에"],
  ["frustrate", "좌절감을 주다 / 불만스럽게 만들다"],
  ["accord", "부합하다, 합의"],
  ["underneath", "~의 밑에"],
  ["lamb", "새끼 양 / 양고기"],
  ["guitarist", "기타 연주자"],
  ["bother", "신경 쓰다, 애를 쓰다"],
  ["umbrella", "우산"],
  ["battery", "건전지, 배터리"],
  ["formal", "격식을 차린, 공식적인"],
  ["advise", "조언하다"],
  ["stomachache", "위통, 복통"],
  ["certain", "확실한, 확신하는"],
  ["gown", "가운(학위복), (특별한 날에 입는) 의복"],
  ["carton", "통, 상자"],
  ["suitcase", "여행가방"],
  ["fare", "요금"],
  ["promise", "약속하다, 약속"],
  ["fridge", "냉장고"],
  ["scratch", "긁힌 자국, 긁다"],
  ["protection", "보호"],
  ["cattle", "소(집합적으로)"],
  ["infection", "감염, 전염병"],
  ["dealer", "딜러[중개인]"],
  ["ballpoint", "볼펜"],
  ["teenage", "십대의"],
  ["latest", "최신의"],
  ["death", "죽음"],
  ["scholar", "학자"],
  ["glow", "빛나다, 불빛"],
  ["lick", "핥다"],
  ["volunteer", "자원 봉사자, 자원[자진]하다"],
  ["artificial", "인공의"],
  ["tailor", "맞추다(조정하다), 재단사"],
  ["rarely", "드물게, 좀처럼 ~하지 않는"],
  ["development", "성장/(신제품의) 개발"],
  ["wind", "바람"],
  ["relationship", "관계"],
  ["elegant", "우아한"],
  ["system", "제도, 체제"],
  ["needy", "어려운, 궁핍한"],
  ["something", "어떤 것, 무엇"],
  ["robotic", "로봇 같은"],
  ["exciting", "신나는, 흥미진진한"],
  ["simply", "간단히, 단순히(그저)"],
  ["kitten", "새끼 고양이"],
  ["standard", "수준, 기준"],
  ["mint", "박하"],
  ["boundary", "경계"],
  ["skull", "두개골"],
  ["reporter", "(보도) 기자"],
  ["steel", "강철, 철강업"],
  ["hollow", "(속이) 빈"],
  ["silverware", "은제품"],
  ["escape", "탈출하다, 탈출, 도피"],
  ["property", "재산, 소유물 / 부동산"],
  ["silicon", "규소, 실리콘"],
  ];

  // 전체 데이터 통합
  const fullData = [...setA, ...setB];

  // -----------------------------
  // 2. 문제 생성 (사지선다)
  // 1~80: 영어 → 한글 / 81~160: 한글 → 영어
  // -----------------------------
  const allKor = fullData.map((d) => d[1]);
  const allEng = fullData.map((d) => d[0]);

  const questions = fullData.slice(0, 160).map((item, index) => {
    let title, correct, optionsPool;

    if (index < 80) {
      // 영어 -> 한국어
      title = item[0];
      correct = item[1];
      optionsPool = allKor;
    } else {
      // 한국어 -> 영어
      title = item[1];
      correct = item[0];
      optionsPool = allEng;
    }

    // 오답 3개 무작위 추출 (중복 제거)
    const wrongOnes = shuffle(optionsPool.filter((o) => o !== correct)).slice(
      0,
      3
    );
    const finalOptions = shuffle([correct, ...wrongOnes]);

    return {
      title: title,
      options: finalOptions,
      correctIndex: finalOptions.indexOf(correct),
    };
  });

  // -----------------------------
  // 3. 정답 테이블 생성 (4문제씩 가로)
  // -----------------------------
  const tbody = document.querySelector(".answer-table tbody");
  if (tbody) {
    tbody.innerHTML = "";
    const groupSize = 4;
    for (let i = 0; i < questions.length; i += groupSize) {
      const titleRow = document.createElement("tr");
      const answerRow = document.createElement("tr");

      titleRow.innerHTML = `<td style="background:#f3f4f6; font-weight:bold;">문제</td>`;
      answerRow.innerHTML = `<td style="background:#f3f4f6; font-weight:bold;">선택</td>`;

      for (let j = i; j < i + groupSize && j < questions.length; j++) {
        const titleTd = document.createElement("td");
        titleTd.id = "title-q" + (j + 1);
        titleTd.className = "question-title-cell";
        titleTd.textContent = questions[j].title;
        titleRow.appendChild(titleTd);

        const answerTd = document.createElement("td");
        answerTd.id = "answer-q" + (j + 1);
        answerTd.className = "answer";
        answerRow.appendChild(answerTd);
      }
      tbody.appendChild(titleRow);
      tbody.appendChild(answerRow);
    }
  }

  // -----------------------------
  // 4. 시험 상태 및 타이머 제어
  // -----------------------------
  let currentQuestion = 0;
  let selectedIndex = null;
  let correctCount = 0;
  let timeLeft = 20;
  let countdownInterval = null;

  const timerSpan = document.getElementById("timer-sec");
  const questionLabel = document.getElementById("questionLabel");
  const buttons = [
    document.querySelector(".one"),
    document.querySelector(".two"),
    document.querySelector(".three"),
    document.querySelector(".four"),
  ];

  function startTimer() {
    if (countdownInterval) clearInterval(countdownInterval);
    timeLeft = 20;
    if (timerSpan) timerSpan.textContent = timeLeft;

    countdownInterval = setInterval(() => {
      timeLeft--;
      if (timerSpan) timerSpan.textContent = timeLeft;
      if (timeLeft <= 0) handleAnswer(-1); // 시간 초과
    }, 1000);
  }

  function renderQuestion() {
    if (currentQuestion >= questions.length) {
      finishExam();
      return;
    }
    const q = questions[currentQuestion];
    selectedIndex = null;
    buttons.forEach((btn) => btn.classList.remove("selected"));

    if (questionLabel) questionLabel.textContent = q.title;
    q.options.forEach((opt, idx) => {
      if (buttons[idx]) buttons[idx].textContent = idx + 1 + ". " + opt;
    });
    startTimer();
  }

  function handleAnswer(choiceIdx) {
    if (countdownInterval) clearInterval(countdownInterval);
    const q = questions[currentQuestion];
    const qNum = currentQuestion + 1;
    const cell = document.getElementById("answer-q" + qNum);

    const selectedText = choiceIdx === -1 ? "-" : q.options[choiceIdx];
    const isCorrect = choiceIdx === q.correctIndex;

    if (cell) {
      cell.textContent = selectedText;
      if (!isCorrect) cell.classList.add("wrong-cell");
    }

    if (isCorrect) correctCount++;
    currentQuestion++;
    renderQuestion();
  }

  function finishExam() {
    if (countdownInterval) clearInterval(countdownInterval);
    document.querySelector(".quiz-container").style.display = "none";
    document.querySelector(".examOver").style.display = "block";
  }

  // -----------------------------
  // 5. 이벤트 리스너 (키보드 및 결과)
  // -----------------------------
  const keyToIndex = { 1: 0, 2: 1, 3: 2, 4: 3 }; // 5번 제외

  document.addEventListener("keydown", (e) => {
    if (currentQuestion >= questions.length) return;

    if (e.code === "Space") {
      e.preventDefault();
      if (selectedIndex === null) {
        alert("먼저 1~4 중 하나를 선택하세요.");
        return;
      }
      handleAnswer(selectedIndex);
      return;
    }

    const idx = keyToIndex[e.key];
    if (idx !== undefined) {
      selectedIndex = idx;
      buttons.forEach((btn, i) => {
        if (!btn) return;
        i === idx ? btn.classList.add("selected") : btn.classList.remove("selected");
      });
    }
  });

  // 클릭 차단 경고 (시험 중)
  document.addEventListener("click", (e) => {
    if (currentQuestion >= questions.length || e.target.closest(".resultOk")) return;
    alert("⚠️ 경고: 키보드(1~4 및 Space)만 사용 가능합니다!");
  });


  // -----------------------------
  // 6. 결과 처리 및 PDF 생성
  // -----------------------------
  window.resultOk = function () {
    const pw = prompt("결과 비밀번호를 입력하세요:");
    if (pw !== "1234") return;

    document.querySelector(".examOver").style.display = "none";
    document.querySelector(".answer-panel").style.display = "block";
    document.getElementById("result-name").textContent = studentNameValue;
    document.getElementById("result-correct").textContent = correctCount;
    document.getElementById("result-total").textContent = questions.length;

    setTimeout(() => {
      const element = document.querySelector(".answer-panel");
      html2canvas(element).then((canvas) => {
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF("p", "mm", "a4");
        const imgData = canvas.toDataURL("image/png");
        const imgWidth = 210;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
        pdf.save(`${studentNameValue}_Junior_High_결과.pdf`);
      });
    }, 500);
  };

  renderQuestion();
};
