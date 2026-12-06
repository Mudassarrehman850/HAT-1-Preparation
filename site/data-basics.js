window.HAT = window.HAT || { sections: [], vocab: [] };

window.HAT.sections.push({
  id: "basics",
  title: "1 · Start here",
  area: "Quantitative",
  blurb: "How the paper works, the two-pass strategy, and maths tricks so you never need a calculator.",
  lessons: [
    {
      id: "paper",
      title: "How the paper works",
      intro: "Before learning any topic, know the rules of the game. This alone can add 5–10 marks.",
      html: `
<h2>The format</h2>
<table>
<tr><th>Item</th><th>What it means for you</th></tr>
<tr><td>100 MCQs, 4 options each</td><td>You only have to recognise the right answer, not write it.</td></tr>
<tr><td>120 minutes</td><td>About <b>72 seconds per question</b>. Some take 20 seconds, some take 2 minutes.</td></tr>
<tr><td>Quantitative ~40% · Analytical ~30% · Verbal ~30%</td><td>Maths is the biggest part, so it gets the most lessons here.</td></tr>
<tr><td>No calculator, phone or smartwatch</td><td>Every number in the paper is chosen to work out cleanly by hand.</td></tr>
<tr><td>Pass mark 50, your target 65+</td><td>You can miss 35 questions and still hit 65. You don’t need to be perfect.</td></tr>
<tr><td>Negative marking</td><td>Not mentioned in HEC’s notice. Check your roll number slip. If there is none, never leave a blank.</td></tr>
</table>

<h2>The two-pass strategy</h2>
<div class="box idea"><b class="t">The idea</b>All questions carry the same marks. An easy question is worth exactly as much as a monster puzzle. So collect all the easy marks first.</div>
<div class="box steps"><b class="t">Steps</b><ol>
<li><b>Pass 1 (about 80 minutes):</b> go through all 100 in order. If you can do it in about a minute, do it. If not, note its number on your rough paper and move on.</li>
<li><b>The 90-second rule:</b> stuck for 90 seconds and not close? Stop. Note it. Move on. This one habit saves more marks than any formula.</li>
<li><b>Pass 2 (about 35 minutes):</b> go back to the noted questions with a calm mind.</li>
<li><b>Last 5 minutes:</b> if there is no negative marking, fill every blank. A guess still has a 1-in-4 chance.</li>
</ol></div>

<h2>Smart guessing</h2>
<p>Before guessing, cross out options that can’t be right. Going from 4 options to 2 doubles your chance.</p>
<ul>
<li>Too big or too small (a percentage above 100 when it can’t be; a negative length).</li>
<li>Wrong last digit (37 × 43 must end in 1, because 7 × 3 = 21).</li>
<li>In verbal questions, options that don’t fit the grammar of the sentence.</li>
</ul>
<div class="box trap"><b class="t">Trap</b>The most common way people fail HAT is not lack of knowledge. It is spending 6 minutes on one puzzle, then rushing the last 20 easy questions. Use the 90-second rule.</div>`
    },
    {
      id: "mental",
      title: "Maths without a calculator",
      intro: "These tricks turn long sums into short ones. Learn them once and every quant question gets faster.",
      html: `
<h2>1. Fractions and percentages to know by heart</h2>
<table>
<tr><th>Fraction</th><th>%</th><th>Fraction</th><th>%</th><th>Fraction</th><th>%</th></tr>
<tr><td>1/2</td><td>50%</td><td>1/5</td><td>20%</td><td>1/8</td><td>12.5%</td></tr>
<tr><td>1/3</td><td>33.3%</td><td>2/5</td><td>40%</td><td>3/8</td><td>37.5%</td></tr>
<tr><td>2/3</td><td>66.7%</td><td>1/6</td><td>16.7%</td><td>5/8</td><td>62.5%</td></tr>
<tr><td>1/4</td><td>25%</td><td>1/10</td><td>10%</td><td>1/20</td><td>5%</td></tr>
<tr><td>3/4</td><td>75%</td><td>1/25</td><td>4%</td><td>1/50</td><td>2%</td></tr>
</table>
<div class="box ex"><b class="t">Worked example</b>What is 37.5% of 480?
<details><summary>Show solution</summary>37.5% = 3/8. Divide by 8: 480 ÷ 8 = 60. Multiply by 3: 60 × 3 = <b>180</b>. No long multiplication.</details></div>

<h2>2. Any percentage in two moves</h2>
<div class="box steps"><b class="t">Steps</b><ol>
<li>10% = move the decimal point one place left. 10% of 640 = 64.</li>
<li>1% = move it two places. 1% of 640 = 6.4.</li>
<li>Build what you need. 15% = 10% + 5% (5% is half of 10%). So 15% of 640 = 64 + 32 = 96.</li>
<li><b>Swap trick:</b> x% of y = y% of x. 4% of 75 is hard; 75% of 4 is easy = 3.</li>
</ol></div>

<h2>3. Multiply fast</h2>
<ul>
<li><b>× 5:</b> × 10, then halve. 46 × 5 = 460 ÷ 2 = <b>230</b>.</li>
<li><b>× 25:</b> × 100, then ÷ 4. 36 × 25 = 3600 ÷ 4 = <b>900</b>.</li>
<li><b>× 9:</b> × 10, then subtract the number. 47 × 9 = 470 − 47 = <b>423</b>.</li>
<li><b>× 11 (two digits):</b> put the sum of the digits in the middle. 53 × 11 → 5 | 8 | 3 = <b>583</b>. If the sum is 10+, carry 1: 78 × 11 → 7 | 15 | 8 → <b>858</b>.</li>
<li><b>Split:</b> 23 × 14 = 23 × 10 + 23 × 4 = 230 + 92 = <b>322</b>.</li>
<li><b>Round up then fix:</b> 49 × 6 = 50 × 6 − 6 = <b>294</b>.</li>
</ul>

<h2>4. Squares and cubes to memorise</h2>
<table>
<tr><th>n</th><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td><td>20</td><td>25</td></tr>
<tr><th>n²</th><td>121</td><td>144</td><td>169</td><td>196</td><td>225</td><td>256</td><td>289</td><td>324</td><td>361</td><td>400</td><td>625</td></tr>
</table>
<table>
<tr><th>n</th><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
<tr><th>n³</th><td>8</td><td>27</td><td>64</td><td>125</td><td>216</td><td>343</td><td>512</td><td>729</td><td>1000</td></tr>
</table>
<p><b>Squares ending in 5:</b> first digit × (first digit + 1), then write 25. 35² → 3 × 4 = 12 → <b>1225</b>. 65² → 6 × 7 = 42 → <b>4225</b>.</p>

<h2>5. Divide and cancel</h2>
<div class="box steps"><b class="t">Steps</b><ol>
<li><b>Cancel before multiplying.</b> (36 × 15) ÷ 45 → 36 and 45 share 9 → (4 × 15) ÷ 5 = 60 ÷ 5 = <b>12</b>.</li>
<li><b>÷ 5:</b> double, then ÷ 10. 135 ÷ 5 = 270 ÷ 10 = 27.</li>
<li><b>÷ 25:</b> × 4, then ÷ 100. 350 ÷ 25 = 1400 ÷ 100 = 14.</li>
<li><b>Divisible by 3 or 9?</b> Add the digits. 471 → 4 + 7 + 1 = 12 → divisible by 3, not by 9.</li>
<li><b>Divisible by 4?</b> Look at the last two digits. 316 → 16 ÷ 4 = 4 ✓.</li>
</ol></div>

<h2>6. Estimate and check</h2>
<ul>
<li><b>Round, then choose the closest option.</b> 198 × 51 ≈ 200 × 50 = 10,000. Pick the option nearest 10,000.</li>
<li><b>Last digit:</b> the last digit of a product comes only from the last digits. 37 × 43 ends in 1.</li>
<li><b>Plug in the options:</b> if a question gives an equation, try each option in it. Often faster than algebra.</li>
</ul>
<div class="box trap"><b class="t">Trap</b>Don’t do exact long multiplication when the options are far apart. Estimate, pick, move on.</div>`,
      quiz: [
        { q: "What is 15% of 260?", o: ["26", "39", "52", "45"], a: 1, e: "10% = 26, 5% = 13, so 15% = 26 + 13 = 39." },
        { q: "What is 62.5% of 96?", o: ["54", "58", "60", "64"], a: 2, e: "62.5% = 5/8. 96 ÷ 8 = 12, × 5 = 60." },
        { q: "72 × 25 = ?", o: ["1,600", "1,750", "1,800", "1,850"], a: 2, e: "72 × 100 = 7,200, ÷ 4 = 1,800." },
        { q: "64 × 11 = ?", o: ["604", "704", "714", "640"], a: 1, e: "6 | 6+4 | 4 → 6 | 10 | 4 → carry 1 → 704." },
        { q: "45² = ?", o: ["1,625", "2,025", "2,045", "1,825"], a: 1, e: "4 × 5 = 20, then 25 → 2,025." },
        { q: "(48 × 35) ÷ 42 = ?", o: ["36", "40", "42", "45"], a: 1, e: "48 ÷ 6 = 8 and 42 ÷ 6 = 7 → (8 × 35) ÷ 7. Then 35 ÷ 7 = 5 → 8 × 5 = 40." },
        { q: "8% of 25 = ?", o: ["0.2", "2", "20", "3.2"], a: 1, e: "Swap: 25% of 8 = 2." },
        { q: "Which number is divisible by 9?", o: ["1,234", "2,457", "3,331", "4,021"], a: 1, e: "Digit sum of 2457 = 2 + 4 + 5 + 7 = 18, which divides by 9." }
      ]
    }
  ]
});
