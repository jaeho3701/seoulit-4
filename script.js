const questions = [
    // 1~3: E vs I
    {
        type: "EI",
        question: "오랜만에 찾아온 황금 같은 주말, 당신의 선택은?",
        A: "무조건 밖으로! 친구들을 불러 모아 에너지를 충전한다.",
        B: "밀린 침대 시트를 덮고 혼자만의 평화로운 조용함을 즐긴다."
    },
    {
        type: "EI",
        question: "핫플레이스 카페에 갔다. 기왕이면 어떤 자리가 좋은가?",
        A: "사람들 구경도 하고 탁 트인 통창 유리 쪽 메인 좌석",
        B: "구석진 곳이나 안쪽, 콘센트가 가깝고 아늑한 구석 좌석"
    },
    {
        type: "EI",
        question: "처음 본 사람들과 얼떨결에 합석을 하거나 대화를 나누게 되었다면?",
        A: "어색함을 깨기 위해 먼저 말을 걸고 분위기를 주도한다.",
        B: "질문이 들어오면 대답하고, 주로 리액션을 하며 타이밍을 본다."
    },
    // 4~6: S vs N
    {
        type: "SN",
        question: "아무 생각 없이 산책할 때, 머릿속에 드는 생각은?",
        A: "와 바람 시원하다, 저녁 뭐 먹지? 발바닥 좀 아프네.",
        B: "내가 만약 갑자기 초능력이 생겨서 날아가면 어떨까?"
    },
    {
        type: "SN",
        question: "친구가 레시피 없는 새로운 요리를 해준다고 한다. 이때 나는?",
        A: "대충이라도 좋으니 정석 레시피대로 만드는 게 안전하지 않나 생각한다.",
        B: "오 어떤 기발한 재료 조합이나 맛이 탄생할지 기대하며 지켜본다."
    },
    {
        type: "SN",
        question: "영화나 드라마를 볼 때 당신이 더 몰입하는 순간은?",
        A: "스토리의 탄탄한 개연성과 눈앞에 펼쳐지는 압도적인 영상미",
        B: "작품 속에 숨겨진 은유, 세계관, 결말에 대한 다양한 해석과 상상"
    },
    // 7~9: T vs F
    {
        type: "TF",
        question: "친구가 열심히 준비한 시험에서 떨어졌다고 울면서 전화가 왔다.",
        A: "위로를 건넨 후, '이번 시험 난이도가 어땠어? 몇 점 모자랐어?' 물어본다.",
        B: "이야기를 듣자마자 속상함에 공감하며 '얼마나 힘들었어 ㅠㅠ 맛있는 거 먹으러 가자'고 한다."
    },
    {
        type: "TF",
        question: "누군가 나에게 피드백이나 조언을 해줄 때 더 와닿는 태도는?",
        A: "감정 다 빼고 솔직하게 내가 고쳐야 할 핵심과 팩트를 짚어주는 것",
        B: "나의 노력과 마음을 먼저 알아주고 부드러운 어조로 격려해 주는 것"
    },
    {
        type: "TF",
        question: "친구가 '나 오늘 우울해서 쇼핑했어' 라고 말할 때, 내 머릿속에 먼저 스치는 것은?",
        A: "무엇을 샀는지, 쇼핑 아이템의 정체",
        B: "왜 우울했는지, 무슨 일이 있었던 건지 걱정되는 마음"
    },
    // 10~12: J vs P
    {
        type: "JP",
        question: "내일 친구들과 중요한 약속이 잡혔다. 나의 상태는?",
        A: "이동 경로, 갈 식당 브레이크 타임까지 이미 다 서치해 둠.",
        B: "내일 만나서 정하면 되지! 일단 시간และ 메인 장소만 알고 있음."
    },
    {
        type: "JP",
        question: "갑작스러운 번개 모임 제안이 들어왔을 때 나의 반응은?",
        A: "오늘 할 일 계획이 꼬여서 조금 부담스럽거나 피곤하게 느껴진다.",
        B: "오히려 좋아! 마침 심심했는데 재밌게 놀 준비를 한다."
    },
    {
        type: "JP",
        question: "평소 내 방이나 책상, 스마트폰 앱 정리 상태는 어떤 편인가?",
        A: "용도별 폴더 정리나 제자리에 물건이 가 있는 깔끔한 상태",
        B: "자유로운 카오스 상태지만, 신기하게 내가 필요한 건 다 찾는 상태"
    }
];

// 제국 컨셉의 웅장한 결과 텍스트
const results = {
    "ESTJ": "[철혈의 대원수] 철저한 규율과 압도적인 통솔력으로 제국의 질서를 구축하는 강인한 리더입니다.",
    "ESTP": "내 신념과 영감을 믿고 거침없이 돌진하여 영토를 넓히는 개척자입니다.",
    "ESFJ": "[황실의 수호백작] 다정함과 포용력으로 모든 귀족과 백성을 하나로 모으는 사교의 중심입니다.",
    "ESFP": "[성소의 축제 대가] 어두운 제국에 유쾌한 활기를 불어넣으며, 모두를 매료시키는 주인공입니다.",
    "ENTJ": "[제국의 절대황제] 치밀한 전략과 거대한 야망으로 대륙을 통일하는 타고난 지배자입니다.",
    "ENTP": "[궁정의 이단아] 고정관념을 깨부수는 기발한 계책으로 전장을 뒤흔드는 천재 참모입니다.",
    "ENFJ": "[성스러운 교황] 사람들의 잠재력을 이끌어내고 이상향으로 인도하는 광명의 인도자입니다.",
    "ENFP": "[자유로운 방랑시인] 얽매이지 않는 영혼과 무한한 상상력으로 새로운 차원의 문을 여는 자입니다.",
    "ISTJ": "[황실 서기장] 단 하나의 오차도 허용하지 않으며 제국의 역사와 신뢰를 지탱하는 기둥입니다.",
    "ISTP": "[그림자 암살단장] 어떤 위기 속에서도 냉정함을 잃지 않고 기계처럼 완벽하게 적을 베어내는 해결사입니다.",
    "ISFJ": "[성벽의 기사단장] 가장 최전방에서 소중한 이들을 지키기 위해 기꺼이 방패를 드는 헌신적인 가디언입니다.",
    "ISFP": "[궁중의 고독한 예술가] 말없이 다정하지만 내면에는 누구보다 찬란하고 섬세한 감각을 감춘 수호자입니다.",
    "INTJ": "[흑막의 대현자] 깊은 심연 속에서 모든 패를 읽고 미래의 승리를 완벽하게 설계하는 전략가입니다.",
    "INTP": "[비밀 연구소장] 세상의 숨겨진 금기를 논리적, 비평적으로 해부해 나가는 고독한 분석가입니다.",
    "INFJ": "[베일의 신비 예언자] 타인의 마음을 꿰뚫어 보며 제국이 나아갈 올바른 길을 묵묵히 통찰하는 선지자입니다.",
    "INFP": "[새벽빛의 이상주의자] 어두운 난세 속에서도 고결한 가치와 순수한 꿈을 절대 잃지 않는 은빛 기사입니다."
};

let currentIdx = 0;
let scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

function startTest() {
    currentIdx = 0;
    scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    showPage('question-page');
    updateQuestion();
}

function updateQuestion() {
    if(currentIdx < questions.length) {
        const progress = (currentIdx / questions.length) * 100;
        document.getElementById('progress').style.width = `${progress}%`;
        
        const qNum = currentIdx + 1;
        document.getElementById('question-number').innerText = `DECREE. ${qNum < 10 ? '0' + qNum : qNum}`;
        
        const q = questions[currentIdx];
        document.getElementById('question-text').innerText = q.question;
        document.getElementById('answer-a').innerText = q.A;
        document.getElementById('answer-b').innerText = q.B;
    } else {
        showResult();
    }
}

function selectAnswer(choice) {
    const q = questions[currentIdx];
    const type = q.type;
    
    if (choice === 'A') {
        scores[type[0]]++;
    } else {
        scores[type[1]]++;
    }
    
    currentIdx++;
    updateQuestion();
}

function showResult() {
    let mbti = "";
    mbti += (scores.E >= scores.I) ? "E" : "I";
    mbti += (scores.S >= scores.N) ? "S" : "N";
    mbti += (scores.T >= scores.F) ? "T" : "F";
    mbti += (scores.J >= scores.P) ? "J" : "P";

    document.getElementById('result-mbti').innerText = mbti;
    document.getElementById('result-desc').innerText = results[mbti] || "알 수 없는 고대의 군주 혈통이군요!";
    showPage('result-page');
}

function restartTest() {
    showPage('start-page');
}
