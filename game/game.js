// The Lighthouse Keeper's Last Night — point and click logic.
// One scene, three hotspots, one inventory. No libraries, no network.
// Puzzle chain: Brass Key -> Lighthouse Door -> Oil Lantern -> dark stairwell
// -> Old Chest -> Signal Flare -> beacon -> win.

(function () {
  'use strict';

  var dialogue = document.getElementById('dialogue');
  var speakerEl = document.getElementById('speaker');
  var lineEl = document.getElementById('line');
  var mira = document.getElementById('mira');
  var beams = document.getElementById('beams');
  var win = document.getElementById('win');
  var winStats = document.getElementById('winStats');
  var flareSlot = document.getElementById('item-flare');

  var state = {
    doorUnlocked: false,
    stairwellLit: false,
    chestOpened: false,
    hasFlare: false,
    won: false,
    steps: 0,
    startedAt: Date.now(),
  };

  // Mira's painted position in the SVG is x = 330. Walk her toward a hotspot.
  function walkTo(x) {
    mira.style.transform = 'translate(' + (x - 330) + 'px, 0)';
  }

  function say(speaker, text) {
    dialogue.style.display = '';
    speakerEl.textContent = speaker;
    lineEl.textContent = text;
  }

  function closeDialogue() {
    dialogue.style.display = 'none';
  }

  function beep(freq, ms) {
    try {
      var ctx = beep.ctx || (beep.ctx = new (window.AudioContext || window.webkitAudioContext)());
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.frequency.value = freq;
      osc.connect(gain);
      gain.connect(ctx.destination);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + ms / 1000);
      osc.start();
      osc.stop(ctx.currentTime + ms / 1000);
    } catch (e) { /* sound is decoration; silence never breaks the game */ }
  }

  function markSelected(itemId) {
    var items = document.querySelectorAll('.item');
    for (var i = 0; i < items.length; i++) items[i].classList.remove('selected');
    var el = document.getElementById(itemId);
    if (el) el.classList.add('selected');
  }

  // ---- hotspots ----

  function useDoor() {
    state.steps++;
    walkTo(500);
    beep(520, 90);
    if (state.won) { say('Mira', 'The beacon burns bright. The night watch is kept.'); return; }
    if (!state.doorUnlocked) {
      state.doorUnlocked = true;
      markSelected('item-key');
      say('Mira', 'The brass key turns with a rusty groan. The lighthouse door swings open — ' +
        'but the stairwell beyond is pitch dark. My lantern will have to light the way.');
      return;
    }
    if (!state.stairwellLit) {
      say('Mira', 'The stairwell is black as tar. I cannot climb blind — ' +
        'I should use my oil lantern first.');
      return;
    }
    say('Mira', 'The stairwell is lit now, and the old chest waits at the top. ' +
      'Whatever the last keeper left up there, it is time to find it.');
  }

  function useScope() {
    state.steps++;
    walkTo(640);
    beep(660, 90);
    if (state.won) { say('Mira', 'Through the telescope the harbour glitters — every ship can see us now.'); return; }
    if (!state.hasFlare) {
      say('Mira', 'Through the brass telescope: three ships, running dark, and a storm front ' +
        'rolling in from the east. The beacon must burn tonight — the flare has to be up there somewhere.');
      return;
    }
    say('Mira', 'The telescope shows the ships holding their course, waiting for a light. ' +
      'The signal flare is in my hand. Time to light the beacon.');
  }

  function useChest() {
    state.steps++;
    walkTo(190);
    beep(440, 90);
    if (state.won) { say('Mira', 'The old chest stands open and empty. Its last gift is already burning above us.'); return; }
    if (!state.stairwellLit) {
      say('Mira', 'An old chest, wedged behind the cottage — but I can barely see its lock in this dark. ' +
        'First the door, then light for the stairwell.');
      return;
    }
    if (!state.chestOpened) {
      state.chestOpened = true;
      state.hasFlare = true;
      flareSlot.hidden = false;
      markSelected('item-flare');
      say('Mira', 'The lid gives way! Inside, wrapped in oilcloth: a signal flare, still dry after all ' +
        'these years. This is what the last keeper left for the night the lamp went out.');
      return;
    }
    say('Mira', 'The chest is empty now, its oilcloth folded neatly. The flare is what matters — ' +
      'and the beacon above the tower.');
  }

  // ---- inventory ----

  function useItem(kind) {
    state.steps++;
    beep(600, 70);
    if (kind === 'key') {
      if (state.won) { say('Mira', 'The key did its work. The door stands open.'); return; }
      if (!state.doorUnlocked) { useDoor(); return; }
      say('Mira', 'The brass key already opened the door. It stays in my pocket, warm as a promise.');
      return;
    }
    if (kind === 'lantern') {
      if (!state.doorUnlocked) {
        say('Mira', 'The lantern is lit and ready — but there is nowhere dark to take it yet. ' +
          'The lighthouse door is still locked.');
        return;
      }
      if (state.stairwellLit) {
        say('Mira', 'The stairwell is already lit, the lantern burning steady in my hand.');
        return;
      }
      state.stairwellLit = true;
      markSelected('item-lantern');
      say('Mira', 'I lift the oil lantern into the stairwell. Step by step, the dark pulls back — ' +
        'and there, at the top, the old chest I had forgotten.');
      return;
    }
    if (kind === 'flare') {
      if (!state.hasFlare) return;
      if (state.won) { say('Mira', 'The beacon is already burning.'); return; }
      state.won = true;
      beams.setAttribute('opacity', '1');
      beep(880, 400);
      setTimeout(function () { beep(1174, 500); }, 180);
      var seconds = Math.round((Date.now() - state.startedAt) / 1000);
      winStats.textContent = 'Solved in ' + state.steps + ' moves and ' + seconds +
        ' seconds. The harbour is safe.';
      win.hidden = false;
      say('Mira', 'The flare catches — and the great lamp answers, sweeping gold across the bay. ' +
        'The light is lit. The night watch is kept.');
      return;
    }
  }

  function reset() {
    state.doorUnlocked = false;
    state.stairwellLit = false;
    state.chestOpened = false;
    state.hasFlare = false;
    state.won = false;
    state.steps = 0;
    state.startedAt = Date.now();
    win.hidden = true;
    flareSlot.hidden = true;
    beams.setAttribute('opacity', '0');
    walkTo(330);
    var items = document.querySelectorAll('.item');
    for (var i = 0; i < items.length; i++) items[i].classList.remove('selected');
    say('Mira', 'The lamp is dark, the storm is coming, and the ships are out there. ' +
      'I have my key and my lantern. The night will not beat me.');
  }

  // ---- wiring ----

  var hotspots = {
    door: useDoor,
    scope: useScope,
    chest: useChest,
  };
  var buttons = document.querySelectorAll('.hotspot');
  for (var i = 0; i < buttons.length; i++) {
    (function (btn) {
      btn.addEventListener('click', function () { hotspots[btn.getAttribute('data-hotspot')](); });
    })(buttons[i]);
  }

  var items = document.querySelectorAll('.item');
  for (var j = 0; j < items.length; j++) {
    (function (el) {
      el.addEventListener('click', function () { useItem(el.getAttribute('data-item')); });
    })(items[j]);
  }

  document.getElementById('closeLine').addEventListener('click', closeDialogue);
  document.getElementById('again').addEventListener('click', reset);

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') { closeDialogue(); return; }
    if (ev.key === '1') useDoor();
    else if (ev.key === '2') useScope();
    else if (ev.key === '3') useChest();
  });
})();
