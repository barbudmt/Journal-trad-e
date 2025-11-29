// ساده‌ترین نسخه app.js برای ثبت و نمایش تریدها
const tradeList = document.getElementById('trade-list');
const saveBtn = document.getElementById('saveBtn');
const pair = document.getElementById('pair');
const direction = document.getElementById('direction');
const entry = document.getElementById('entry');
const exit = document.getElementById('exit');
const notes = document.getElementById('notes');

let trades = JSON.parse(localStorage.getItem('trades') || '[]');

function renderTrades() {
    tradeList.innerHTML = '';
    trades.forEach((t, i) => {
        const div = document.createElement('div');
        div.className = 'trade-item';
        div.innerHTML = `<b>${t.pair} - ${t.direction}</b><div>نتیجه: ${t.result}</div><div>تاریخ: ${t.date}</div><button onclick='deleteTrade(${i})'>حذف</button>`;
        tradeList.appendChild(div);
    });
}

function deleteTrade(i) {
    trades.splice(i, 1);
    localStorage.setItem('trades', JSON.stringify(trades));
    renderTrades();
}

saveBtn.addEventListener('click', () => {
    const result = parseFloat(exit.value) - parseFloat(entry.value) || 0;
    trades.push({ pair: pair.value, direction: direction.value, entry: entry.value, exit: exit.value, notes: notes.value, result, date: new Date().toISOString().split('T')[0] });
    localStorage.setItem('trades', JSON.stringify(trades));
    pair.value = direction.value = entry.value = exit.value = notes.value = '';
    renderTrades();
});

renderTrades();