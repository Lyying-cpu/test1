// 预算计算器功能
function calculateBudget() {
    // 获取输入值
    const days = parseInt(document.getElementById('budgetDays').value) || 0;
    const people = parseInt(document.getElementById('budgetPeople').value) || 0;
    const transportation = parseFloat(document.getElementById('transportation').value) || 0;
    const accommodation = parseFloat(document.getElementById('accommodation').value) || 0;
    const food = parseFloat(document.getElementById('food').value) || 0;
    const attractions = parseFloat(document.getElementById('attractions').value) || 0;
    const localTransport = parseFloat(document.getElementById('localTransport').value) || 0;
    const shopping = parseFloat(document.getElementById('shopping').value) || 0;
    const others = parseFloat(document.getElementById('others').value) || 0;

    // 计算各项总费用
    const transportTotal = transportation * people;
    const accommodationTotal = accommodation * days;
    const foodTotal = food * people * days;
    const attractionsTotal = attractions * people;
    const localTransportTotal = localTransport * people * days;
    const shoppingTotal = shopping * people;
    const othersTotal = others * people;

    // 计算总预算
    const totalBudget = transportTotal + accommodationTotal + foodTotal + 
                       attractionsTotal + localTransportTotal + shoppingTotal + othersTotal;
    
    const perPersonBudget = totalBudget / people;

    // 更新显示
    document.getElementById('totalBudget').textContent = `¥${totalBudget.toLocaleString()}`;
    document.getElementById('perPersonBudget').textContent = `¥${perPersonBudget.toLocaleString()}`;
    
    document.getElementById('transportTotal').textContent = `¥${transportTotal.toLocaleString()}`;
    document.getElementById('accommodationTotal').textContent = `¥${accommodationTotal.toLocaleString()}`;
    document.getElementById('foodTotal').textContent = `¥${foodTotal.toLocaleString()}`;
    document.getElementById('attractionsTotal').textContent = `¥${attractionsTotal.toLocaleString()}`;
    document.getElementById('localTransportTotal').textContent = `¥${localTransportTotal.toLocaleString()}`;
    document.getElementById('shoppingTotal').textContent = `¥${shoppingTotal.toLocaleString()}`;
    document.getElementById('othersTotal').textContent = `¥${othersTotal.toLocaleString()}`;

    // 添加动画效果
    const totalElement = document.getElementById('totalBudget');
    totalElement.style.transform = 'scale(1.1)';
    setTimeout(() => {
        totalElement.style.transform = 'scale(1)';
    }, 300);
}

// 页面加载时自动计算一次
window.addEventListener('load', () => {
    if (document.getElementById('budgetDays')) {
        calculateBudget();
    }
});

// 监听输入变化自动更新
const budgetInputs = ['budgetDays', 'budgetPeople', 'transportation', 'accommodation', 
                     'food', 'attractions', 'localTransport', 'shopping', 'others'];

budgetInputs.forEach(id => {
    const element = document.getElementById(id);
    if (element) {
        element.addEventListener('input', calculateBudget);
    }
});
