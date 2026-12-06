window.HAT = window.HAT || { sections: [], vocab: [] };

window.HAT.sections.push({
  id: "papers",
  title: "5 · Past papers",
  blurb: "HEC’s official sample papers with full solutions, a HAT-style practice paper, and where to find more.",
  lessons: [
    {
      id: "p-about", title: "About HAT past papers",
      intro: "What “past papers” really exist for HAT, which ones you can trust, and how to use them.",
      html: `
<div class="box idea"><b class="t">The honest picture</b>HEC does <b>not</b> publish the real papers from past HAT sittings. What HEC does publish are <b>official sample papers</b>. Everything sold or shared online as “HAT past papers” is either a question bank written by a coaching site, or questions that candidates remembered after the test. Those can be useful practice, but they are unofficial and sometimes have wrong answers.</div>
<h2>Official HEC sample papers (trust these most)</h2>
<table><tr><th>Paper</th><th>Why it matters</th></tr>
<tr><td><a href="https://www.hec.gov.pk/english/services/students/etc/Documents/SAMPLE%20PAPER-HAT-ENGINEERING-%28MS%29.pdf" target="_blank" rel="noopener">HAT Engineering (MS) sample paper</a></td><td>Closest to HAT-I (Computer Science is in the engineering group). Solved step by step in the next lesson.</td></tr>
<tr><td><a href="https://www.hec.gov.pk/english/services/students/etc/Documents/SAMPLE%20PAPER-HAT-MS-OVERSEAS%20SCHOLARSHIP%20PROGRAM.pdf" target="_blank" rel="noopener">HAT MS (Overseas Scholarship) sample paper</a></td><td>Same three sections; extra practice in HEC’s own style.</td></tr>
<tr><td><a href="https://www.hec.gov.pk/english/services/students/etc/Documents/SAMPLE%20PAPER-HAT-PhD-OVERSEAS%20SCHOLARSHIP%20PROGRAM.pdf" target="_blank" rel="noopener">HAT PhD (Overseas Scholarship) sample paper</a></td><td>Slightly harder; good for a final challenge.</td></tr></table>
<h2>Unofficial question banks (use with care)</h2>
<ul>
<li><a href="https://www.ilmkidunya.com/download-all-questions/hec-hat-1-engineering-it-group" target="_blank" rel="noopener">ilmkidunya: HAT-1 Engineering &amp; IT question bank</a> (free).</li>
<li><a href="https://www.pakadmissions.com/quiz-listing/hat-i" target="_blank" rel="noopener">PakAdmissions: HAT-I mock papers</a> (some may be locked or paid).</li>
<li>Coaching-centre apps (for example ECC) also share material. Their questions can be good practice.</li></ul>
<div class="box steps"><b class="t">How to use any past or sample paper</b><ol>
<li>Do it <b>timed</b>: 72 seconds per question, no calculator.</li>
<li>Mark your answers, then check. For every wrong answer, write the <b>topic</b> in an error log (for example “clock angles” or “neither/nor”).</li>
<li>Go back to that topic’s lesson on this site and redo its practice.</li>
<li>If an unofficial answer looks wrong to you, trust the method in the lessons, not the key.</li></ol></div>
<div class="box trap"><b class="t">About “questions are taken from past papers” and “85+ easily”</b>Nobody outside HEC can verify that real questions repeat, and score promises are usually marketing. What <b>is</b> true: the same <b>types</b> of question come back every year. Learning the method for each type (which this site teaches) is what makes you ready for any paper, repeated or new. You don’t need to pay for coaching to do well.</div>`
    },
    {
      id: "p-official", title: "Official HAT-I sample paper, solved",
      intro: "Open HEC’s sample paper, do it timed (30 questions in 36 minutes), then check each answer here with the full method.",
      html: `
<div class="btn-row"><a class="btn" href="https://www.hec.gov.pk/english/services/students/etc/Documents/SAMPLE%20PAPER-HAT-ENGINEERING-%28MS%29.pdf" target="_blank" rel="noopener">Open the official sample paper (PDF)</a></div>
<p class="small">All answers below match HEC’s official answer key. Try each question yourself before opening its solution.</p>

<h2>Part 1 · Verbal (Q1–10)</h2>
<details><summary>Q1 · for / since → B (for)</summary>“An hour” is a length of time → <b>for</b>. Use “since” with a starting point (since 5 pm).</details>
<details><summary>Q2 · “when ___ your room” → B (leaving)</summary>After when/while/before/after, a shortened clause uses -ing: “when (you are) leaving”.</details>
<details><summary>Q3 · BEE : HONEY → A (cow : milk)</summary>Animal → the food it produces for us. Spider : web is a structure, not a food.</details>
<details><summary>Q4 · CROW : CAW → D (monkey : chatter)</summary>Animal → the sound it makes.</details>
<details><summary>Q5 · the proverb → A (no change)</summary>The original is already correct. About one in four correction questions have “no change” as the answer.</details>
<details><summary>Q6 · STRINGENT → A (flexible)</summary>Stringent = very strict; the opposite is flexible. “Strict” is the synonym trap.</details>
<details><summary>Q7 · EXOTIC → B</summary>Exotic = unusual or foreign; the answer describes something he had never seen or read about. Read the sentence, not just the heading.</details>
<details><summary>Q8 · BROOD → D (think about)</summary>Brood = think deeply and worriedly about something.</details>
<details><summary>Q9 · VERACIOUS → C (honest)</summary>Veracious = truthful (same root as verify).</details>
<details><summary>Q10 · buzzards → A (birds of prey)</summary>Buzzards are vulture-like birds that feed on the dead; read the sentence around the word.</details>

<h2>Part 2 · Analytical (Q11–20)</h2>
<div class="box steps"><b class="t">First, the drawing for Q11–16</b>One-way circuit: F → G → J → M → N → F. Two-way radio: G ↔ H, H ↔ N, J ↔ K.
<table><tr><th>From</th><th>Can send to</th></tr><tr><td>F</td><td>G</td></tr><tr><td>G</td><td>J, H</td></tr><tr><td>H</td><td>G, N</td></tr><tr><td>J</td><td>M, K</td></tr><tr><td>K</td><td>J</td></tr><tr><td>M</td><td>N</td></tr><tr><td>N</td><td>F, H</td></tr></table>
Key facts: F can only be reached from N. K can only be reached from J. H can only be reached by radio.</div>
<details><summary>Q11 · exactly one intermediary → B (H to F)</summary>H → N → F. The others need 2 or 3 people in the middle.</details>
<details><summary>Q12 · needs both circuit and radio → B (J to H)</summary>H is reachable only by radio, and J must first use the circuit (J → M → N) to reach a radio link to H.</details>
<details><summary>Q13 · at least two intermediaries → A (F to K)</summary>F → G → J → K. F only sends to G, and K is only reachable from J, so nothing shorter exists.</details>
<details><summary>Q14 · G to F must pass through → D (N)</summary>The only arrow into F comes from N.</details>
<details><summary>Q15 · needs both systems to reach more than one person → B (K)</summary>K reaches only J by radio; anyone further needs J to forward by circuit.</details>
<details><summary>Q16 · fewest intermediaries exactly three → D (N to K)</summary>N → H → G → J → K, or N → F → G → J → K: three in the middle either way.</details>
<details><summary>Q17 · four people, four cities → D (can’t say)</summary>Feroz goes to Karachi; Imran is not Lahore or Karachi; nothing fixes Saad to one city. More than one arrangement fits, so it can’t be determined.</details>
<details><summary>Q18 · bleach and cleaners → C</summary>Both oven cleaner and bathtub cleanser make chlorine with bleach. The unknown agent did not, so it was neither. You can’t claim what it was.</details>
<details><summary>Q19 · office 2 green → C (office 1)</summary>Greens must be neighbours, so the other green is office 1 or 3. Office 3 is white → office 1.</details>
<details><summary>Q20 · office 5 white → D (office 6 could be blue)</summary>Yellow can’t touch white, so yellow is office 1 or 7. Valid: 1G 2G 3W 4B 5W 6B 7Y, which has office 6 blue. For “could be true”, one valid arrangement is enough.</details>

<h2>Part 3 · Quantitative (Q21–30)</h2>
<details><summary>Q21 · AP first term → C (−13)</summary>T4 + T8 = 2a + 10d = 24 → a + 5d = 12. T6 + T10 = 2a + 14d = 44 → a + 7d = 22. Subtract: 2d = 10, d = 5, a = 12 − 25 = −13.</details>
<details><summary>Q22 · adding fractions → B (28/3)</summary>Common denominator 6: 10/6 + 7/6 + 18/6 + 21/6 = 56/6 = 28/3.</details>
<details><summary>Q23 · simultaneous equations → B (x = 3, y = 11)</summary>Plug in option B: 3(3) + 11 = 20 ✓ and 3/3 + 10 = 11 ✓.</details>
<details><summary>Q24 · two numbers adding to 184 → B (72)</summary>x/3 − y/7 = 8 → 7x − 3y = 168 with x + y = 184 → y = 112, x = 72. Check: 24 − 16 = 8 ✓.</details>
<details><summary>Q25 · similar triangles, areas 9 : 16 → B (3 : 4)</summary>Equal vertical angles make the triangles similar. Length ratio = √(area ratio) = 3 : 4. 9 : 16 is the trap.</details>
<details><summary>Q26 · distance in 4 h vs 8 h → D (16 km)</summary>4v = 8(v − 2) → v = 4 → 16 km. Check: 16/8 = 2 km/h, which is 2 slower ✓.</details>
<details><summary>Q27 · clock at 2:25 → A (77.5°)</summary>|30 × 2 − 5.5 × 25| = |60 − 137.5| = 77.5°.</details>
<details><summary>Q28 · ratio a : b → D (4 : 1)</summary>5(5a + 3b) = 23(2a − 3b) → 25a + 15b = 46a − 69b → 84b = 21a → a : b = 4 : 1.</details>
<details><summary>Q29 · missing fifth number → A (7)</summary>Total = 5 × 12.6 = 63. Known: 9 + 12 + 15 + 20 = 56. Fifth = 7.</details>
<details><summary>Q30 · units digit of 333^444 → A (1)</summary>Only the last digit matters: 3^444. Cycle 3, 9, 7, 1; 444 ÷ 4 leaves 0 → last in cycle → 1.</details>
<div class="box idea"><b class="t">What this paper teaches</b><ul><li>Analytical sets are fast once the diagram is drawn.</li><li>Quant is school level; formulas plus plugging in options win.</li><li>Verbal traps: synonym vs opposite, and “no change” being correct.</li></ul></div>`
    },
    {
      id: "p-practice", title: "HAT-style practice paper",
      intro: "20 new questions written in the style of the real paper (not real past questions). Do them in 24 minutes.",
      html: `
<div class="box steps"><b class="t">Before you start</b>Set a 24-minute timer, use paper, no calculator. Questions 9–11 share this puzzle:</div>
<div class="box idea"><b class="t">Puzzle for Q9–11</b>Five books P, Q, R, S and T are stacked in one pile, positions 1 (bottom) to 5 (top).
<ol><li>T is at the bottom.</li><li>R is directly on top of P.</li><li>S is not on top.</li><li>Q is somewhere above S.</li></ol></div>`,
      quiz: [
        { area: "Quantitative", q: "A shopkeeper marks an item 25% above cost and then gives a 10% discount. His profit is:", o: ["10%", "12.5%", "15%", "20%"], a: 1, e: "1.25 × 0.9 = 1.125 → 12.5% profit." },
        { area: "Quantitative", q: "The average of the first 10 even numbers (2 to 20) is:", o: ["10", "11", "12", "20"], a: 1, e: "Evenly spaced → average of first and last: (2 + 20) ÷ 2 = 11." },
        { area: "Quantitative", q: "A 120 m train passes a man standing still in 6 seconds. Its speed in km/h is:", o: ["60", "72", "80", "90"], a: 1, e: "120 ÷ 6 = 20 m/s → × 18/5 = 72 km/h." },
        { area: "Quantitative", q: "If 2^(x + 1) = 32, then x =", o: ["3", "4", "5", "6"], a: 1, e: "32 = 2⁵ → x + 1 = 5 → x = 4." },
        { area: "Quantitative", q: "The 15th term of 7, 11, 15, … is:", o: ["59", "63", "67", "60"], a: 1, e: "7 + 14 × 4 = 63." },
        { area: "Quantitative", q: "The ages of A and B are in the ratio 4 : 5 and add up to 54. B’s age is:", o: ["24", "27", "30", "32"], a: 2, e: "9 parts = 54 → 1 part = 6 → B = 30." },
        { area: "Quantitative", q: "The angle between the clock hands at 4:40 is:", o: ["90°", "100°", "110°", "120°"], a: 1, e: "|120 − 220| = 100." },
        { area: "Quantitative", q: "The units digit of 2³⁵ is:", o: ["2", "4", "6", "8"], a: 3, e: "Cycle 2, 4, 8, 6; 35 ÷ 4 leaves 3 → 8." },
        { area: "Analytical", q: "(Book puzzle) Which book must be at the bottom?", o: ["P", "S", "T", "Q"], a: 2, e: "Rule 1: T is at the bottom." },
        { area: "Analytical", q: "(Book puzzle) Which book could be on top?", o: ["S", "T", "R", "P"], a: 2, e: "T S Q P R works, with R on top. P can’t be on top (R is above it), S is banned, T is at the bottom." },
        { area: "Analytical", q: "(Book puzzle) If Q is directly on top of S, which CANNOT be true?", o: ["P is in position 2", "R is on top", "S is in position 3", "Q is on top"], a: 2, e: "Valid stacks: T P R S Q and T S Q P R. S is in position 4 or 2, never 3." },
        { area: "Analytical", q: "Every student who passed HAT applied for a scholarship. Hina did not apply for a scholarship. So:", o: ["Hina passed HAT", "Hina did not pass HAT", "Hina did not take HAT", "Cannot be determined"], a: 1, e: "If passed → applied. Not applied → not passed." },
        { area: "Analytical", q: "If GOLD is written as HPME, how is SILVER written?", o: ["TJMWFS", "TJMVFS", "RHKUDQ", "TKMWFS"], a: 0, e: "Each letter +1: S→T, I→J, L→M, V→W, E→F, R→S." },
        { area: "Analytical", q: "5, 11, 23, 47, ?", o: ["94", "95", "96", "97"], a: 1, e: "Each term × 2 + 1: 47 × 2 + 1 = 95." },
        { area: "Verbal", q: "ARCHITECT : BUILDING :: CHOREOGRAPHER : ?", o: ["music", "dance", "stage", "costume"], a: 1, e: "Designer → what they design." },
        { area: "Verbal", q: "Antonym of TRANSPARENT:", o: ["clear", "opaque", "honest", "bright"], a: 1, e: "Transparent = see-through; opposite = opaque." },
        { area: "Verbal", q: "Mathematics ___ my favourite subject.", o: ["are", "is", "were", "have been"], a: 1, e: "Subjects like mathematics take a singular verb." },
        { area: "Verbal", q: "She prefers tea ___ coffee.", o: ["than", "to", "over", "from"], a: 1, e: "Fixed phrase: prefer A to B." },
        { area: "Verbal", q: "Synonym of PRUDENT:", o: ["wise", "proud", "rash", "rude"], a: 0, e: "Prudent = wise and careful about the future." },
        { area: "Verbal", q: "Choose the correct sentence.", o: ["Between you and I, the plan is risky.", "Between you and me, the plan is risky.", "Among you and me, the plan is risky.", "Between you and myself, the plan is risky."], a: 1, e: "After a preposition (between) use the object form: me." }
      ]
    }
  ]
});

window.HAT.sections.push({
  id: "final",
  title: "6 · Final days",
  blurb: "The last-week plan and the test-day checklist.",
  lessons: [
    {
      id: "f-testday", title: "Last days and test day",
      intro: "Sunday 13 December 2026, Islamabad. Here is how to arrive ready.",
      html: `
<h2>The last 11 days</h2>
<table><tr><th>Dates</th><th>What to do</th></tr>
<tr><td>2–6 Dec</td><td>One analytical lesson and one quant lesson a day; redo their practice. Download your roll number slip when it’s released (around 4 Dec) and check the venue.</td></tr>
<tr><td>7–10 Dec</td><td>One <a href="#/mock">mock test</a> a day. Write every mistake’s topic in an error log and redo that lesson.</td></tr>
<tr><td>11 Dec</td><td>Light review only: formulas, your error log and the vocabulary cards.</td></tr>
<tr><td>12 Dec</td><td>Rest. Pack your bag. Plan your route and travel time to the centre.</td></tr></table>
<h2>Pack the night before</h2>
<ul>
<li>Original CNIC (not a photocopy).</li>
<li>Printed roll number slip.</li>
<li>Two blue or black pens.</li>
<li>Water. Leave your phone, calculator and smartwatch at home or outside.</li></ul>
<h2>In the hall</h2>
<div class="box steps"><b class="t">Steps</b><ol>
<li>Arrive an hour early.</li>
<li>Read the instructions on the paper, especially about negative marking.</li>
<li>Pass 1: everything you can do in about a minute. Note the rest.</li>
<li>The 90-second rule: stuck? Move on.</li>
<li>Pass 2: the noted questions.</li>
<li>Last 5 minutes: if there is no negative marking, no blanks.</li></ol></div>
<div class="box idea"><b class="t">Remember</b>You need about 65 out of 100. You can miss a third of the paper and still reach it. Stay calm, keep moving.</div>`
    }
  ]
});
