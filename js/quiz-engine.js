/* ============================================================
   NBC 204 – Practice Quiz (50 MCQs)
   ============================================================ */

const QUESTIONS = [
// Unit 1
{u:1,q:"Which element of communication converts an idea into words?",o:["Sender","Encoding","Decoding","Channel"],a:1,e:"Encoding converts ideas into symbols."},
{u:1,q:"Which is NOT a barrier to communication?",o:["Noise","Jargon","Feedback","Stress"],a:2,e:"Feedback is a positive element, not a barrier."},
{u:1,q:"Downward communication flows from:",o:["Subordinate to superior","Superior to subordinate","Peer to peer","Cross-functional"],a:1,e:"Orders flow from top to bottom."},
{u:1,q:"Which is an example of intrapersonal communication?",o:["Talking to a friend","Thinking about a problem","Group discussion","Emailing a client"],a:1,e:"Self-talk is intrapersonal."},
{u:1,q:"Which language should technical communication use?",o:["Poetic","Ambiguous","Concise","Emotional"],a:2,e:"Technical communication prioritizes clarity and conciseness."},
{u:1,q:"What is a semantic barrier?",o:["Physical noise","Language ambiguity","Stress","Organizational hierarchy"],a:1,e:"Semantic barriers are language-based."},
{u:1,q:"Which is NOT a level of communication?",o:["Intrapersonal","Interpersonal","Extrapersonal","Suprapersonal"],a:3,e:"Suprapersonal is not standard."},
{u:1,q:"What is the first element in the communication cycle?",o:["Encoding","Feedback","Sender","Decoding"],a:2,e:"The sender initiates."},
{u:1,q:"Which is a remedy for organizational barriers?",o:["More jargon","Open-door policy","Increase hierarchy","Avoid feedback"],a:1,e:"Open-door policy improves communication flow."},
{u:1,q:"What does mass communication mean?",o:["Two-person talk","Self-talk","Communication to large audience","Internal memo"],a:2,e:"Mass = large audience."},

// Unit 2
{u:2,q:"Which word-formation process combines parts of two words?",o:["Clipping","Blending","Compounding","Acronym"],a:1,e:"Brunch = Breakfast + Lunch is blending."},
{u:2,q:"'A number of students are here' is:",o:["Grammatically wrong","Correct (plural verb)","Should use 'is'","Informal only"],a:1,e:"'A number of' takes plural verb."},
{u:2,q:"Which is a homophone pair?",o:["Run/Running","Affect/Effect","Big/Bigger","Happy/Happily"],a:1,e:"Same sound, different meaning."},
{u:2,q:"Subject-verb agreement: 'Neither he nor I ___ going.'",o:["is","are","am","was"],a:2,e:"Verb agrees with nearest subject (I)."},
{u:2,q:"Passive of 'She writes a letter.' is:",o:["A letter was written by her.","A letter is written by her.","She is written a letter.","Letter writes she."],a:1,e:"Present simple passive."},
{u:2,q:"Indirect: He said, 'I am busy.'",o:["He said he is busy.","He said that he was busy.","He said that I was busy.","He said he will be busy."],a:1,e:"Tense shifts back."},
{u:2,q:"Which is a requisite of good sentence?",o:["Ambiguity","Unity","Redundancy","Wordiness"],a:1,e:"One central idea per sentence."},
{u:2,q:"Deductive paragraph order is:",o:["Specific → General","General → Specific","By time","By location"],a:1,e:"General statement first."},
{u:2,q:"'News' takes which verb?",o:["Plural","Singular","Either","None"],a:1,e:"News is singular."},
{u:2,q:"A prefix is added:",o:["After the root","Before the root","In the middle","At the end only"],a:1,e:"Prefix comes before root."},

// Unit 3
{u:3,q:"Which C means 'audience-focused'?",o:["Clarity","Courtesy","Consideration","Completeness"],a:2,e:"Consideration focuses on audience."},
{u:3,q:"In Full-Block letter format:",o:["Paragraphs are indented","All elements left-aligned","Date is centered","Closing is centered"],a:1,e:"Full-block = all left-aligned."},
{u:3,q:"AIDA model stands for:",o:["Attention, Interest, Desire, Action","Analysis, Insight, Data, Action","Aim, Idea, Draft, Approve","None"],a:0,e:"AIDA = Attention, Interest, Desire, Action."},
{u:3,q:"Which report type presents facts + analysis?",o:["Informational","Analytical","Routine","Informal"],a:1,e:"Analytical includes analysis."},
{u:3,q:"A solicited proposal is:",o:["Submitted without request","Requested by client","Internal only","Informal"],a:1,e:"Solicited = requested."},
{u:3,q:"Negotiation stage after Opening is:",o:["Closure","Preparation","Bargaining","Follow-up"],a:2,e:"Preparation → Opening → Bargaining → Closure."},
{u:3,q:"Win-Win negotiation means:",o:["One party dominates","Both satisfied","Both lose"," Neither participates"],a:1,e:"Both parties satisfied."},
{u:3,q:"Front matter of a report includes:",o:["Findings","Methodology","Abstract","Recommendations"],a:2,e:"Abstract is front matter."},
{u:3,q:"Cover letter opening should state:",o:["Salary demand"," Position + why applying"," Personal hobbies"," References"],a:1,e:"Position and motivation."},
{u:3,q:"Which is a trait of effective negotiator?",o:["Impatience"," Active listening"," Rigidity"," Aggression"],a:1,e:"Active listening matters."},

// Unit 4
{u:4,q:"Best mode of presentation delivery is:",o:["Manuscript","Impromptu","Extemporaneous","Memorized"],a:2,e:"Most natural and effective."},
{u:4,q:"Proxemics studies:",o:["Body movements","Space zones","Voice pitch","Time perception"],a:1,e:"Personal space zones."},
{u:4,q:"Intimate zone distance is:",o:["4-12 ft","18 in-4 ft","0-18 in","12 ft+"],a:2,e:"0–18 inches."},
{u:4,q:"Rising intonation indicates:",o:["Completion","Yes/No question","Uncertainty","Command"],a:1,e:"Rising = question."},
{u:4,q:"Ideal speech rate (wpm) is:",o:["60-80","120-150","200-250","300+"],a:1,e:"120–150 words per minute."},
{u:4,q:"Glossophobia means:",o:["Fear of heights","Fear of public speaking","Fear of water","Fear of crowds"],a:1,e:"Fear of speaking."},
{u:4,q:"Kinesics deals with:",o:["Space","Body movements","Touch","Time"],a:1,e:"Body movements."},
{u:4,q:"Active listening requires:",o:["Interrupting"," Paraphrasing"," Ignoring"," Judging"],a:1,e:"Paraphrase back."},
{u:4,q:"Which is NOT a barrier to listening?",o:["Distractions","Prejudgment","Eye contact","Fatigue"],a:2,e:"Eye contact helps listening."},
{u:4,q:"Chronemics is about:",o:["Body posture","Time perception","Touch","Space"],a:1,e:"Perception of time."},

// Unit 5
{u:5,q:"Moody E. Prior's essay argues:",o:["Science alone is enough"," Humanities alone suffice"," Science and humanities complement"," Neither matters"],a:2,e:"They complement each other."},
{u:5,q:"Aldous Huxley's essay compares:",o:["Poetry and prose"," Scientific and literary language"," Man and nature"," East and west"],a:1,e:"Two languages."},
{u:5,q:"Scientific language is:",o:["Multi-layered"," Purified and precise"," Emotional"," Subjective"],a:1,e:"Precise, unambiguous."},
{u:5,q:"En-dash is used for:",o:["Compound words"," Ranges"," Emphasis"," Possession"],a:1,e:"Ranges (2015–2020)."},
{u:5,q:"Numbers 1–9 should be:",o:["Numerals"," Spelled out"," Abbreviated"," Ignored"],a:1,e:"Spell out 1–9."},
{u:5,q:"Apostrophe is used for:",o:["Ranges"," Possession/contractions"," Compound words"," Lists"],a:1,e:"Possession and contractions."},
{u:5,q:"Proofreading symbol 'SP' means:",o:["Space"," Spelling error"," Split"," Stop"],a:1,e:"Spelling error."},
{u:5,q:"Capitalization: first word of every:",o:["Paragraph only"," Sentence"," Line"," Page"],a:1,e:"Every sentence."},
{u:5,q:"Em-dash is used for:",o:["Ranges"," Emphasis"," Compound words"," Abbreviations"],a:1,e:"Emphasis."},
{u:5,q:"'Man and Nature' essay's central message:",o:["Humans dominate nature"," Sustainable coexistence"," Technology over ecology"," Nature is infinite"],a:1,e:"Sustainable coexistence."},
];

function renderQuiz() {
    const container = document.getElementById('quiz-container');
    if (!container) return;
    container.innerHTML = '';
    QUESTIONS.forEach((q, i) => {
        const card = document.createElement('div');
        card.className = 'quiz-card';
        card.innerHTML = `
            <div class="quiz-q">Q${i+1}. ${q.q} <span style="color:var(--text-muted);font-size:.8rem;">(Unit ${q.u})</span></div>
            <div class="quiz-options">
                ${q.o.map((opt, idx) => `<label><input type="radio" name="q${i}" value="${idx}" /> ${opt}</label>`).join('')}
            </div>
            <button class="btn btn-outline" onclick="checkAnswer(${i})">Check</button>
            <div class="quiz-result" id="res-${i}"></div>`;
        container.appendChild(card);
    });
    const scoreDiv = document.createElement('div');
    scoreDiv.className = 'quiz-score';
    scoreDiv.id = 'quiz-score';
    scoreDiv.textContent = 'Answer questions and click "Submit All" to see your score.';
    container.appendChild(scoreDiv);
    const btn = document.createElement('button');
    btn.className = 'btn btn-primary';
    btn.style.marginTop = '16px';
    btn.textContent = 'Submit All';
    btn.onclick = submitAll;
    container.appendChild(btn);
}

function checkAnswer(i) {
    const q = QUESTIONS[i];
    const sel = document.querySelector(`input[name="q${i}"]:checked`);
    const res = document.getElementById(`res-${i}`);
    if (!sel) { res.textContent = 'Please select an option.'; res.className = 'quiz-result'; return; }
    const val = parseInt(sel.value);
    if (val === q.a) {
        res.textContent = '✅ Correct! ' + q.e;
        res.className = 'quiz-result correct';
    } else {
        res.textContent = '❌ Wrong. Correct: ' + q.o[q.a] + '. ' + q.e;
        res.className = 'quiz-result wrong';
    }
}

function submitAll() {
    let score = 0;
    QUESTIONS.forEach((q, i) => {
        const sel = document.querySelector(`input[name="q${i}"]:checked`);
        if (sel && parseInt(sel.value) === q.a) score++;
        checkAnswer(i);
    });
    document.getElementById('quiz-score').textContent = `Score: ${score} / ${QUESTIONS.length} (${Math.round(score/QUESTIONS.length*100)}%)`;
}

document.addEventListener('DOMContentLoaded', renderQuiz);
