// DOM要素の取得
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const emoticons = document.querySelectorAll('.emoticon');

// ハンバーガーメニューの機能
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // ボディのスクロールを制御
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// ハンバーガーメニューのクリックイベント
hamburger.addEventListener('click', toggleMobileMenu);

// ナビゲーションリンクのクリックでメニューを閉じる
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// スムーズスクロール機能
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const elementPosition = element.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
}

// ナビゲーションリンクのスムーズスクロール
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            smoothScroll(href);
        }
    });
});

// ヘッダーのスクロール効果
let lastScrollTop = 0;
const header = document.querySelector('.header');

function handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // スクロール方向の検出
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // 下にスクロール - ヘッダーを隠す
        header.style.transform = 'translateY(-100%)';
    } else {
        // 上にスクロール - ヘッダーを表示
        header.style.transform = 'translateY(0)';
    }
    
    // スクロール位置に応じてヘッダーの背景を変更
    if (scrollTop > 50) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollTop = scrollTop;
}

// スクロールイベントリスナー（パフォーマンス最適化）
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            handleScroll();
            ticking = false;
        });
        ticking = true;
    }
});

// 顔文字のインタラクティブ効果
emoticons.forEach(emoticon => {
    emoticon.addEventListener('click', function() {
        // クリック時のアニメーション
        this.style.transform = 'scale(1.3) rotate(360deg)';
        this.style.background = 'rgba(255, 255, 255, 0.4)';
        
        // 顔文字をクリップボードにコピー
        const emoticonText = this.textContent;
        navigator.clipboard.writeText(emoticonText).then(() => {
            // コピー成功の通知
            showNotification(`顔文字 "${emoticonText}" をコピーしました！`);
        }).catch(() => {
            // フォールバック: 選択してコピーを促す
            showNotification('顔文字を選択してCtrl+Cでコピーしてください');
        });
        
        // アニメーションをリセット
        setTimeout(() => {
            this.style.transform = '';
            this.style.background = '';
        }, 300);
    });
    
    // ホバー効果の強化
    emoticon.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    });
});

// 通知システム
function showNotification(message) {
    // 既存の通知を削除
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // 新しい通知を作成
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
        color: white;
        padding: 1rem 2rem;
        border-radius: 25px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        font-weight: 600;
        transform: translateX(400px);
        transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(notification);
    
    // アニメーションで表示
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // 3秒後に非表示
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// お問い合わせフォームの処理
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // フォームデータの取得
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // 簡単なバリデーション
    if (!name || !email || !message) {
        showNotification('すべてのフィールドを入力してください (╥﹏╥)');
        return;
    }
    
    // メールアドレスの簡単なバリデーション
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('有効なメールアドレスを入力してください (・_・;)');
        return;
    }
    
    // 送信ボタンの状態を変更
    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '送信中... (◕‿◕)';
    submitBtn.disabled = true;
    
    // 模擬的な送信処理（実際のプロジェクトでは実際のAPIを使用）
    setTimeout(() => {
        showNotification(`${name}さん、メッセージを受信しました！ (＾▽＾)`);
        
        // フォームをリセット
        this.reset();
        
        // ボタンを元に戻す
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // 成功アニメーション
        submitBtn.style.background = 'linear-gradient(45deg, #4ecdc4, #44a08d)';
        setTimeout(() => {
            submitBtn.style.background = '';
        }, 2000);
    }, 2000);
});

// フォーム入力フィールドのフォーカス効果
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
        this.parentElement.style.transition = 'transform 0.3s ease';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// スクロールアニメーション（Intersection Observer）
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// アニメーション対象要素の設定
function setupScrollAnimations() {
    const animateElements = document.querySelectorAll('.feature, .blog-article, .contact-form, .contact-info');
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// テーブル行のホバー効果強化
const tableRows = document.querySelectorAll('.emoticon-table tr, .usage-table tr');
tableRows.forEach(row => {
    row.addEventListener('mouseenter', function() {
        if (!this.querySelector('th')) { // ヘッダー行でない場合
            this.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            this.style.zIndex = '10';
        }
    });
    
    row.addEventListener('mouseleave', function() {
        this.style.transform = '';
        this.style.boxShadow = '';
        this.style.zIndex = '';
    });
});

// ソーシャルリンクのクリック効果
const socialLinks = document.querySelectorAll('.social-link');
socialLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // クリック効果
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
        
        // 模擬的なソーシャルメディア通知
        const platform = this.textContent.trim();
        showNotification(`${platform}ページは準備中です (◕‿◕)`);
    });
});

// キーボードナビゲーション
document.addEventListener('keydown', function(e) {
    // Escキーでモバイルメニューを閉じる
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        toggleMobileMenu();
    }
    
    // Ctrl+Kでトップにスクロール
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showNotification('トップに戻りました (＾▽＾)');
    }
});

// ページ読み込み完了時の初期化
document.addEventListener('DOMContentLoaded', function() {
    // スクロールアニメーションの設定
    setupScrollAnimations();
    
    // ウェルカムメッセージ
    setTimeout(() => {
        showNotification('アニメ顔文字の世界へようこそ！ (◕‿◕)');
    }, 1000);
    
    // パフォーマンス最適化: 画像の遅延読み込み（必要に応じて）
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
});

// ウィンドウリサイズ時の処理
window.addEventListener('resize', function() {
    // モバイルメニューが開いている場合、デスクトップサイズで閉じる
    if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// エラーハンドリング
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // 本番環境では適切なエラー報告システムを使用
});

// パフォーマンス監視（開発用）
if (window.performance && window.performance.mark) {
    window.performance.mark('script-loaded');
    
    window.addEventListener('load', function() {
        window.performance.mark('page-loaded');
        window.performance.measure('script-to-page-load', 'script-loaded', 'page-loaded');
        
        const measure = window.performance.getEntriesByName('script-to-page-load')[0];
        console.log(`Page load time: ${measure.duration.toFixed(2)}ms`);
    });
}
