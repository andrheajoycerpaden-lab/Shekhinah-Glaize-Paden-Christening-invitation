(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pinks = ['#ec86a6', '#f8b4c9', '#ffc2d6', '#f3a0bb', '#ffffff'];

  // FLOATING HEARTS AND BUBBLES
  var floaty = document.getElementById('floaty');
  if (!reduceMotion && floaty) {
    for (var i = 0; i < 10; i++) {
      var item = document.createElement('span');
      var isHeart = i % 2 === 0;
      var size = 10 + Math.random() * 18;
      item.className = isHeart ? 'heart' : 'bubble';
      if (isHeart) { item.textContent = '♥'; item.style.fontSize = size + 'px'; }
      else { item.style.width = size + 'px'; item.style.height = size + 'px'; }
      item.style.left = Math.random() * 100 + '%';
      item.style.animationDuration = (10 + Math.random() * 8) + 's';
      item.style.animationDelay = (-Math.random() * 12) + 's';
      floaty.appendChild(item);
    }
    // SPARKLES
    for (var j = 0; j < 8; j++) {
      var spark = document.createElement('span');
      spark.className = 'spark';
      spark.textContent = '✦';
      spark.style.left = Math.random() * 100 + '%';
      spark.style.top = Math.random() * 100 + '%';
      spark.style.fontSize = (10 + Math.random() * 12) + 'px';
      spark.style.animationDelay = Math.random() * 3 + 's';
      floaty.appendChild(spark);
    }
  }

  // CONFETTI EFFECT
  function confetti() {
    if (reduceMotion) return;
    var symbols = ['♥', '✦', '●'];
    for (var k = 0; k < 24; k++) {
      var piece = document.createElement('span');
      piece.className = 'confetti';
      piece.textContent = symbols[k % 3];
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.fontSize = (10 + Math.random() * 14) + 'px';
      piece.style.color = pinks[Math.floor(Math.random() * pinks.length)];
      piece.style.animationDuration = (2.5 + Math.random() * 2) + 's';
      document.body.appendChild(piece);
      setTimeout(function (element) { element.remove(); }, 5000, piece);
    }
  }

  // OPEN INVITATION
  var button = document.getElementById('openBtn');
  var cover = document.getElementById('cover');
  var card = document.getElementById('card');
  if (button && cover && card) {
    button.addEventListener('click', function () {
      if (button.classList.contains('open')) return;
      button.classList.add('open');
      button.disabled = true;
      setTimeout(function () {
        cover.classList.add('gone');
        card.classList.add('show');
        document.body.classList.add('opened');
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        confetti();
      }, reduceMotion ? 0 : 900);
    });
  }

  // SMALL CLICK EFFECT
  if (!reduceMotion) {
    document.addEventListener('pointerdown', function (event) {
      if (event.target.closest('button, a')) return;
      for (var n = 0; n < 4; n++) {
        var burst = document.createElement('span');
        var angle = (Math.PI * 2 / 4) * n;
        var distance = 25;
        burst.className = 'burst';
        burst.textContent = n % 2 ? '♥' : '✦';
        burst.style.left = event.clientX + 'px';
        burst.style.top = event.clientY + 'px';
        burst.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
        burst.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
        document.body.appendChild(burst);
        setTimeout(function (element) { element.remove(); }, 1000, burst);
      }
    });
  }
})();