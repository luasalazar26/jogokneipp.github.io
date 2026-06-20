// Configurações do Jogo
let currentOrder = {};
let playerPizza = { dough: "", ingredients: [] };
let score = 0;
let timeLeft = 0;
let gameInterval;

// Banco de dados de ingredientes
const ingredientsData = {
    salgada: ["Molho Tomate", "Parmesão", "Muzzarela", "Calabreza", "Frango", "Ovo", "Catupiry", "Cebola"],
    doce: ["Chocolate Branco", "Chocolate Preto", "Granulado", "Balas Chocolate", "Coco Ralado"]
};

/**
 * Inicia uma nova rodada com um pedido aleatório
 */
function nextOrder() {
    const types = ["salgada", "doce"];
    const type = types[Math.floor(Math.random() * types.length)];
    const pool = ingredientsData[type];
    
    // Escolhe 2 ingredientes aleatórios além da base
    let selected = [];
    if(type === "salgada") {
        selected.push("Molho Tomate"); // Obrigatório
        selected.push(pool[Math.floor(Math.random() * (pool.length - 1)) + 1]);
    } else {
        selected.push(pool[Math.floor(Math.random() * pool.length)]);
    }

    currentOrder = { type: type, items: selected };
    timeLeft = 20; // 20 segundos para cada pizza
    
    updateUI();
    resetPizza();
}

/**
 * Atualiza a interface (texto do pedido e botões)
 */
function updateUI() {
    document.getElementById('order-text').innerText = 
        `Massa ${currentOrder.type.toUpperCase()} com: ${currentOrder.items.join(", ")}`;
    document.getElementById('score').innerText = score;
}

/**
 * Seleciona a massa e libera os botões de ingredientes
 */
function selectDough(type) {
    playerPizza.dough = type;
    const base = document.getElementById('pizza-base');
    base.className = type === 'salgada' ? 'massa-salgada' : 'massa-doce';
    
    // Gerar botões de ingredientes dinamicamente
    const list = document.getElementById('ingredients-list');
    list.innerHTML = "";
    ingredientsData[type].forEach(ing => {
        let btn = document.createElement("button");
        btn.innerText = ing;
        btn.onclick = () => addIngredient(ing);
        list.appendChild(btn);
    });
}

function addIngredient(ing) {
    if (!playerPizza.dough) return alert("Escolha a massa primeiro!");
    if (!playerPizza.ingredients.includes(ing)) {
        playerPizza.ingredients.push(ing);
        
        // Representação visual simples (uma camada colorida)
        let layer = document.createElement("div");
        layer.className = "ingredient-layer";
        layer.style.backgroundColor = `rgba(${Math.random()*255}, ${Math.random()*255}, 0, 0.3)`;
        document.getElementById('pizza-base').appendChild(layer);
    }
}

/**
 * Verifica se a pizza está correta
 */
function checkOrder() {
    const isCorrectType = playerPizza.dough === currentOrder.type;
    const hasAllIngredients = currentOrder.items.every(i => playerPizza.ingredients.includes(i));
    
    if (isCorrectType && hasAllIngredients) {
        alert("Perfeito! +100 pontos");
        score += 100;
    } else {
        alert("Pedido errado! Perdemos um cliente.");
        score -= 50;
    }
    nextOrder();
}

function resetPizza() {
    playerPizza = { dough: "", ingredients: [] };
    document.getElementById('pizza-base').innerHTML = "";
    document.getElementById('pizza-base').className = "empty";
    document.getElementById('ingredients-list').innerHTML = "";
}

// Timer simples
setInterval(() => {
    if (timeLeft > 0) {
        timeLeft--;
        document.getElementById('time-left').innerText = timeLeft;
        if (timeLeft === 0) {
            alert("Tempo esgotado!");
            nextOrder();
        }
    }
}, 1000);

// Inicia o jogo
nextOrder();