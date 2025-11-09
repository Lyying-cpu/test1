// 旅行笔记数据管理
let notes = [];
let currentNoteId = null;
let currentFilter = 'all';

// 从本地存储加载笔记
function loadNotes() {
    const stored = localStorage.getItem('travelNotes');
    if (stored) {
        notes = JSON.parse(stored);
    } else {
        // 示例数据
        notes = [
            {
                id: 1,
                title: '东京樱花季之旅',
                location: '日本东京',
                date: '2024-03-15',
                content: '今天是在东京的第三天，终于看到了盛开的樱花！上野公园的樱花树下，人们铺着野餐垫在赏花。我买了樱花限定的星巴克杯，还尝试了当地的樱花和果子，甜而不腻。\n\n傍晚去了浅草寺，夕阳下的五重塔特别美。在仲见世商店街买了好多手信，妈妈一定会喜欢的。\n\nTips: 记得提前预订餐厅，尤其是热门的寿司店！',
                tags: ['樱花', '美食', '景点'],
                isPublic: true,
                createdAt: '2024-03-15T10:30:00'
            },
            {
                id: 2,
                title: '巴厘岛冲浪初体验',
                location: '印度尼西亚巴厘岛',
                date: '2024-02-20',
                content: '第一次尝试冲浪，虽然摔了无数次，但站在冲浪板上的那一刻真的太爽了！教练Wayan非常耐心，一直在鼓励我。\n\n下午去了乌布的稻田，绿油油的梯田真的太美了。在稻田边的咖啡馆坐了一下午，点了杯著名的猫屎咖啡。\n\n晚上在库塔海滩看日落，天空是橙红色的，海浪拍打着岸边，这一刻觉得所有的疲惫都值得了。',
                tags: ['冲浪', '海滩', '日落'],
                isPublic: true,
                createdAt: '2024-02-20T18:45:00'
            },
            {
                id: 3,
                title: '成都美食暴走',
                location: '中国成都',
                date: '2024-01-10',
                content: '作为一个吃货，成都简直就是天堂！从早上的红油抄手开始，中午的火锅，下午的钵钵鸡，晚上的串串香，夜宵的烤脑花...每一餐都是惊喜。\n\n宽窄巷子虽然商业化了，但依然值得逛逛。在井巷子的茶馆坐了会儿，看师傅表演长嘴壶倒茶，太精彩了！\n\n明天计划去熊猫基地，期待看到可爱的国宝们！',
                tags: ['美食', '火锅', '熊猫'],
                isPublic: false,
                createdAt: '2024-01-10T21:00:00'
            }
        ];
        saveNotes();
    }
    renderNotes();
}

// 保存笔记到本地存储
function saveNotes() {
    localStorage.setItem('travelNotes', JSON.stringify(notes));
}

// 渲染笔记列表
function renderNotes() {
    const grid = document.getElementById('notesGrid');
    const emptyState = document.getElementById('emptyState');
    
    // 筛选笔记
    let filteredNotes = notes;
    if (currentFilter === 'public') {
        filteredNotes = notes.filter(note => note.isPublic);
    } else if (currentFilter === 'private') {
        filteredNotes = notes.filter(note => !note.isPublic);
    }
    
    // 按日期降序排序
    filteredNotes.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    if (filteredNotes.length === 0) {
        grid.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }
    
    grid.style.display = 'grid';
    emptyState.style.display = 'none';
    
    grid.innerHTML = filteredNotes.map(note => {
        const preview = note.content.substring(0, 120) + (note.content.length > 120 ? '...' : '');
        const formattedDate = new Date(note.date).toLocaleDateString('zh-CN', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        
        return `
            <div class="note-card" onclick="viewNote(${note.id})" style="
                background: white;
                border-radius: 1rem;
                padding: 1.5rem;
                box-shadow: var(--shadow-md);
                cursor: pointer;
                transition: all 0.3s ease;
                opacity: 0;
                transform: translateY(20px);
                animation: fadeInUp 0.5s ease forwards;
            ">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                    <h3 style="font-size: 1.3rem; font-weight: 700; color: var(--text-dark); flex: 1; line-height: 1.4;">
                        ${note.title}
                    </h3>
                    <span style="
                        background: ${note.isPublic ? 'var(--gradient-3)' : '#e5e7eb'};
                        color: ${note.isPublic ? 'white' : 'var(--text-dark)'};
                        padding: 0.25rem 0.75rem;
                        border-radius: 1rem;
                        font-size: 0.75rem;
                        font-weight: 600;
                        white-space: nowrap;
                        margin-left: 0.5rem;
                    ">
                        ${note.isPublic ? '🌍 公开' : '🔒 私密'}
                    </span>
                </div>
                
                ${note.location ? `
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.75rem; color: var(--text-light); font-size: 0.9rem;">
                        <span>📍</span>
                        <span>${note.location}</span>
                    </div>
                ` : ''}
                
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; color: var(--text-light); font-size: 0.85rem;">
                    <span>📅</span>
                    <span>${formattedDate}</span>
                </div>
                
                <p style="color: var(--text-light); line-height: 1.6; margin-bottom: 1rem; font-size: 0.95rem;">
                    ${preview}
                </p>
                
                ${note.tags && note.tags.length > 0 ? `
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                        ${note.tags.map(tag => `
                            <span style="
                                background: var(--bg-light);
                                color: var(--primary-color);
                                padding: 0.25rem 0.75rem;
                                border-radius: 0.5rem;
                                font-size: 0.8rem;
                                font-weight: 500;
                            ">
                                #${tag}
                            </span>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');
    
    // 添加卡片悬停效果
    const cards = document.querySelectorAll('.note-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = 'var(--shadow-xl)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'var(--shadow-md)';
        });
    });
}

// 打开新建笔记模态框
function openNoteModal() {
    currentNoteId = null;
    document.getElementById('modalTitle').textContent = '写新笔记';
    document.getElementById('noteForm').reset();
    document.getElementById('noteDate').valueAsDate = new Date();
    document.getElementById('noteModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// 关闭新建笔记模态框
function closeNoteModal() {
    document.getElementById('noteModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// 保存笔记
function saveNote(event) {
    event.preventDefault();
    
    const title = document.getElementById('noteTitle').value;
    const location = document.getElementById('noteLocation').value;
    const date = document.getElementById('noteDate').value;
    const content = document.getElementById('noteContent').value;
    const tagsInput = document.getElementById('noteTags').value;
    const isPublic = document.getElementById('notePublic').checked;
    
    const tags = tagsInput ? tagsInput.split(',').map(tag => tag.trim()).filter(tag => tag) : [];
    
    if (currentNoteId) {
        // 编辑现有笔记
        const note = notes.find(n => n.id === currentNoteId);
        if (note) {
            note.title = title;
            note.location = location;
            note.date = date;
            note.content = content;
            note.tags = tags;
            note.isPublic = isPublic;
        }
    } else {
        // 创建新笔记
        const newNote = {
            id: Date.now(),
            title,
            location,
            date,
            content,
            tags,
            isPublic,
            createdAt: new Date().toISOString()
        };
        notes.push(newNote);
    }
    
    saveNotes();
    renderNotes();
    closeNoteModal();
    
    // 显示成功提示
    showToast(currentNoteId ? '笔记已更新！' : '笔记已保存！');
}

// 查看笔记详情
function viewNote(id) {
    const note = notes.find(n => n.id === id);
    if (!note) return;
    
    currentNoteId = id;
    
    document.getElementById('viewTitle').textContent = note.title;
    
    const formattedDate = new Date(note.date).toLocaleDateString('zh-CN', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    document.getElementById('viewMeta').innerHTML = `
        ${note.location ? `<span>📍 ${note.location}</span>` : ''}
        <span>📅 ${formattedDate}</span>
        <span>${note.isPublic ? '🌍 公开' : '🔒 私密'}</span>
    `;
    
    if (note.tags && note.tags.length > 0) {
        document.getElementById('viewTags').innerHTML = note.tags.map(tag => `
            <span style="
                background: var(--bg-light);
                color: var(--primary-color);
                padding: 0.4rem 1rem;
                border-radius: 0.5rem;
                font-size: 0.9rem;
                font-weight: 500;
            ">
                #${tag}
            </span>
        `).join('');
    } else {
        document.getElementById('viewTags').innerHTML = '';
    }
    
    document.getElementById('viewContent').textContent = note.content;
    
    document.getElementById('viewModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// 关闭查看模态框
function closeViewModal() {
    document.getElementById('viewModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// 编辑笔记
function editNote() {
    const note = notes.find(n => n.id === currentNoteId);
    if (!note) return;
    
    document.getElementById('modalTitle').textContent = '编辑笔记';
    document.getElementById('noteTitle').value = note.title;
    document.getElementById('noteLocation').value = note.location || '';
    document.getElementById('noteDate').value = note.date;
    document.getElementById('noteContent').value = note.content;
    document.getElementById('noteTags').value = note.tags ? note.tags.join(', ') : '';
    document.getElementById('notePublic').checked = note.isPublic;
    
    closeViewModal();
    document.getElementById('noteModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// 删除笔记
function deleteNote() {
    if (confirm('确定要删除这篇笔记吗？此操作无法撤销。')) {
        notes = notes.filter(n => n.id !== currentNoteId);
        saveNotes();
        renderNotes();
        closeViewModal();
        showToast('笔记已删除');
    }
}

// 筛选笔记
function filterNotes(filter) {
    currentFilter = filter;
    renderNotes();
    
    // 更新按钮状态
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-filter') === filter) {
            btn.classList.add('active');
        }
    });
}

// 显示提示消息
function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
        background: var(--text-dark);
        color: white;
        padding: 1rem 2rem;
        border-radius: 0.5rem;
        box-shadow: var(--shadow-xl);
        z-index: 10000;
        animation: slideUp 0.3s ease;
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideDown {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
    }
    
    .modal {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(5px);
        z-index: 2000;
        align-items: center;
        justify-content: center;
        padding: 2rem;
        animation: fadeIn 0.3s ease;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    .modal-content {
        background: white;
        border-radius: 1rem;
        padding: 2rem;
        width: 100%;
        animation: scaleIn 0.3s ease;
    }
    
    @keyframes scaleIn {
        from {
            opacity: 0;
            transform: scale(0.9);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    
    .filter-btn {
        background: white;
        color: var(--text-dark);
        padding: 0.6rem 1.2rem;
        border: 2px solid #e5e7eb;
        border-radius: 0.5rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .filter-btn:hover {
        border-color: var(--primary-color);
        color: var(--primary-color);
    }
    
    .filter-btn.active {
        background: var(--primary-color);
        color: white;
        border-color: var(--primary-color);
    }
    
    input:focus, textarea:focus {
        outline: none;
        border-color: var(--primary-color) !important;
    }
    
    @media (max-width: 768px) {
        #notesGrid {
            grid-template-columns: 1fr !important;
        }
    }
`;
document.head.appendChild(style);

// 事件监听
document.addEventListener('DOMContentLoaded', () => {
    loadNotes();
    
    // 筛选按钮事件
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            filterNotes(this.getAttribute('data-filter'));
        });
    });
    
    // 模态框外部点击关闭
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    });
    
    // ESC键关闭模态框
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeNoteModal();
            closeViewModal();
        }
    });
});

console.log('📝 旅行笔记模块已加载');
