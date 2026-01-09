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
  ["downsize", "줄이다"],
  ["appropriate", "적절한"],
  ["endangerment", "위험에 빠진 상태"],
  ["alphabet", "알파벳, 자모"],
  ["stretchable", "펼[뻗을] 수 있는"],
  ["crossroad", "교차로"],
  ["insufficient", "불충분한"],
  ["obvious", "분명한, 뻔한"],
  ["dub", "별명을 붙이다"],
  ["substance", "물질, 실체"],
  ["friction", "마찰"],
  ["calculate", "계산하다, 추정하다"],
  ["raw", "익히지 않은, 날것의"],
  ["guilty", "죄책감이 드는 / 유죄의"],
  ["historian", "사학자"],
  ["entitle", "자격을 주다"],
  ["precaution", "예방책, 예방 조치"],
  ["basically", "근본적으로, 기본적으로"],
  ["coast", "해안"],
  ["operator", "전화 교환원"],
  ["dynamic", "역동적인"],
  ["sophomore", "2학년생"],
  ["collective", "집단의, 단체의"],
  ["flora", "식물군"],
  ["performance", "공연"],
  ["gem", "보석"],
  ["commemorate", "기념하다"],
  ["notably", "특히, 뚜렷이"],
  ["buzz", "윙윙거리다, 윙윙거림"],
  ["estate", "사유지[토지]"],
  ["owe", "빚지고 있다 / 신세를 지고 있다"],
  ["unlock", "열다"],
  ["script", "대본[원고]"],
  ["caterpillar", "애벌레"],
  ["quote", "인용하다"],
  ["symptom", "증상"],
  ["summary", "요약, 개요"],
  ["marble", "대리석, 구슬"],
  ["inner", "내부의, 내면의"],
  ["civilization", "문명"],
  ["bud", "싹, 꽃봉오리, 싹을 틔우다"],
  ["gross", "총- / 역겨운"],
  ["allegation", "혐의[주장]"],
  ["rally", "집회[대회], 결집[단결]하다"],
  ["agriculture", "농업"],
  ["fundamental", "근본적인, 핵심적인"],
  ["commodity", "상품, 물품"],
  ["variable", "변동이 심한, 변수"],
  ["allocate", "할당하다"],
  ["follower", "추종자"],
  ["summit", "정상 회담 / 정상, 꼭대기"],
  ["productive", "생산하는, 생산적인"],
  ["drag", "끌다 / 힘들게 움직이다"],
  ["supervise", "감독하다"],
  ["remarkable", "놀랄 만한"],
  ["above", "~보다 위에[위로] (prep), ~보다 위에[위로] (adj)"],
  ["barber", "이발사"],
  ["disapprove", "못마땅해 하다"],
  ["booking", "예약"],
  ["accurate", "정확한, 정밀한"],
  ["luxurious", "호화로운"],
  ["turbulence", "격동, 격변 / 난기류"],
  ["monologue", "이야기, 독백"],
  ["bonus", "보너스"],
  ["identification", "신원확인"],          
  ["reflexive", "반사적인"],
  ["barrier", "장벽, 장애물"],
  ["authorize", "인가하다, 권한을 부여하다"],
  ["grove", "과수원, 밭"],
  ["absorb", "흡수하다[빨아들이다]"],
  ["participation", "참가, 참여"],
  ["inherit", "물려받다, 계승하다"],
  ["rainforest", "(열대) 우림"],
  ["shipment", "수송, 수송품"],
  ["internal", "내부의"],
  ["though", "~이긴 하지만"],               
  ["cater", "음식을 공급하다"],
  ["pilates", "필라테스"],
  ["pose", "제기하다, 포즈[자세]"],
  ["productivity", "생산성"],
  ];

  // 세트 B (image_aaa5dc.jpg 기반)
  const setB = [
  ["intend", "의도하다"],
  ["facilitate", "가능하게[용이하게] 하다"],
  ["irresponsible", "무책임한"],
  ["broad", "넓은"],
  ["retreat", "수련회, 조용한 곳 / 후퇴"],
  ["retrieve", "되찾아오다"],
  ["union", "조합, 협회"],
  ["track", "길, 추적하다[뒤쫓다]"],
  ["persuade", "설득하다"],
  ["connection", "연결, 접속, 관련성"],
  ["continuation", "계속, 지속"],
  ["dermatologist", "피부과 전문의"],
  ["astral", "천체의, 별의"],
  ["evocative", "좋은 생각을 떠올리게 하는, ~을 환기시키는"],
  ["coworker", "동료"],
  ["ecological", "생태계의"],
  ["inconvenient", "불편한"],
  ["formation", "형성"],
  ["applicable", "해당[적용]되는"],
  ["increment", "임금 인상, 증가"],
  ["politic", "현명한, 신중한"],
  ["contradictory", "모순되는"],
  ["fingerprint", "지문"],
  ["exercise", "운동, 운동하다, 발휘하다"],
  ["upright", "똑바른 / 수직으로 세워 둔"], // 수정
  ["unborn", "아직 태어나지 않은"],
  ["concoction", "혼합물"],
  ["indirect", "간접적인"],
  ["attributable", "~가 원인인"],
  ["compass", "나침반"],
  ["reduction", "축소, 감소"],
  ["nutritious", "영양분이 많은"],
  ["escape", "탈출하다, 달아나다"],
  ["thinkable", "생각할 수 있는"],
  ["gorgeous", "아주 멋진, 화려한"],
  ["fertile", "비옥한, 기름진"],
  ["naturally", "자연스럽게, 저절로"],
  ["kidnap", "납치하다"],
  ["reproduction", "재생산, 번식, 복사, 생식"],
  ["woody", "나무 같은, 목질의"],
  ["vaccinate", "예방주사를 맞히다"],
  ["censorship", "검열"],
  ["percentage", "백분율, 비율"],
  ["merger", "합병"],
  ["optional", "선택적인"],
  ["validity", "유효함"],
  ["basis", "근거, 이유"],
  ["cell", "세포, 감방"],
  ["preoccupation", "사로잡힘, 심취, 몰두"],
  ["vestigial", "남아 있는"],
  ["extract", "뽑다, 추출하다"],
  ["bilingual", "이중언어를 사용하는"],     // 수정
  ["learner", "학습자"],
  ["uncontacted", "미접촉의"],
  ["appreciation", "감사, 감상"],
  ["restoration", "복원"],
  ["false", "틀린, 사실이 아닌"],            // 수정
  ["attractive", "매력적인"],
  ["reimbursement", "상환, 배상"],
  ["hygienic", "위생적인"],
  ["create", "창조하다"],
  ["supply", "공급"],
  ["grant", "승인하다, 보조금"],
  ["tribal", "부족의"],
  ["hereby", "이에 의하여, 이로써"],
  ["marker", "표시, 매직펜"],
  ["autonomy", "자치권, 자율성"],
  ["ethical", "윤리적인"],
  ["bundle", "꾸러미, 묶음, ~을 싸 보내다"],
  ["warmth", "온기, 따뜻함"],
  ["hairless", "털이 없는"],
  ["halftime", "하프타임 / 중간 휴식"],
  ["divisive", "분열을 초래하는"],
  ["stuff", "물건, 물질"],
  ["mumble", "중얼거리다, 중얼거림"],
  ["rod", "막대"],
  ["memorize", "암기하다"],
  ["behavior", "행동"],
  ["console", "콘솔, 위로하다"],
  ["innovative", "혁신적인"]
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
