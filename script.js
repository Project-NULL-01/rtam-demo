/* ===============================================
   Rtam (ルタ) — Premium Demo Site Script
   Features: Loading, Scroll Reveal, Diagnosis Game,
             Chat Bot, Menu Tabs, Navigation
   =============================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ===== LOADING SCREEN =====
    const loadingScreen = document.getElementById('loading-screen');
    const loadingBarFill = document.getElementById('loadingBarFill');
    let loadProgress = 0;

    const loadInterval = setInterval(() => {
        loadProgress += Math.random() * 15 + 5;
        if (loadProgress >= 100) {
            loadProgress = 100;
            clearInterval(loadInterval);
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                document.body.style.overflow = '';
                initRevealAnimations();
            }, 400);
        }
        loadingBarFill.style.width = loadProgress + '%';
    }, 150);

    document.body.style.overflow = 'hidden';

    // ===== NAVIGATION =====
    const nav = document.getElementById('mainNav');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    // Scroll state
    let lastScrollY = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Nav background
        if (scrollY > 60) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Floating CTA
        const floatingCta = document.getElementById('floatingCta');
        if (scrollY > window.innerHeight * 0.7) {
            floatingCta.classList.add('visible');
        } else {
            floatingCta.classList.remove('visible');
        }

        lastScrollY = scrollY;
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // ===== SCROLL REVEAL =====
    function initRevealAnimations() {
        const reveals = document.querySelectorAll('.reveal');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 80);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        reveals.forEach(el => observer.observe(el));

        // Counter animation for numbers
        const numberObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.dataset.target);
                    const duration = 2000;
                    const start = performance.now();

                    function animate(now) {
                        const elapsed = now - start;
                        const progress = Math.min(elapsed / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        el.textContent = Math.floor(target * eased).toLocaleString();
                        if (progress < 1) requestAnimationFrame(animate);
                    }

                    requestAnimationFrame(animate);
                    numberObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.number-value').forEach(el => numberObserver.observe(el));
    }

    // ===== MENU TABS =====
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuCategories = document.querySelectorAll('.menu-category');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.dataset.category;

            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            menuCategories.forEach(cat => {
                cat.classList.remove('active');
                if (cat.dataset.category === category) {
                    cat.classList.add('active');
                    // Re-trigger reveal for items
                    cat.querySelectorAll('.menu-item').forEach((item, i) => {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(15px)';
                        setTimeout(() => {
                            item.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, i * 80);
                    });
                }
            });
        });
    });

    // ===== DIAGNOSIS GAME =====
    const diagnosisData = {
        types: {
            warming: {
                badge: '🔥',
                type: '温活タイプ',
                desc: '身体の芯が冷えやすく、巡りが滞りがちなあなた。温めながら巡りを改善することで、内側からポカポカと健やかな状態へ導きます。',
                oils: [
                    { icon: '🫚', name: 'ジンジャー' },
                    { icon: '🍊', name: 'スイートオレンジ' },
                    { icon: '🌿', name: 'ローズマリー' }
                ],
                course: '温活＆冷え性改善コース（70min / ¥9,900）'
            },
            detox: {
                badge: '✨',
                type: 'デトックスタイプ',
                desc: '老廃物が溜まりやすく、むくみやセルライトが気になるあなた。リンパの流れを促進し、身体の内側からスッキリ軽やかに整えます。',
                oils: [
                    { icon: '🍋', name: 'グレープフルーツ' },
                    { icon: '🌲', name: 'ジュニパーベリー' },
                    { icon: '🍃', name: 'サイプレス' }
                ],
                course: 'むくみ・セルライト改善コース（80min / ¥11,000）'
            },
            healing: {
                badge: '🕊️',
                type: 'ヒーリングタイプ',
                desc: 'ストレスや緊張が蓄積しやすいあなた。心身の深いリラクゼーションを通じて、自律神経を整え、穏やかで満ちた状態へ導きます。',
                oils: [
                    { icon: '💜', name: 'ラベンダー' },
                    { icon: '🌸', name: 'イランイラン' },
                    { icon: '🪵', name: 'サンダルウッド' }
                ],
                course: 'ディープリラクゼーション（60min / ¥8,800）'
            },
            revitalize: {
                badge: '🌹',
                type: 'リバイタライズタイプ',
                desc: '心身のエネルギーが不足しがちなあなた。活力を取り戻しながら、美しさも同時にケア。内側から輝くような生命力を引き出します。',
                oils: [
                    { icon: '🌹', name: 'ローズ' },
                    { icon: '🍊', name: 'ベルガモット' },
                    { icon: '🌿', name: 'ゼラニウム' }
                ],
                course: 'オーダーメイドオイルマッサージ（90min / ¥13,500）'
            }
        }
    };

    const answers = {};
    let currentScreen = 'diagnosisStart';

    // Start button
    document.getElementById('diagnosisStartBtn').addEventListener('click', () => {
        showScreen('diagnosisQ1');
    });

    // Option buttons
    document.querySelectorAll('.diagnosis-option').forEach(btn => {
        btn.addEventListener('click', () => {
            const q = btn.dataset.q;
            const value = btn.dataset.value;
            answers[q] = value;

            // Visual feedback
            const parent = btn.closest('.diagnosis-options');
            parent.querySelectorAll('.diagnosis-option').forEach(o => o.classList.remove('selected'));
            btn.classList.add('selected');

            // Advance to next
            setTimeout(() => {
                if (q === '1') showScreen('diagnosisQ2');
                else if (q === '2') showScreen('diagnosisQ3');
                else if (q === '3') {
                    showScreen('diagnosisAnalyzing');
                    setTimeout(() => {
                        showResult();
                    }, 2500);
                }
            }, 500);
        });
    });

    // Retry
    document.getElementById('diagnosisRetry').addEventListener('click', () => {
        Object.keys(answers).forEach(k => delete answers[k]);
        document.querySelectorAll('.diagnosis-option').forEach(o => o.classList.remove('selected'));
        showScreen('diagnosisStart');
    });

    function showScreen(id) {
        document.querySelectorAll('.diagnosis-screen').forEach(s => s.classList.remove('active'));
        const target = document.getElementById(id);
        target.classList.add('active');
        currentScreen = id;
    }

    function showResult() {
        // Determine type based on answers
        const scores = { warming: 0, detox: 0, healing: 0, revitalize: 0 };

        // Q1 scoring
        switch (answers['1']) {
            case 'fatigue': scores.revitalize += 3; scores.warming += 1; break;
            case 'swelling': scores.detox += 3; scores.warming += 1; break;
            case 'cold': scores.warming += 3; scores.healing += 1; break;
            case 'stress': scores.healing += 3; scores.revitalize += 1; break;
        }

        // Q2 scoring
        switch (answers['2']) {
            case 'desk': scores.detox += 2; scores.revitalize += 1; break;
            case 'standing': scores.detox += 2; scores.warming += 1; break;
            case 'irregular': scores.healing += 2; scores.warming += 1; break;
            case 'active': scores.revitalize += 2; scores.detox += 1; break;
        }

        // Q3 scoring
        switch (answers['3']) {
            case 'deep': scores.revitalize += 2; scores.warming += 1; break;
            case 'detox': scores.detox += 3; break;
            case 'heal': scores.healing += 3; break;
            case 'beauty': scores.revitalize += 2; scores.detox += 1; break;
        }

        // Find highest
        let maxType = 'healing';
        let maxScore = 0;
        Object.keys(scores).forEach(type => {
            if (scores[type] > maxScore) {
                maxScore = scores[type];
                maxType = type;
            }
        });

        const result = diagnosisData.types[maxType];

        // Populate result
        document.getElementById('resultBadge').textContent = result.badge;
        document.getElementById('resultType').textContent = result.type;
        document.getElementById('resultDesc').textContent = result.desc;
        document.getElementById('resultCourseName').textContent = result.course;

        // Oils
        const oilsContainer = document.getElementById('resultOils');
        oilsContainer.innerHTML = '';
        result.oils.forEach(oil => {
            const div = document.createElement('div');
            div.className = 'diagnosis-oil';
            div.innerHTML = `
                <span class="diagnosis-oil-icon">${oil.icon}</span>
                <span class="diagnosis-oil-name">${oil.name}</span>
            `;
            oilsContainer.appendChild(div);
        });

        showScreen('diagnosisResult');

        // Connect coupon to reservation form (use onclick to avoid duplicate listeners on retry)
        const couponReserveBtn = document.getElementById('couponReserveBtn');
        if (couponReserveBtn) {
            couponReserveBtn.onclick = () => {
                setTimeout(() => {
                    const couponInput = document.getElementById('resCoupon');
                    if (couponInput) {
                        couponInput.value = 'RTAM-AROMA-2026';
                        couponInput.style.borderColor = '#c9a96e';
                        couponInput.style.boxShadow = '0 0 0 3px rgba(201, 169, 110, 0.15)';
                    }
                }, 600);
            };
        }
    }

    // ===== CHAT WIDGET =====
    const chatWidget = document.getElementById('chatWidget');
    const chatToggle = document.getElementById('chatToggle');
    const chatCloseBtn = document.getElementById('chatCloseBtn');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatMessages = document.getElementById('chatMessages');
    const chatQuickReplies = document.getElementById('chatQuickReplies');

    // AI responses database
    const botResponses = {
        '予約の空き状況を知りたい': {
            text: '今週の空き状況をお調べしますね 📅\n\n本日〜今週末は以下のお時間が空いております：\n• 4/16（水）18:00〜 / 20:00〜\n• 4/17（木）15:00〜 / 19:00〜\n• 4/18（金）17:00〜\n• 4/19（土）11:00〜 / 14:00〜\n\nご希望のお日にちはございますか？',
            followUp: '上記以外の日程も含め、お気軽にご相談ください。'
        },
        'メニューについて相談したい': {
            text: 'メニュー選びのお手伝いをいたします 💆‍♀️\n\n初めての方には、まず「オーダーメイドオイルマッサージ（90min / ¥13,500）」がおすすめです。当日の体調に合わせてオイルをブレンドいたします。\n\nお身体のお悩みをお聞かせいただければ、最適なコースをご提案できます！',
            followUp: null
        },
        '初めてなのですが…': {
            text: 'はじめまして！ご興味をお持ちいただきありがとうございます 🌿\n\nRtamは完全貸切のプライベートサロンなので、他のお客様を気にせず、ゆったりとお過ごしいただけます。\n\n初めての方へのポイント：\n✓ カウンセリング込みの施術時間\n✓ お着替え・アフターティーもご用意\n✓ 夜23時まで営業\n\n上の「体質診断」も試してみてくださいね。初回クーポンがもらえますよ！',
            followUp: null
        }
    };

    const defaultResponses = [
        'ありがとうございます！オーナーセラピストが丁寧に対応いたしますので、ご安心ください 🌿',
        'ご質問ありがとうございます。こちらの件は確認いたしますので、少々お待ちくださいね 😊',
        'お気軽にご予約フォームからお問い合わせいただければ、詳細をお伝えできます。',
        'Rtamはお一人おひとりに合わせた施術がウリです。ぜひ一度体験してみてください ✨',
    ];

    // Toggle chat
    chatToggle.addEventListener('click', () => {
        chatWidget.classList.toggle('open');
        if (chatWidget.classList.contains('open')) {
            setTimeout(() => chatInput.focus(), 300);
        }
    });

    chatCloseBtn.addEventListener('click', () => {
        chatWidget.classList.remove('open');
    });

    // Quick replies
    chatQuickReplies.querySelectorAll('.chat-quick-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const reply = btn.dataset.reply;
            sendUserMessage(reply);
            chatQuickReplies.style.display = 'none';

            setTimeout(() => {
                const response = botResponses[reply];
                if (response) {
                    sendBotMessage(response.text);
                    if (response.followUp) {
                        setTimeout(() => sendBotMessage(response.followUp), 1200);
                    }
                }
            }, 800);
        });
    });

    // Send message
    function handleSend() {
        const text = chatInput.value.trim();
        if (!text) return;

        sendUserMessage(text);
        chatInput.value = '';

        setTimeout(() => {
            const randomResp = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
            sendBotMessage(randomResp);
        }, 300);
    }

    chatSend.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });

    function sendUserMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'chat-message user';
        msg.innerHTML = `
            <div class="chat-message-avatar">Y</div>
            <div class="chat-message-bubble"><p>${escapeHTML(text)}</p></div>
        `;
        chatMessages.appendChild(msg);
        scrollChatToBottom();
    }

    function sendBotMessage(text) {
        // Show typing indicator first
        const typing = document.createElement('div');
        typing.className = 'chat-typing';
        typing.innerHTML = `
            <div class="chat-message-avatar">R</div>
            <div class="chat-typing-dots"><span></span><span></span><span></span></div>
        `;
        chatMessages.appendChild(typing);
        scrollChatToBottom();

        setTimeout(() => {
            // Remove typing indicator
            if (typing.parentNode) typing.parentNode.removeChild(typing);

            // Show actual message
            const msg = document.createElement('div');
            msg.className = 'chat-message bot';
            msg.innerHTML = `
                <div class="chat-message-avatar">R</div>
                <div class="chat-message-bubble"><p>${text.replace(/\n/g, '<br>')}</p></div>
            `;
            msg.style.opacity = '0';
            msg.style.transform = 'translateY(10px)';
            chatMessages.appendChild(msg);

            requestAnimationFrame(() => {
                msg.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
                msg.style.opacity = '1';
                msg.style.transform = 'translateY(0)';
            });

            scrollChatToBottom();
        }, 800 + Math.random() * 600);
    }

    function scrollChatToBottom() {
        setTimeout(() => {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 50);
    }

    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // ===== RESERVATION FORM =====
    const reservationForm = document.getElementById('reservationForm');
    const reservationSubmit = document.getElementById('reservationSubmit');

    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simulate submission
        reservationSubmit.innerHTML = `
            <span>送信中...</span>
            <div style="width:20px;height:20px;border:2px solid rgba(12,10,9,0.3);border-top-color:rgba(12,10,9,0.9);border-radius:50%;animation:spin 0.8s linear infinite;"></div>
        `;
        reservationSubmit.disabled = true;

        setTimeout(() => {
            reservationSubmit.innerHTML = `
                <span>✓ 送信完了！ご予約ありがとうございます</span>
            `;
            reservationSubmit.style.background = '#27ae60';

            setTimeout(() => {
                reservationSubmit.innerHTML = `
                    <span>予約リクエストを送信</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                `;
                reservationSubmit.style.background = '';
                reservationSubmit.disabled = false;
                reservationForm.reset();
            }, 3000);
        }, 1500);
    });

    // Set min date to today
    const dateInput = document.getElementById('resDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }

    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = nav.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add spin animation for loading
    const spinStyle = document.createElement('style');
    spinStyle.textContent = '@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }';
    document.head.appendChild(spinStyle);
});
