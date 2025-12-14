document.addEventListener('DOMContentLoaded', function() {
    // 【重要】ここに、ステップ3-3で取得したウェブアプリのURLを貼り付ける！
    const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzhEWJMvXlj7o3hV9KbCD0IlAVJzikwMGHN1S_Qf8FeB1YPUeBoYRmhtYMCWOLNM2lL/exec';
    
    const moodSlider = document.getElementById('mood-slider');
    const currentFace = document.getElementById('current-face');
    const moodForm = document.getElementById('mood-form');
    const submitBtn = document.getElementById('submit-btn');
    
    const faceIcons = [
        '',      // 1から始める
        '😭',    // 1: 非常に悪い
        '😟',    // 2: 少し悪い
        '🙂',    // 3: 普通
        '😊',    // 4: 良い
        '😄'     // 5: 最高！
    ];
    
    // スライダーが動くたびにアイコンと送信ボタンを更新する関数
    function updateState() {
        const moodValue = parseInt(moodSlider.value, 10);
        currentFace.textContent = faceIcons[moodValue];
        currentFace.style.transform = 'scale(1.2)';
        setTimeout(() => {
            currentFace.style.transform = 'scale(1)';
        }, 100);

        // スライダーが動いた（値が選択された）ら送信ボタンを有効にする
        submitBtn.disabled = false;
        submitBtn.textContent = '送信する';
        submitBtn.style.backgroundColor = '#27ae60'; // 有効化の色
        submitBtn.style.cursor = 'pointer';
    }

    // フォーム送信時の処理（データ送信の核心部分！）
    moodForm.addEventListener('submit', async function(event) {
        event.preventDefault(); // フォームの通常の送信を防ぐ

        // 送信するデータを準備
        const dataToSend = {
            // ★★★ 【ここを修正！】名前のデータを追加 ★★★
            studentName: document.getElementById('student-name').value, 
            // ★★★ ---------------------------------- ★★★
            moodLevel: moodSlider.value,
            comment: document.getElementById('comment').value
        };

        submitBtn.disabled = true;
        submitBtn.textContent = '送信中...';
        
        try {
            // GASで公開したURLへデータを送信
            const response = await fetch(WEB_APP_URL, {
                method: 'POST',
                // URLエンコード形式でデータをGASに送信
                body: new URLSearchParams(dataToSend)
            });

            // 応答を確認
            const result = await response.json();

            if (result.result === 'success') {
                alert('送信が完了しました！ありがとうございました。');
                // 成功したらフォームをリセット
                moodForm.reset();
                moodSlider.value = 3; // スライダーを初期値に戻す
                updateState();
            } else {
                throw new Error('GAS側でエラーが発生しました');
            }
        } catch (error) {
            console.error('送信中にエラー:', error);
            alert('送信に失敗しました。先生に伝えてください。');
        }
        
        // 送信ボタンを元に戻す
        submitBtn.disabled = false;
        submitBtn.textContent = '送信する';
    });

    moodSlider.addEventListener('input', updateState);
    updateState(); // 初期設定
});