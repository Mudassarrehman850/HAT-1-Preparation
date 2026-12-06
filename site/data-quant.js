window.HAT = window.HAT || { sections: [], vocab: [] };

window.HAT.sections.push({
  id: "quant",
  title: "2 · Quantitative (40%)",
  area: "Quantitative",
  blurb: "School maths done fast: percentages, ratios, averages, algebra, speed, work, geometry, numbers and more.",
  lessons: [
    {
      id: "q-percent", title: "Percentages",
      intro: "Percent means “out of 100”. 25% is 25 out of every 100, which is the same as 1/4.",
      html: `
<div class="box idea"><b class="t">The idea</b>Every percentage question is one of three things: find the part, find the whole, or find the change. Turn the % into a fraction or a multiplier, and it becomes a simple multiplication.</div>
<h2>The three basic questions</h2>
<div class="formula">part = % × whole<br>whole = part ÷ %<br>% = part ÷ whole × 100</div>
<div class="box steps"><b class="t">Steps for percentage change</b><ol>
<li>Find the change: new − old.</li>
<li>Divide by the <b>old</b> value (always the old one).</li>
<li>Multiply by 100.</li></ol>
<div class="formula">% change = (new − old) ÷ old × 100</div></div>
<h2>The multiplier method (fastest)</h2>
<ul>
<li>Increase by 20% → multiply by <span class="f">1.2</span>. Increase by 5% → <span class="f">1.05</span>.</li>
<li>Decrease by 20% → multiply by <span class="f">0.8</span>. Decrease by 35% → <span class="f">0.65</span>.</li>
<li>Two changes in a row → multiply the multipliers. +10% then +20% → 1.1 × 1.2 = 1.32 → <b>+32%</b> (not 30%).</li>
</ul>
<div class="box ex"><b class="t">Worked example 1</b>After a 20% discount a shirt costs Rs 640. What was the original price?
<details><summary>Show solution</summary><ol><li>20% off means you pay 80%, so the multiplier is 0.8.</li><li>original × 0.8 = 640.</li><li>original = 640 ÷ 0.8 = 6400 ÷ 8 = <b>Rs 800</b>.</li></ol></details></div>
<div class="box ex"><b class="t">Worked example 2</b>A price goes up 10%, then down 10%. What is the overall change?
<details><summary>Show solution</summary>Multipliers: 1.1 × 0.9 = 0.99. So the price is 99% of the start: a <b>1% loss</b>. Shortcut: up x% then down x% always loses x²/100 % = 100/100 = 1%.</details></div>
<div class="box trap"><b class="t">Traps</b><ul><li>Dividing by the new value instead of the old one.</li><li>Thinking +10% then −10% gets you back to the start. It never does.</li><li>Finding the discount when the question asks for the price (read the last line again).</li></ul></div>`,
      quiz: [
        { q: "A price rises from Rs 400 to Rs 500. What is the percentage increase?", o: ["20%", "25%", "80%", "125%"], a: 1, e: "Change = 100. Divide by the OLD value: 100 ÷ 400 = 1/4 = 25%." },
        { q: "A price falls from Rs 500 to Rs 400. What is the percentage decrease?", o: ["20%", "25%", "10%", "80%"], a: 0, e: "Change = 100. Old value = 500. 100 ÷ 500 = 1/5 = 20%. Same numbers as before, different answer, because the old value changed." },
        { q: "A salary is increased by 10% and then reduced by 10%. Overall:", o: ["No change", "1% loss", "1% gain", "2% loss"], a: 1, e: "1.1 × 0.9 = 0.99 → 1% loss." },
        { q: "30% of a number is 45. What is the number?", o: ["135", "150", "160", "180"], a: 1, e: "whole = part ÷ % = 45 ÷ 0.3 = 450 ÷ 3 = 150." },
        { q: "After a 20% discount a bag costs Rs 640. What was its original price?", o: ["Rs 768", "Rs 780", "Rs 800", "Rs 820"], a: 2, e: "You pay 80%: 640 ÷ 0.8 = 800." },
        { q: "A number is increased by 10% and then by 20%. Total increase?", o: ["30%", "32%", "31%", "34%"], a: 1, e: "1.1 × 1.2 = 1.32 → 32%." }
      ]
    },
    {
      id: "q-ratio", title: "Ratio and proportion",
      intro: "A ratio compares amounts. 3 : 4 means “for every 3 of the first, there are 4 of the second”.",
      html: `
<div class="box idea"><b class="t">The idea</b>Turn a ratio into real numbers with a helper letter k. If boys : girls = 3 : 4, then boys = 3k and girls = 4k. Find k, and you know everything.</div>
<div class="box steps"><b class="t">Steps: share an amount in a ratio</b><ol>
<li>Add the ratio parts. 2 : 3 : 5 → 2 + 3 + 5 = 10 parts.</li>
<li>Find one part: total ÷ parts. Rs 1,200 ÷ 10 = Rs 120.</li>
<li>Multiply for each person: 2 × 120 = 240, 3 × 120 = 360, 5 × 120 = 600.</li></ol></div>
<div class="box steps"><b class="t">Steps: join two ratios (A : B and B : C)</b><ol>
<li>Make the shared letter (B) the same number in both.</li>
<li>A : B = 2 : 3 and B : C = 4 : 5. B is 3 and 4 → make both 12.</li>
<li>Multiply the first by 4: 8 : 12. Multiply the second by 3: 12 : 15.</li>
<li>So A : B : C = <b>8 : 12 : 15</b>.</li></ol></div>
<h2>Direct and inverse proportion</h2>
<ul>
<li><b>Direct:</b> more of one means more of the other (more pens → more cost). Use the “unit” method: find the cost of 1, then multiply.</li>
<li><b>Inverse:</b> more of one means less of the other (more workers → fewer days). Keep the product the same: workers × days = constant.</li>
</ul>
<div class="box ex"><b class="t">Worked example</b>8 workers build a wall in 15 days. How long would 12 workers take?
<details><summary>Show solution</summary>More workers → fewer days (inverse). Total work = 8 × 15 = 120 worker-days. With 12 workers: 120 ÷ 12 = <b>10 days</b>.</details></div>
<div class="box trap"><b class="t">Trap</b>Using direct proportion when it should be inverse. Ask yourself: if one goes up, does the other go up or down?</div>`,
      quiz: [
        { q: "Rs 1,200 is divided in the ratio 2 : 3 : 5. What is the largest share?", o: ["Rs 500", "Rs 600", "Rs 480", "Rs 720"], a: 1, e: "10 parts → one part = 120. Largest = 5 × 120 = 600." },
        { q: "A : B = 2 : 3 and B : C = 4 : 5. Find A : B : C.", o: ["2 : 3 : 5", "8 : 12 : 15", "2 : 4 : 5", "6 : 9 : 10"], a: 1, e: "Make B = 12: 8 : 12 and 12 : 15 → 8 : 12 : 15." },
        { q: "The ratio of boys to girls is 3 : 5. There are 24 boys. How many girls?", o: ["32", "40", "45", "48"], a: 1, e: "3k = 24 → k = 8. Girls = 5k = 40." },
        { q: "6 pens cost Rs 90. How much do 10 pens cost?", o: ["Rs 135", "Rs 150", "Rs 160", "Rs 180"], a: 1, e: "One pen = 90 ÷ 6 = 15. Ten pens = 150." },
        { q: "8 workers finish a job in 15 days. How many days for 12 workers?", o: ["8", "10", "12", "22.5"], a: 1, e: "Inverse: 8 × 15 = 120 → 120 ÷ 12 = 10." }
      ]
    },
    {
      id: "q-average", title: "Averages",
      intro: "An average shares a total equally. If 4 friends have Rs 100 in total, the average is Rs 25 each.",
      html: `
<div class="box idea"><b class="t">The idea</b>Almost every average question is solved by turning averages into <b>totals</b>. Totals can be added and subtracted; averages cannot.</div>
<div class="formula">average = total ÷ count<br>total = average × count</div>
<div class="box steps"><b class="t">Steps: someone joins or leaves</b><ol>
<li>Old total = old average × old count.</li>
<li>New total = new average × new count.</li>
<li>The person = new total − old total (or old − new if they left).</li></ol></div>
<div class="box ex"><b class="t">Worked example</b>The average age of 10 students is 15. When the teacher is included, the average becomes 16. How old is the teacher?
<details><summary>Show solution</summary><ol><li>Students’ total = 10 × 15 = 150.</li><li>With teacher: 11 people × 16 = 176.</li><li>Teacher = 176 − 150 = <b>26</b>.</li></ol></details></div>
<h2>Two shortcuts</h2>
<ul>
<li><b>Evenly spaced numbers</b> (like 11, 13, 15, 17, 19): the average is the middle number, 15.</li>
<li><b>Two groups combined:</b> total of both ÷ total people. Group A: 20 people, average 60 (total 1,200). Group B: 30 people, average 70 (total 2,100). Combined = 3,300 ÷ 50 = 66. Never just average 60 and 70.</li>
</ul>
<div class="box trap"><b class="t">Trap</b>Averaging two averages directly ((60 + 70) ÷ 2 = 65) when the groups have different sizes. Always go through totals.</div>`,
      quiz: [
        { q: "The average of 5 numbers is 18. What is their sum?", o: ["80", "85", "90", "95"], a: 2, e: "total = 18 × 5 = 90." },
        { q: "The average of 4 numbers is 25. A fifth number makes the average 28. What is the fifth number?", o: ["36", "38", "40", "43"], a: 2, e: "Old total 100, new total 5 × 28 = 140 → 140 − 100 = 40." },
        { q: "What is the average of 11, 13, 15, 17 and 19?", o: ["14", "15", "16", "17"], a: 1, e: "Evenly spaced → the middle number, 15." },
        { q: "Class A has 20 students averaging 60; class B has 30 averaging 70. Combined average?", o: ["64", "65", "66", "67"], a: 2, e: "(1,200 + 2,100) ÷ 50 = 3,300 ÷ 50 = 66." },
        { q: "The average age of 10 students is 15. Including the teacher, it is 16. Teacher’s age?", o: ["25", "26", "27", "31"], a: 1, e: "11 × 16 − 10 × 15 = 176 − 150 = 26." }
      ]
    },
    {
      id: "q-equations", title: "Equations and word problems",
      intro: "An equation is a balance: whatever you do to one side, do to the other.",
      html: `
<div class="box steps"><b class="t">Steps: solve a simple equation (3x + 7 = 31)</b><ol>
<li>Move the plain numbers: subtract 7 from both sides → 3x = 24.</li>
<li>Divide by the number in front of x: x = 24 ÷ 3 = <b>8</b>.</li>
<li>Check: 3 × 8 + 7 = 31 ✓.</li></ol></div>
<div class="box steps"><b class="t">Steps: two equations, two unknowns (elimination)</b><ol>
<li>x + y = 20 and x − y = 4.</li>
<li>Add them, so y disappears: 2x = 24 → x = 12.</li>
<li>Put x back: 12 + y = 20 → y = 8.</li></ol>
<b>Faster in an MCQ:</b> try each option in both equations. The one that fits both is the answer.</div>
<h2>Turning words into maths</h2>
<table><tr><th>Words</th><th>Maths</th></tr>
<tr><td>is, equals, will be</td><td>=</td></tr>
<tr><td>of (as in “half of”)</td><td>×</td></tr>
<tr><td>more than, increased by, sum</td><td>+</td></tr>
<tr><td>less than, decreased by, difference</td><td>−</td></tr>
<tr><td>twice, three times</td><td>2×, 3×</td></tr>
<tr><td>“a number”</td><td>x</td></tr></table>
<div class="box ex"><b class="t">Worked example (ages)</b>A father is 3 times as old as his son. In 10 years he will be twice as old as the son. How old is the son now?
<details><summary>Show solution</summary><ol><li>Son now = s, father now = 3s.</li><li>In 10 years: father 3s + 10, son s + 10.</li><li>3s + 10 = 2(s + 10) → 3s + 10 = 2s + 20 → s = <b>10</b>.</li><li>Check: son 10, father 30. In 10 years: 20 and 40 ✓.</li></ol></details></div>
<div class="box trap"><b class="t">Trap</b>In age problems, adding the years to only one person. Both get older.</div>`,
      quiz: [
        { q: "3x + 7 = 31. Find x.", o: ["6", "7", "8", "9"], a: 2, e: "3x = 24 → x = 8." },
        { q: "x + y = 20 and x − y = 4. Find x.", o: ["8", "10", "12", "14"], a: 2, e: "Add: 2x = 24 → x = 12." },
        { q: "A father is 3 times as old as his son. In 10 years he’ll be twice the son’s age. Son’s age now?", o: ["8", "10", "12", "15"], a: 1, e: "3s + 10 = 2(s + 10) → s = 10." },
        { q: "A number increased by 15 equals 4 times the number. The number is:", o: ["3", "4", "5", "6"], a: 2, e: "x + 15 = 4x → 15 = 3x → x = 5." },
        { q: "Pens cost Rs 12 and pencils Rs 5. Ali buys 10 items for Rs 85. How many pens?", o: ["3", "4", "5", "6"], a: 2, e: "12p + 5(10 − p) = 85 → 7p + 50 = 85 → p = 5. Or try options: 5 pens = 60, 5 pencils = 25, total 85 ✓." },
        { q: "2x + 3y = 12 and x = 3. Find y.", o: ["1", "2", "3", "4"], a: 1, e: "6 + 3y = 12 → y = 2." }
      ]
    },
    {
      id: "q-powers", title: "Powers, roots and quadratics",
      intro: "2³ means 2 × 2 × 2 = 8. The small number says how many times to multiply.",
      html: `
<h2>Power rules (memorise these six)</h2>
<div class="formula">aᵐ × aⁿ = aᵐ⁺ⁿ      2³ × 2⁴ = 2⁷ = 128<br>aᵐ ÷ aⁿ = aᵐ⁻ⁿ      5⁶ ÷ 5⁴ = 5² = 25<br>(aᵐ)ⁿ = aᵐⁿ         (3²)³ = 3⁶ = 729<br>a⁰ = 1              7⁰ = 1<br>a⁻ⁿ = 1 ÷ aⁿ        2⁻³ = 1/8<br>a^(1/2) = √a         9^(1/2) = 3</div>
<h2>Square roots of decimals</h2>
<div class="box steps"><b class="t">Steps: √0.0016</b><ol><li>Ignore the decimal: √16 = 4.</li><li>Count decimal places: 0.0016 has 4.</li><li>The root has half as many: 2 places → <b>0.04</b>.</li></ol></div>
<h2>Quadratics: x² − 7x + 12 = 0</h2>
<div class="box steps"><b class="t">Steps (factorising)</b><ol>
<li>Find two numbers that <b>multiply</b> to the last number (12) and <b>add</b> to the middle number’s opposite (7).</li>
<li>3 × 4 = 12 and 3 + 4 = 7 ✓.</li>
<li>So (x − 3)(x − 4) = 0 → x = <b>3 or 4</b>.</li></ol>
In an MCQ you can also put each option into the equation and see which gives 0.</div>
<h2>Three identities that save time</h2>
<div class="formula">(a + b)² = a² + 2ab + b²<br>(a − b)² = a² − 2ab + b²<br>a² − b² = (a + b)(a − b)</div>
<div class="box ex"><b class="t">Worked example</b>51 × 49 = ?
<details><summary>Show solution</summary>51 × 49 = (50 + 1)(50 − 1) = 50² − 1² = 2,500 − 1 = <b>2,499</b>.</details></div>
<div class="box trap"><b class="t">Traps</b><ul><li>2³ × 2⁴ is 2⁷, not 2¹².</li><li>x² = 81 has two answers, +9 and −9. Read whether the question says x is negative.</li></ul></div>`,
      quiz: [
        { q: "2³ × 2⁴ = ?", o: ["64", "128", "256", "4,096"], a: 1, e: "Add the powers: 2⁷ = 128." },
        { q: "(3²)³ = ?", o: ["243", "729", "81", "2,187"], a: 1, e: "Multiply the powers: 3⁶ = 729." },
        { q: "The roots of x² − 7x + 12 = 0 are:", o: ["2 and 6", "3 and 4", "−3 and −4", "1 and 12"], a: 1, e: "Multiply to 12, add to 7 → 3 and 4." },
        { q: "51 × 49 = ?", o: ["2,499", "2,501", "2,449", "2,509"], a: 0, e: "50² − 1² = 2,499." },
        { q: "√0.0016 = ?", o: ["0.4", "0.04", "0.004", "0.016"], a: 1, e: "√16 = 4; 4 decimal places → 2 → 0.04." },
        { q: "5⁰ + 4⁻¹ = ?", o: ["1", "1.25", "0.25", "5"], a: 1, e: "5⁰ = 1 and 4⁻¹ = 1/4 = 0.25. Total 1.25." },
        { q: "If x² = 81 and x is negative, x = ?", o: ["9", "−9", "81", "−81"], a: 1, e: "Both 9 and −9 square to 81; the negative one is −9." }
      ]
    },
    {
      id: "q-sequences", title: "Number series and sequences",
      intro: "A series question shows a pattern of numbers and asks for the next one. Your job is to find the rule.",
      html: `
<div class="box steps"><b class="t">Steps: find the rule (try in this order)</b><ol>
<li><b>Differences:</b> subtract each number from the next. 3, 7, 11, 15 → +4 each time → next is 19.</li>
<li><b>Differences of differences:</b> 2, 3, 5, 8, 12 → +1, +2, +3, +4 → next +5 = 17.</li>
<li><b>Multiply:</b> 2, 6, 18, 54 → ×3 each time → 162.</li>
<li><b>Growing multiplier:</b> 1, 2, 6, 24, 120 → ×2, ×3, ×4, ×5 → next ×6 = 720.</li>
<li><b>Squares or cubes:</b> 1, 4, 9, 16, 25 → 1², 2², 3²… → 36. 1, 8, 27, 64 → cubes → 125.</li>
<li><b>Two series mixed:</b> 1, 10, 2, 20, 3, 30 → odd positions 1, 2, 3 and even positions 10, 20, 30.</li></ol></div>
<h2>Arithmetic progression (AP): same difference each time</h2>
<div class="formula">nth term = a + (n − 1)d<br>sum of n terms = n ÷ 2 × (first + last)<br>1 + 2 + 3 + … + n = n(n + 1) ÷ 2</div>
<div class="box ex"><b class="t">Worked example</b>What is the 20th term of 5, 8, 11, …?
<details><summary>Show solution</summary>a = 5 (first term), d = 3 (difference). 20th term = 5 + 19 × 3 = 5 + 57 = <b>62</b>.</details></div>
<h2>Geometric progression (GP): same multiplier each time</h2>
<div class="formula">nth term = a × r^(n − 1)</div>
<div class="box trap"><b class="t">Trap</b>Using n instead of n − 1. The first term has had no steps added yet.</div>`,
      quiz: [
        { q: "3, 7, 11, 15, ?", o: ["17", "18", "19", "21"], a: 2, e: "+4 each time → 19." },
        { q: "2, 6, 18, 54, ?", o: ["108", "162", "148", "216"], a: 1, e: "×3 each time → 162." },
        { q: "2, 3, 5, 8, 12, ?", o: ["15", "16", "17", "18"], a: 2, e: "Differences 1, 2, 3, 4 → next +5 → 17." },
        { q: "1, 2, 6, 24, 120, ?", o: ["240", "600", "720", "840"], a: 2, e: "×2, ×3, ×4, ×5 → ×6 → 720." },
        { q: "The 20th term of 5, 8, 11, … is:", o: ["59", "62", "65", "60"], a: 1, e: "5 + 19 × 3 = 62." },
        { q: "1 + 2 + 3 + … + 50 = ?", o: ["1,250", "1,275", "1,300", "2,550"], a: 1, e: "50 × 51 ÷ 2 = 1,275." },
        { q: "1, 8, 27, 64, ?", o: ["100", "125", "128", "81"], a: 1, e: "Cubes: 1³, 2³, 3³, 4³ → 5³ = 125." }
      ]
    },
    {
      id: "q-speed", title: "Speed, distance and time",
      intro: "If you drive at 60 km per hour for 2 hours, you cover 120 km. That is the whole topic.",
      html: `
<div class="formula">distance = speed × time<br>speed = distance ÷ time<br>time = distance ÷ speed</div>
<h2>Unit change</h2>
<ul><li>km/h → m/s: multiply by <span class="f">5/18</span>. 72 km/h = 72 × 5 ÷ 18 = 20 m/s.</li>
<li>m/s → km/h: multiply by <span class="f">18/5</span>. 15 m/s = 54 km/h.</li></ul>
<h2>Average speed</h2>
<div class="box steps"><b class="t">Steps</b><ol>
<li>Average speed = <b>total distance ÷ total time</b>. Never just average the speeds.</li>
<li>Shortcut when the same distance is done at two speeds a and b: <span class="f">2ab ÷ (a + b)</span>.</li></ol></div>
<div class="box ex"><b class="t">Worked example</b>Ali drives to a town at 40 km/h and returns at 60 km/h. What is his average speed?
<details><summary>Show solution</summary>Same distance both ways → 2 × 40 × 60 ÷ (40 + 60) = 4,800 ÷ 100 = <b>48 km/h</b> (not 50).<br>Check with a real distance: say 120 km. Going: 3 h. Returning: 2 h. Total 240 km in 5 h = 48 ✓.</details></div>
<h2>Two objects moving</h2>
<ul><li><b>Towards each other:</b> add the speeds. 300 km apart at 70 and 80 km/h → 300 ÷ 150 = 2 hours to meet.</li>
<li><b>Same direction:</b> subtract the speeds (the gap closes at the difference).</li></ul>
<h2>Trains</h2>
<ul><li>Passing a pole or a person: distance = the train’s length.</li>
<li>Passing a platform or bridge: distance = train length + platform length.</li></ul>
<div class="box trap"><b class="t">Trap</b>Mixing units (km/h with metres). Convert first, then calculate.</div>`,
      quiz: [
        { q: "A car travels 240 km in 4 hours. Its speed is:", o: ["50 km/h", "60 km/h", "64 km/h", "80 km/h"], a: 1, e: "240 ÷ 4 = 60." },
        { q: "72 km/h in metres per second is:", o: ["18 m/s", "20 m/s", "25 m/s", "36 m/s"], a: 1, e: "72 × 5 ÷ 18 = 20." },
        { q: "You go at 40 km/h and return the same way at 60 km/h. Average speed?", o: ["48 km/h", "50 km/h", "52 km/h", "45 km/h"], a: 0, e: "2 × 40 × 60 ÷ 100 = 48." },
        { q: "Two cars 300 km apart drive towards each other at 70 and 80 km/h. When do they meet?", o: ["1.5 h", "2 h", "2.5 h", "3 h"], a: 1, e: "Add speeds: 150 km/h → 300 ÷ 150 = 2 h." },
        { q: "A 150 m train at 54 km/h passes a pole. How long does it take?", o: ["8 s", "10 s", "12 s", "15 s"], a: 1, e: "54 km/h = 15 m/s. 150 ÷ 15 = 10 s." },
        { q: "A 200 m train at 36 km/h crosses a 300 m platform. Time taken?", o: ["20 s", "30 s", "50 s", "60 s"], a: 2, e: "36 km/h = 10 m/s. Distance = 200 + 300 = 500 m → 50 s." }
      ]
    }
  ]
});
