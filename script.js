document.addEventListener('DOMContentLoaded', () => {
    
    // 1. 「查看全部 / 收合」作品集切換
    const toggleBtn = document.getElementById('toggleMoreProjects');
    const extraProjects = document.querySelectorAll('.extra-project');
    let isExpanded = false;

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            isExpanded = !isExpanded;
            extraProjects.forEach(card => {
                card.classList.toggle('hidden', !isExpanded);
            });
            toggleBtn.innerHTML = isExpanded 
                ? '收合部分 <i class="fa-solid fa-arrow-up"></i>' 
                : '查看全部 <i class="fa-solid fa-arrow-right"></i>';
        });
    }

    // 2. 點擊作品卡片開啟詳細說明視窗
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('projectModal');
    const closeModal = document.querySelector('.close-modal');

    const modalTech = document.getElementById('modalTech');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalLink = document.getElementById('modalLink');

    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            modalTech.textContent = card.dataset.tech;
            modalTitle.textContent = card.dataset.title;
            modalDesc.textContent = card.dataset.desc;
            modalLink.href = card.dataset.link;
            modal.classList.add('active');
        });
    });

    // 關閉彈窗
    closeModal.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });

    // 3. 下載履歷提示
    const downloadBtn = document.getElementById('downloadResumeBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            // 準備好 PDF 履歷後，將下方註解打開即可直接開啟下載：
            // window.open('resume.pdf', '_blank');
            alert('請將您的履歷檔案命名為 resume.pdf 並放入網站資料夾即可下載！');
        });
    }
});
