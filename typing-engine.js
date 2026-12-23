let currentLang = 'mangal', currentMode = 'beginner', currentChapter = 0;
let timer = null, timeLeft = 300, totalTime = 300, isRunning = false, isFinished = false;
let targetChars = [], cursorIndex = 0, correctCount = 0, errorCount = 0;
let keyMappingEnabled = true, customPassageActive = false, customPassageText = '';

const textDisplay = document.getElementById('textDisplay');
const hiddenInput = document.getElementById('hiddenInput');

function fitKeyboardToScreen() {
    const viewport = document.getElementById('kbViewport');
    const scaler = document.getElementById('kbScaler');
    const stage = document.getElementById('kbStage');
    const scale = Math.min(1, (viewport.clientWidth - 4) / 820);
    scaler.style.transform = `scale(${scale})`;
    viewport.style.height = `${Math.round(stage.offsetHeight * scale)}px`;
}

function focusTyping() {
    const modal = document.getElementById('customPasteModal');
    if (modal && modal.style.display === 'flex') return;
    if (!isFinished) hiddenInput.focus();
}

function toggleKeyMapping(forceState) {
    keyMappingEnabled = typeof forceState === 'boolean' ? forceState : !keyMappingEnabled;
    const btn = document.getElementById('btn-mapping');
    if (btn) {
        btn.classList.toggle('active', keyMappingEnabled);
        btn.classList.toggle('map-off', !keyMappingEnabled);
        btn.innerText = keyMappingEnabled ? 'Mapping: ON' : 'Mapping: OFF';
    }
    const chk = document.getElementById('customMappingToggle');
    if (chk) chk.checked = keyMappingEnabled;
    highlightNextKey();
}

function openCustomModal() {
    document.getElementById('customLangSelect').value = currentLang;
    document.getElementById('customMappingToggle').checked = keyMappingEnabled;
    const modal = document.getElementById('customPasteModal');
    modal.style.display = 'flex';
    const area = document.getElementById('customTextArea');
    area.style.fontFamily = currentLang === 'krutidev'
        ? "'Kruti Dev 010', 'KrutiDev010', sans-serif"
        : "'Noto Sans Devanagari', 'Mangal', 'Segoe UI', sans-serif";
    setTimeout(() => area.focus(), 40);
}

function closeCustomModal() {
    document.getElementById('customPasteModal').style.display = 'none';
    focusTyping();
}

async function pasteFromClipboard() {
    try {
        const clip = await navigator.clipboard.readText();
        if (clip) {
            const area = document.getElementById('customTextArea');
            area.value = clip.trim();
            area.focus();
        }
    } catch (_) {
        document.getElementById('customTextArea').focus();
    }
}

function applyCustomPassage() {
    const raw = document.getElementById('customTextArea').value.trim();
    if (!raw) return;
    const chosenLang = document.getElementById('customLangSelect').value;
    const mapOn = document.getElementById('customMappingToggle').checked;

    customPassageActive = true;
    customPassageText = raw;
    currentLang = chosenLang;

    ['mangal', 'krutidev', 'english'].forEach(l => {
        document.getElementById(`btn-${l}`)?.classList.toggle('active', l === chosenLang);
    });
    textDisplay.classList.remove('krutidev', 'mangal');
    if (chosenLang === 'krutidev') textDisplay.classList.add('krutidev');
    if (chosenLang === 'mangal') textDisplay.classList.add('mangal');

    document.getElementById('lessonHeading').innerText = 'Custom Paste Typing Practice';
    toggleKeyMapping(mapOn);
    renderKeyboard();
    closeCustomModal();
    resetLesson();
}

function setLanguage(lang) {
    customPassageActive = false;
    currentLang = lang; currentChapter = 0;
    ['mangal', 'krutidev', 'english'].forEach(l => {
        document.getElementById(`btn-${l}`)?.classList.toggle('active', l === lang);
    });
    textDisplay.classList.remove('krutidev', 'mangal');
    if (lang === 'krutidev') textDisplay.classList.add('krutidev');
    if (lang === 'mangal') textDisplay.classList.add('mangal');

    const titles = {
        mangal: 'हिन्दी मंगल/यूनिकोड टाइपिंग सीखने हेतु अध्याय',
        krutidev: 'हिन्दी कृति देव टाइपिंग सीखने हेतु अध्याय',
        english: 'Learn English Typing Test Online'
    };
    document.getElementById('lessonHeading').innerText = titles[lang];
    renderChapters(); renderKeyboard(); resetLesson(); fitKeyboardToScreen();
}

function setMode(mode) {
    customPassageActive = false;
    currentMode = mode; currentChapter = 0;
    document.getElementById('tab-beginner').classList.toggle('active', mode === 'beginner');
    document.getElementById('tab-advance').classList.toggle('active', mode === 'advance');
    document.getElementById('kbViewport').style.display = mode === 'advance' ? 'none' : 'flex';
    renderChapters(); resetLesson(); fitKeyboardToScreen();
}

function renderChapters() {
    const list = document.getElementById('chapterList');
    const items = TYPING_CHAPTERS[currentLang][currentMode] || [];
    list.innerHTML = '';
    items.forEach((ch, idx) => {
        const btn = document.createElement('button');
        btn.className = `chap-btn ${!customPassageActive && idx === currentChapter ? 'active' : ''}`;
        btn.innerText = ch.title;
        btn.onclick = (e) => {
            e.stopPropagation();
            customPassageActive = false;
            currentChapter = idx;
            renderChapters();
            resetLesson();
        };
        list.appendChild(btn);
    });
}

function renderKeyboard() {
    const kb = document.getElementById('visualKeyboard');
    kb.innerHTML = '';
    KB_ROWS.forEach(row => {
        const rDiv = document.createElement('div'); rDiv.className = 'kb-row';
        row.forEach(k => {
            const kDiv = document.createElement('div');
            kDiv.className = `key ${k.cls || ''}`; kDiv.dataset.en = k.en;
            if (k.id) kDiv.id = k.id;
            if (k.cls) kDiv.innerText = k.label;
            else {
                const tr = currentLang === 'krutidev' ? k.kTr : (currentLang === 'mangal' ? k.mTr : '');
                const br = currentLang === 'krutidev' ? k.kBr : (currentLang === 'mangal' ? k.mBr : '');
                kDiv.innerHTML = k.single
                    ? `<span class="k-single">${k.single}</span><span class="k-tr">${tr}</span><span class="k-br">${br}</span>`
                    : `<span class="k-tl">${k.tl}</span><span class="k-bl">${k.bl}</span><span class="k-tr">${tr}</span><span class="k-br">${br}</span>`;
            }
            rDiv.appendChild(kDiv);
        });
        kb.appendChild(rDiv);
    });
}

function resetLesson() {
    clearInterval(timer); isRunning = false; isFinished = false;
    cursorIndex = 0; correctCount = 0; errorCount = 0;
    totalTime = parseInt(document.getElementById('timeSelect').value, 10);
    timeLeft = totalTime; updateTimerUI();
    document.getElementById('resultBox').style.display = 'none';
    const items = TYPING_CHAPTERS[currentLang][currentMode] || [];
    const sourceText = customPassageActive ? customPassageText : (items[currentChapter]?.text || '');
    targetChars = Array.from(sourceText.trim());
    renderText(); hiddenInput.value = '';
    updateStatsUI(); highlightNextKey(); focusTyping();
}

function renderText() {
    textDisplay.innerHTML = targetChars.map((ch, i) => {
        if (i < cursorIndex) return `<span class="ch-done">${ch === ' ' ? ' ' : ch}</span>`;
        if (i === cursorIndex) {
            return ch === ' '
                ? `<span id="c-${i}" class="ch-space-curr">&nbsp;</span> `
                : `<span id="c-${i}" class="ch-curr">${ch}</span>`;
        }
        return `<span>${ch === ' ' ? ' ' : ch}</span>`;
    }).join('');
    const currEl = document.getElementById(`c-${cursorIndex}`);
    if (currEl) {
        const top = currEl.offsetTop - textDisplay.offsetTop;
        if (top > textDisplay.scrollTop + textDisplay.clientHeight - 36 || top < textDisplay.scrollTop) {
            textDisplay.scrollTop = Math.max(0, top - 28);
        }
    }
}

function updateTimerUI() {
    const m = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const s = String(timeLeft % 60).padStart(2, '0');
    document.getElementById('timerDisplay').innerText = `${m}:${s}`;
}

function updateStatsUI() {
    const mins = Math.max((totalTime - timeLeft) / 60, 1 / 60);
    const wpm = isRunning ? Math.max(0, Math.round((correctCount / 5) / mins)) : 0;
    const total = correctCount + errorCount;
    const acc = total > 0 ? Math.max(0, Math.round((correctCount / total) * 100)) : 100;
    document.getElementById('liveWpm').innerText = wpm;
    document.getElementById('liveAcc').innerText = acc;
    document.getElementById('liveErr').innerText = errorCount;
    return { wpm, acc, errorCount };
}

function flashWrong(keyEn) {
    errorCount++; updateStatsUI();
    const currEl = document.getElementById(`c-${cursorIndex}`);
    if (currEl) { currEl.classList.add('ch-err-flash'); setTimeout(() => currEl.classList.remove('ch-err-flash'), 160); }
    const kEl = document.querySelector(`.key[data-en="${CSS.escape(keyEn)}"]`);
    if (kEl) { kEl.classList.add('key-wrong'); setTimeout(() => kEl.classList.remove('key-wrong'), 160); }
}

function tryCharInput(ch, rawKey) {
    if (isFinished || cursorIndex >= targetChars.length) return;
    if (!isRunning) {
        isRunning = true;
        timer = setInterval(() => {
            timeLeft--; updateTimerUI(); updateStatsUI();
            if (timeLeft <= 0) { timeLeft = 0; updateTimerUI(); finishTest(); }
        }, 1000);
    }
    if (ch === targetChars[cursorIndex]) {
        correctCount++; cursorIndex++;
        renderText(); updateStatsUI(); highlightNextKey();
        if (cursorIndex >= targetChars.length) finishTest();
    } else {
        flashWrong(rawKey);
    }
}

hiddenInput.addEventListener('paste', (e) => e.preventDefault());
hiddenInput.addEventListener('keydown', function(e) {
    if (isFinished || e.isComposing) return;
    if (['Shift','Control','Alt','Meta','CapsLock','Tab','Backspace'].includes(e.key)) { e.preventDefault(); return; }
    if (e.code === 'Space') { e.preventDefault(); tryCharInput(' ', ' '); return; }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        if (currentLang === 'english' || !keyMappingEnabled) {
            tryCharInput(e.key, e.key.toLowerCase());
        } else {
            const map = currentLang === 'krutidev' ? KRUTI_MAP : MANGAL_MAP;
            const mapped = map[e.key];
            if (mapped) tryCharInput(mapped, e.key.toLowerCase());
            else flashWrong(e.key.toLowerCase());
        }
    }
});

function setBeam(fingerKey, keyEl) {
    const glow = document.getElementById('fingerBeamGlow');
    const core = document.getElementById('fingerBeamCore');
    const dot = document.getElementById('fingerTipDot');
    const stage = document.getElementById('kbStage');
    const base = FINGER_ORIGINS[fingerKey];
    if (!keyEl || !base) { glow.style.opacity = '0'; core.style.opacity = '0'; dot.style.opacity = '0'; return; }

    const stRect = stage.getBoundingClientRect();
    const kRect = keyEl.getBoundingClientRect();
    const scale = stRect.width / 820;
    const tx = (kRect.left + kRect.width / 2 - stRect.left) / scale;
    const ty = (kRect.top + kRect.height * 0.55 - stRect.top) / scale;
    const d = `M ${base.x},${base.y} Q ${(base.x + tx) / 2},${(base.y + ty) / 2 + 12} ${tx},${ty}`;

    glow.setAttribute('d', d); glow.style.opacity = '1';
    core.setAttribute('d', d); core.style.opacity = '1';
    dot.setAttribute('cx', tx); dot.setAttribute('cy', ty); dot.style.opacity = '0.95';
}

function setShiftBeam(fingerKey, keyEl) {
    const glow = document.getElementById('shiftBeamGlow');
    const core = document.getElementById('shiftBeamCore');
    const stage = document.getElementById('kbStage');
    const base = FINGER_ORIGINS[fingerKey];
    if (!keyEl || !base) { glow.style.opacity = '0'; core.style.opacity = '0'; return; }

    const stRect = stage.getBoundingClientRect();
    const kRect = keyEl.getBoundingClientRect();
    const scale = stRect.width / 820;
    const tx = (kRect.left + kRect.width / 2 - stRect.left) / scale;
    const ty = (kRect.top + kRect.height * 0.55 - stRect.top) / scale;
    const d = `M ${base.x},${base.y} Q ${(base.x + tx) / 2},${(base.y + ty) / 2 + 10} ${tx},${ty}`;

    glow.setAttribute('d', d); glow.style.opacity = '1';
    core.setAttribute('d', d); core.style.opacity = '1';
}

function highlightNextKey() {
    document.querySelectorAll('.key').forEach(k => k.classList.remove('key-active', 'key-shift-active'));
    document.getElementById('shiftBeamGlow').style.opacity = '0';
    document.getElementById('shiftBeamCore').style.opacity = '0';

    const nextChar = targetChars[cursorIndex];
    if (!nextChar) { document.getElementById('nextBadge').innerText = 'Done'; return; }

    if (nextChar === ' ') {
        document.getElementById('nextBadge').innerText = 'SPACE';
        document.getElementById('fingerBadge').innerText = 'R-THUMB';
        const kEl = document.querySelector('.key[data-en=" "]');
        if (kEl) kEl.classList.add('key-active');
        setBeam('r-thumb', kEl);
        return;
    }

    const info = (currentLang === 'english' || !keyMappingEnabled)
        ? { en: nextChar.toLowerCase(), shift: nextChar !== nextChar.toLowerCase(), f: 'l-index' }
        : (CHAR_GUIDE[currentLang]?.[nextChar] || null);

    document.getElementById('nextBadge').innerText = nextChar;
    if (!info) { document.getElementById('fingerBadge').innerText = 'Combo'; return; }

    document.getElementById('fingerBadge').innerText = `${info.f.toUpperCase()}${info.shift ? ' + SHIFT' : ''}`;
    const kEl = document.querySelector(`.key[data-en="${CSS.escape(info.en)}"]`);
    if (kEl) kEl.classList.add('key-active');
    setBeam(info.f, kEl);

    if (info.shift) {
        const shiftFinger = info.f.startsWith('l-') ? 'r-pinky' : 'l-pinky';
        const shiftEl = document.getElementById(info.f.startsWith('l-') ? 'shift-r' : 'shift-l');
        if (shiftEl) shiftEl.classList.add('key-shift-active');
        setShiftBeam(shiftFinger, shiftEl);
    }
}

function finishTest() {
    if (isFinished) return;
    isFinished = true; clearInterval(timer); isRunning = false;
    const st = updateStatsUI();
    const box = document.getElementById('resultBox');
    box.style.display = 'block';
    box.innerText = `Result — Speed: ${st.wpm} WPM | Accuracy: ${st.acc}% | Errors: ${st.errorCount}`;
}

window.addEventListener('resize', () => { fitKeyboardToScreen(); highlightNextKey(); });
setLanguage('mangal');
