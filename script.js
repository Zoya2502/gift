const story = {
  start: {
    text: "Ты открываешь дверь и видишь подарок!",
    choices: [{ text: "Открыть", next: "gift" }]
  },
  gift: {
    text: "С Днём Рождения, лучший друг!",
    choices: []
  }
};

function showScene(sceneKey) {
  const scene = story[sceneKey];
  document.getElementById('story-text').textContent = scene.text;
  
  const box = document.getElementById('choices-container');
  box.innerHTML = '';
  
  scene.choices.forEach(choice => {
    const btn = document.createElement('button');
    btn.textContent = choice.text;
    btn.onclick = () => showScene(choice.next);
    box.appendChild(btn);
  });
}

showScene('start');

