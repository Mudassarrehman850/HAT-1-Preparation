window.HAT = window.HAT || { sections: [], vocab: [] };

window.HAT.sections.push({
  id: "analytical",
  title: "3 · Analytical (30%)",
  area: "Analytical",
  blurb: "Logic puzzles you may never have studied. Learn one method per puzzle type and they become routine.",
  lessons: [
    {
      id: "a-approach", title: "How to attack any puzzle",
      intro: "Analytical questions come in sets: one story with rules, then 3–6 questions about it. Set up once, answer many.",
      html: `
<div class="box idea"><b class="t">The idea</b>You are not expected to know anything. Everything you need is in the rules. The only skill is organising the rules on paper so you can see the answer.</div>
<div class="box steps"><b class="t">Steps for every puzzle set</b><ol>
<li><b>Read the whole story once.</b> Who are the people or things? What are you arranging (seats, days, cities)?</li>
<li><b>Draw the frame.</b> A row of numbered boxes for an order, a grid for matching, dots and arrows for a network.</li>
<li><b>Write the rules in short code</b> beside the frame: “C = 3”, “A just left of B → AB”, “E not next to C”.</li>
<li><b>Place the fixed facts first</b> (C is in seat 3). Then the strongest rules (blocks like AB).</li>
<li><b>Try cases</b> when stuck: “If D is in seat 1… that breaks a rule, so D is in seat 6.”</li>
<li><b>Answer the questions from your drawing,</b> not from memory.</li></ol></div>
<h2>The four kinds of question</h2>
<table><tr><th>Question says</th><th>What it means</th></tr>
<tr><td>Which <b>must</b> be true?</td><td>True in every possible arrangement.</td></tr>
<tr><td>Which <b>could</b> be true?</td><td>True in at least one arrangement.</td></tr>
<tr><td>Which <b>cannot</b> be true?</td><td>True in no arrangement.</td></tr>
<tr><td><b>If</b> X, then which…?</td><td>A new rule for this question only. Redraw quickly with it.</td></tr></table>
<div class="box trap"><b class="t">Trap</b>Solving in your head. Even strong students make mistakes without a drawing. Spend the first 30–40 seconds drawing: the 5 questions after it then take 20 seconds each.</div>`
    },
    {
      id: "a-order", title: "Ordering puzzles (seats, days, ranks)",
      intro: "People or things in a line: who sits where, which day each event happens, who finished first.",
      html: `
<h2>Worked puzzle</h2>
<div class="box ex"><b class="t">The story</b>Six students A, B, C, D, E and F sit in a row of seats numbered 1 to 6 from left to right.
<ol><li>C sits in seat 3.</li><li>A sits immediately to the left of B.</li><li>D sits at one of the ends.</li><li>E does not sit next to C.</li><li>F sits somewhere to the right of C.</li></ol>
<details><summary>Show how to solve it, step by step</summary><ol>
<li>Draw: <span class="f">_ _ C _ _ _</span> (seats 1–6).</li>
<li>E can’t be next to C → E is not in seat 2 or 4. F is right of C → F is in 4, 5 or 6.</li>
<li>D is at an end: try seat 1. Seats left: 2, 4, 5, 6. AB needs two seats side by side: (4,5) or (5,6). E must be 5 or 6. If AB = 4,5 then E = 6, and F would have to be seat 2, which is left of C ✗. If AB = 5,6, E has no seat ✗. So <b>D is not in seat 1</b>.</li>
<li>So D = 6. Seats left: 1, 2, 4, 5. F is 4 or 5, E is 1 or 5. AB must be (1,2) or (4,5). If AB = 4,5, F has no seat ✗. So <b>A = 1, B = 2</b>.</li>
<li>Seats 4 and 5 go to E and F. E can’t be 4 → <b>F = 4, E = 5</b>.</li>
<li>Answer: <span class="f">A B C F E D</span></li></ol></details></div>
<div class="box steps"><b class="t">Rule shorthand that helps</b><ul>
<li>“immediately left of / just before” → glue them as a block: <span class="f">AB</span>.</li>
<li>“somewhere before” → A … B (gap allowed).</li>
<li>“not next to” → cross out the neighbouring seats.</li>
<li>“at an end” → only 2 choices, so try both.</li></ul></div>
<div class="box trap"><b class="t">Trap</b>Reading “to the right of” as “immediately to the right of”. Only “immediately”, “just” or “next to” means touching.</div>`,
      quiz: [
        { q: "In the worked puzzle, who sits in seat 6?", o: ["B", "D", "E", "F"], a: 1, e: "D must be at an end, and seat 1 fails, so D = 6." },
        { q: "Who sits immediately to the right of C?", o: ["A", "E", "F", "D"], a: 2, e: "Final order A B C F E D → F is in seat 4." },
        { q: "Which seat is E in?", o: ["2", "4", "5", "6"], a: 2, e: "E can’t be next to C (seat 4), so E = 5." },
        { q: "How many students sit between B and E?", o: ["1", "2", "3", "0"], a: 1, e: "B is in 2, E in 5 → C and F are between them." },
        { q: "If the rule “E does not sit next to C” is removed, which becomes possible?", o: ["D in seat 1", "F in seat 2", "A in seat 6", "C in seat 4"], a: 0, e: "Without that rule: D = 1, A = 4, B = 5, F = 6, E = 2 works. F must still be right of C, A can’t be last (B is to its right), and C is fixed in 3." }
      ]
    },
    {
      id: "a-match", title: "Matching puzzles (who has what)",
      intro: "Each person gets one thing from each list: a subject, a city, a colour. Use a grid.",
      html: `
<h2>Worked puzzle</h2>
<div class="box ex"><b class="t">The story</b>Ali, Bilal and Saad each study a different subject (Physics, Chemistry, Maths) and live in a different city (Lahore, Karachi, Quetta).
<ol><li>Ali does not study Maths and does not live in Karachi.</li><li>The Physics student lives in Lahore.</li><li>Bilal lives in Quetta.</li><li>Saad does not study Physics.</li><li>The Maths student does not live in Quetta.</li></ol>
<details><summary>Show the grid method, step by step</summary><ol>
<li>Draw a grid: names down the side, subjects and cities across the top. Write ✗ for “no” and ✓ for “yes”.</li>
<li>Clue 3: Bilal = Quetta ✓. So nobody else lives in Quetta.</li>
<li>Clue 2: Physics lives in Lahore. Bilal is in Quetta → Bilal is not Physics. Clue 4: Saad is not Physics. → <b>Ali = Physics</b>, so Ali lives in Lahore.</li>
<li>Only Karachi is left → <b>Saad = Karachi</b>.</li>
<li>Clue 5: Maths is not in Quetta → Bilal is not Maths → <b>Bilal = Chemistry</b>, <b>Saad = Maths</b>.</li>
<li>Check clue 1: Ali is not Maths ✓, not in Karachi ✓.</li></ol>
<table><tr><th>Name</th><th>Subject</th><th>City</th></tr><tr><td>Ali</td><td>Physics</td><td>Lahore</td></tr><tr><td>Bilal</td><td>Chemistry</td><td>Quetta</td></tr><tr><td>Saad</td><td>Maths</td><td>Karachi</td></tr></table></details></div>
<div class="box steps"><b class="t">Why the grid works</b><ul><li>Each row and each column has exactly one ✓.</li><li>When a row has all ✗ but one, the last box must be ✓.</li><li>A clue linking two lists (“the Physics student lives in Lahore”) lets you copy ✗s between them.</li></ul></div>`,
      quiz: [
        { q: "Who studies Maths?", o: ["Ali", "Bilal", "Saad", "Cannot be determined"], a: 2, e: "Bilal can’t be Maths (Quetta), Ali isn’t Maths → Saad." },
        { q: "Where does the Chemistry student live?", o: ["Lahore", "Karachi", "Quetta", "Cannot be determined"], a: 2, e: "Bilal studies Chemistry and lives in Quetta." },
        { q: "Ali lives in:", o: ["Lahore", "Karachi", "Quetta", "Islamabad"], a: 0, e: "Ali studies Physics, and the Physics student lives in Lahore." },
        { q: "Without clue 5, which would be unknown?", o: ["Ali’s subject", "Saad’s city", "Bilal’s subject", "Ali’s city"], a: 2, e: "Clues 1–4 fix Ali (Physics, Lahore) and the cities, but Bilal and Saad could swap Chemistry and Maths." }
      ]
    },
    {
      id: "a-network", title: "Network and route puzzles",
      intro: "People who can pass messages, roads between towns, one-way and two-way links. HEC’s own sample paper has one of these.",
      html: `
<h2>Worked puzzle</h2>
<div class="box ex"><b class="t">The story</b>Six people P, Q, R, S, T and U pass messages.
<ul><li>One-way links (only in the arrow’s direction): P → Q, Q → R, R → S, S → P, T → R.</li>
<li>Two-way links: Q ↔ T and T ↔ U.</li>
<li>A message can be passed on through other people.</li></ul>
<details><summary>Show the drawing method</summary><ol>
<li>Write the six letters as dots spread out on your paper.</li>
<li>Draw each one-way link as a single arrow, each two-way link as a line with arrows at both ends.</li>
<li>Make a “can send to” table from the drawing:
<table><tr><th>From</th><th>Directly to</th></tr><tr><td>P</td><td>Q</td></tr><tr><td>Q</td><td>R, T</td></tr><tr><td>R</td><td>S</td></tr><tr><td>S</td><td>P</td></tr><tr><td>T</td><td>R, Q, U</td></tr><tr><td>U</td><td>T</td></tr></table></li>
<li>For a route, start at the sender and follow arrows. Count the people in the middle (intermediaries), not the sender or receiver.</li>
<li>U to S: U → T → R → S. Intermediaries: T and R = <b>2</b>.</li></ol></details></div>
<div class="box trap"><b class="t">Trap</b>Following a one-way arrow backwards. R → S does not mean S can send to R.</div>`,
      quiz: [
        { q: "Who can send a message directly to R?", o: ["Only Q", "Only T", "Q and T", "S and T"], a: 2, e: "Arrows into R: Q → R and T → R." },
        { q: "What is the smallest number of intermediaries for U to send a message to S?", o: ["1", "2", "3", "4"], a: 1, e: "U → T → R → S: T and R in the middle." },
        { q: "What is the smallest number of intermediaries for S to send a message to U?", o: ["2", "3", "4", "S cannot reach U"], a: 1, e: "S → P → Q → T → U: P, Q, T." },
        { q: "If R is away and passes nothing on, who can still get a message to S?", o: ["Q", "T", "P", "No one"], a: 3, e: "The only arrow into S comes from R." },
        { q: "Who can send directly to the most people?", o: ["Q", "R", "T", "U"], a: 2, e: "T sends to Q, U and R: three people." }
      ]
    },
    {
      id: "a-logic", title: "Logical deduction (if–then, all, some)",
      intro: "Statements and conclusions. The question is always: does the conclusion follow for sure?",
      html: `
<h2>If–then rules</h2>
<div class="box idea"><b class="t">The one rule to learn</b>“If A, then B” gives you exactly two safe conclusions:<ul><li>A happened → B happened.</li><li>B did <b>not</b> happen → A did <b>not</b> happen (this is called the contrapositive).</li></ul>
It tells you <b>nothing</b> when B happened or A did not happen.</div>
<div class="box ex"><b class="t">Example</b>“If it rains, the match is cancelled.”<br>✓ It rained → cancelled.<br>✓ Not cancelled → it did not rain.<br>✗ Cancelled → it rained? Not certain: it could be cancelled for another reason.</div>
<h2>All, some, no (draw circles)</h2>
<div class="box steps"><b class="t">Steps</b><ol>
<li>Draw each group as a circle.</li>
<li>“All A are B” → circle A inside circle B.</li>
<li>“No A are B” → two separate circles.</li>
<li>“Some A are B” → circles that overlap.</li>
<li>A conclusion follows only if it is true in <b>every</b> way you could draw it.</li></ol></div>
<div class="box ex"><b class="t">Example</b>All doctors are graduates. Some graduates are teachers. Does “some doctors are teachers” follow?
<details><summary>Show answer</summary>No. The teachers could be the graduates outside the doctors circle. What does follow: “some graduates are doctors”.</details></div>
<div class="box trap"><b class="t">Trap</b>Using real-world knowledge. Judge only by the statements given, even if they sound silly.</div>`,
      quiz: [
        { q: "“If it rains, the match is cancelled.” The match was NOT cancelled. So:", o: ["It rained", "It did not rain", "It may have rained", "The match was played indoors"], a: 1, e: "Not B → not A." },
        { q: "“All doctors are graduates. Some graduates are teachers.” Which must be true?", o: ["Some doctors are teachers", "All graduates are doctors", "Some graduates are doctors", "No doctor is a teacher"], a: 2, e: "The doctors circle sits inside graduates, so some graduates are doctors. The rest are not certain." },
        { q: "“No cats are dogs. All puppies are dogs.” So:", o: ["Some puppies are cats", "No puppies are cats", "All dogs are puppies", "Some cats are puppies"], a: 1, e: "Puppies sit inside dogs, and dogs don’t touch cats." },
        { q: "“If A then B” means the same as:", o: ["If B then A", "If not A then not B", "If not B then not A", "A and B always happen together"], a: 2, e: "The contrapositive is the only equivalent form." },
        { q: "“All roses are flowers. Some flowers fade quickly.” Conclusion: some roses fade quickly.", o: ["True", "False", "Cannot be determined", "True only for red roses"], a: 2, e: "The quick-fading flowers might all be outside the roses circle, or might not." }
      ]
    },
    {
      id: "a-misc", title: "Codes, directions, relations, series",
      intro: "Short one-question puzzles that appear in many Pakistani aptitude tests. Each has a simple method.",
      html: `
<h2>Coding and decoding</h2>
<div class="box steps"><b class="t">Steps</b><ol><li>Write the alphabet positions: A1 B2 C3 … Z26.</li><li>Compare the word and its code letter by letter: C → D, A → B, T → U → each moved +1.</li><li>Apply the same change to the new word.</li></ol></div>
<h2>Directions</h2>
<div class="box steps"><b class="t">Steps</b><ol><li>Draw a plus sign with N up, E right, S down, W left.</li><li>Draw each walk as a line on it.</li><li>Distance back to the start: use Pythagoras (3 north + 4 east → 5).</li><li>Turning right from north → east; right again → south.</li></ol></div>
<h2>Blood relations</h2>
<p>Draw a small family tree. Males as squares, females as circles, a line down for children. Read the sentence from the end: “my mother’s only brother” = my uncle; “his son” = my cousin.</p>
<h2>Letter series and odd one out</h2>
<ul><li>Letter series: change to numbers. A, C, E, G → 1, 3, 5, 7 → next 9 = I.</li>
<li>Odd one out: find the rule that fits all but one (all prime except one, all even except one).</li></ul>`,
      quiz: [
        { q: "If CAT is written as DBU, how is DOG written?", o: ["EPH", "CNF", "EPG", "DPH"], a: 0, e: "Each letter +1: D→E, O→P, G→H." },
        { q: "If MANGO is coded NBOHP, then APPLE is coded:", o: ["BQQMF", "ZOOKD", "BQPMF", "BPQMF"], a: 0, e: "Each letter +1: A→B, P→Q, P→Q, L→M, E→F." },
        { q: "Ahmed walks 3 km north, then 4 km east. How far is he from the start?", o: ["5 km", "6 km", "7 km", "1 km"], a: 0, e: "3-4-5 triangle." },
        { q: "Facing north, you turn right, then right again. You now face:", o: ["East", "West", "South", "North"], a: 2, e: "North → right = East → right = South." },
        { q: "Pointing to a man, Sara says: “He is the son of my mother’s only brother.” The man is Sara’s:", o: ["Brother", "Uncle", "Cousin", "Nephew"], a: 2, e: "Mother’s brother = uncle; uncle’s son = cousin." },
        { q: "A, C, E, G, ?", o: ["H", "I", "J", "K"], a: 1, e: "1, 3, 5, 7 → 9 = I." },
        { q: "Find the odd one out: 3, 5, 7, 9, 11", o: ["3", "7", "9", "11"], a: 2, e: "All are prime except 9 (3 × 3)." },
        { q: "B is the father of C. C is the sister of D. How is B related to D?", o: ["Uncle", "Father", "Brother", "Grandfather"], a: 1, e: "C and D are siblings, so B is father of both." }
      ]
    }
  ]
});
