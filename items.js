// items.js

// 商店道具清單：將數據從主程式抽離，方便調整數值
const shopItems = [
    { 
        id: 'health', 
        name: 'Extra Life', 
        cost: 100, 
        type: 'health', 
        effect: 1, 
        description: '獲得一條額外生命' 
    },
    { 
        id: 'bullet_count', 
        name: 'Bullet Upgrade', 
        cost: 150, 
        type: 'bullet_count', 
        effect: 1, 
        description: '增加子彈數量' 
    },
    { 
        id: 'invincibility', 
        name: 'Temporary Invincibility', 
        cost: 200, 
        type: 'invincibility', 
        effect: 5, 
        description: '5秒無敵' 
    },
    { 
        id: 'score_multiplier_boost', 
        name: 'Score Multiplier Boost', 
        cost: 120, 
        type: 'score_multiplier_boost', 
        effect: 10, 
        description: '10秒分數加倍' 
    }
];

// 執行購買邏輯
function buyShopItem(itemName) {
    const item = shopItems.find(i => i.name === itemName);
    if (!item) return;

    if (score >= item.cost) {
        score -= item.cost;
        updateScoreDisplay(); // 呼叫 game.js 中的更新 UI
        if (shopPurchaseSound) {
            shopPurchaseSound.currentTime = 0;
            shopPurchaseSound.play().catch(() => {});
        }

        // 根據類型套用效果
        switch (item.type) {
            case 'health':
                player.health = Math.min(player.maxHealth, player.health + item.effect);
                break;
            case 'bullet_count':
                bulletCount += item.effect;
                break;
            case 'invincibility':
                invincibilityTimer = item.effect;
                isInvincible = true;
                break;
            case 'score_multiplier_boost':
                scoreMultiplier = 2;
                scoreMultiplierTimer = item.effect;
                break;
        }
        console.log(`${itemName} 購買成功！`);
        populateShopItems(); // 刷新商店介面
    } else {
        console.log(`分數不足！還差 ${item.cost - score} 分`);
    }
}
// --- Shop Functions ---

function openShop() {
    if (gameState === 'PLAYING' || gameState === 'PAUSED') {
        gameState = 'SHOP';
        cancelAnimationFrame(animationFrameId);
        updateOverlay(); // This will now show the shop overlay
    }
}

function closeShop() {
    if (gameState === 'SHOP') {
        gameState = 'PAUSED'; // Return to paused state after closing shop
        updateOverlay(); // Show paused overlay
    }
}
/**
function openShop() {
    // 檢查分數是否足夠進入商店 (假設進入門檻是 100 分，或單純檢查是否 > 0)
    const entryFee = 100; // 你可以自定義進入商店的門檻

    if (score < entryFee) {
        alert(`分數不足！你需要至少 ${entryFee} 分才能進入商店。`);
        return; // 分數不夠，直接結束函式，不顯示商店
    }

    // 分數足夠，進入商店邏輯
    if (gameState === 'PLAYING') {
        togglePause(); // 先暫停遊戲
    }
    
    gameState = 'SHOP';
    shopOverlay.classList.remove('hidden');
    shopOverlay.style.display = 'flex'; // 確保顯示
    populateShop(); // 載入道具
}
*/
function closeShop() {
    gameState = 'PAUSED'; // 關閉後回到暫停狀態（主畫面視角）
    shopOverlay.classList.add('hidden');
    shopOverlay.style.display = 'none';
    
    // 顯示遊戲主選單畫面
    updateOverlay(); 
}
function buyShopItem(itemName) {
    const item = shopItems.find(i => i.name === itemName);
    if (!item) {
        console.error('Item not found:', itemName);
        return;
    }

    if (score >= item.cost) {
        score -= item.cost;
        updateScoreDisplay(); // Update score display immediately
        shopPurchaseSound.currentTime = 0;
        shopPurchaseSound.play().catch(e => console.log("Shop purchase sound failed", e));

        switch (item.type) {
            case 'health':
                player.health = Math.min(player.maxHealth, player.health + item.effect);
                break;
            case 'bullet_count':
                bulletCount += item.effect;
                break;
            case 'invincibility':
                invincibilityTimer = item.effect;
                isInvincible = true;
                break;
            case 'score_multiplier_boost':
                scoreMultiplier = 2; // Assuming a fixed multiplier for now
                scoreMultiplierTimer = item.effect;
                break;
        }
        // Optionally, provide feedback to the player that the item was bought
        console.log(`${itemName} purchased!`);
    } else {
        // Optionally, provide feedback that player doesn't have enough score
        console.log(`Not enough score for ${itemName}. Need ${item.cost - score} more.`);
    }
}
