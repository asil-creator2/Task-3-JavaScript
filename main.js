// ------------Task 2 js--------------//

// ask the user to enter the rate of (Productivity , Commitment , Teamwork)
let productivity = Number(prompt("Enter the rate of Productivity for the employee : (0/100)"));
let Commitment = Number(prompt("Enter the rate of Commitment for the employee : (0/100)"));
let Teamwork = Number(prompt("Enter the rate of Teamwork for the employee : (0/100)"));

// find the total rate
let total_rate = productivity + Commitment + Teamwork;

// find the average
let avg = Math.round(total_rate / 3);

// variable to store the answer of the condition
let answer = '';

// optional note to display under the rate
let note = '';

// varieble for the answer (good / medium / bad)
let answerClass = '';

// conditions to decide whether their rating is good or bad

if (productivity <= 50 || Commitment <= 50 || Teamwork <= 50 ){
    answer = 'راسب ❌';
    answerClass = 'rate-bad';
    note = 'راسب في ضعف في احد الجوانب';
}
else if (avg >= 90) {
    answer = 'ممتاز جدا 💎';
    answerClass = 'rate-good';
} else if (avg >= 75) {
    answer = 'جيد جدا 👍';
    answerClass = 'rate-good';
} else if (avg >= 60) {
    answer = 'مقبول 🙂';
    answerClass = 'rate-medium';
} else if (avg >= 50) {
    answer = 'ضعيف ⚠️';
    answerClass = 'rate-bad';
} else {
    answer = 'راسب ❌';
    answerClass = 'rate-bad';
}

// write everything on the website
document.write(`
        <div class = "hero">
            <div class = "title" >
                    <h1 class = "main-title" >نظام تقييم اداء الموظفين</h1>
                    <h3 class = "subtitle" >ادخل درجات الموظف للحصول على تقييم شامل</h3>
            </div>
            <div class="result-card">
                <div class="info-grid">
                    <div class="info-box"><div class="label">الانتاجية</div><div class="value">${productivity}</div></div>
                    <div class="info-box"><div class="label">الالتزام</div><div class="value">${Commitment}</div></div>
                    <div class="info-box"><div class="label">روح التعاون</div><div class="value">${Teamwork}</div></div>
                    <div class="info-box"><div class="label">المتوسط</div><div class="value">${avg}</div></div>
                </div>

                <div class="avg-bar">المتوسط العام — <span style="font-weight:900">${avg}</span></div>

                <div class="rate-bar rate-pill ${answerClass}">
                    <div class="rate-label">نتيجة التقييم</div>
                    <div class="rate-value">${answer}</div>
                    ${note ? `<div class="rate-note">${note}</div>` : ''}
                </div>
            </div>
        </div>
`);

// في ال style انا استخدمت githup copilot