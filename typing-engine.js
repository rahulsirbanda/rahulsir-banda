(() => {
    let currentLang = 'mangal';
    let currentMode = 'beginner';
    let currentChapter = 0;
    let timer = null;
    let timeLeft = 300;
    let totalTime = 300;
    let isRunning = false;
    let isFinished = false;
    let targetChars = [];
    let cursorIndex = 0;
    let correctCount = 0;
    let errorCount = 0;
    let keyMappingEnabled = true;
    let customPassageActive = false;
    let customPassageText = '';

    // Multi-key Alt-numpad sequence state
    let altBuffer = '';
    let altSessionActive = false;

    const ALT_NUMPAD_MAP = {
        '0150': '–',
        '0151': '—',
        '0145': '‘',
        '0146': '’',
        '0147': '“',
        '0148': '”',
        '0149': '•',
        '0169': '©',
        '0174': '®'
    };

    const CHAR_TO_ALT = Object.fromEntries(
        Object.entries(ALT_NUMPAD_MAP).map(([code, ch]) => [ch, `Alt + ${code}`])
    );

    // Special / hidden codes (jo standard keyboard par seedha nahi dikhte)
    const SPECIAL_CODE_BOOK = {
        krutidev: {
            '—': 'Alt + 0151',
            '–': 'Alt + 0150',
            '“': 'Alt + 0147',
            '”': 'Alt + 0148',
            '‘': 'Alt + 0145',
            '’': 'Alt + 0146',
            '•': 'Alt + 0149',
            '©': 'Alt + 0169',
            '®': 'Alt + 0174',
            '†': 'Alt + 0134',
            '‡': 'Alt + 0135',
            '™': 'Alt + 0153',
            '÷': 'Alt + 0247',
            '×': 'Alt + 0215',
            '±': 'Alt + 0177',
            '½': 'Alt + 0189',
            '¼': 'Alt + 0188',
            '¾': 'Alt + 0190'
        },
        mangal: {
            '।': '0964 + Alt+X',
            '॥': '0965 + Alt+X',
            '॰': '0970 + Alt+X',
            '₹': '20B9 + Alt+X',
            '्': '094D + Alt+X',
            '़': '093C + Alt+X',
            '—': '2014 + Alt+X',
            '–': '2013 + Alt+X',
            '“': '201C + Alt+X',
            '”': '201D + Alt+X',
            '‘': '2018 + Alt+X',
            '’': '2019 + Alt+X'
        }
    };

    const NUMPAD_CODE_TO_DIGIT = {
        Numpad0: '0', Numpad1: '1', Numpad2: '2', Numpad3: '3', Numpad4: '4',
        Numpad5: '5', Numpad6: '6', Numpad7: '7', Numpad8: '8', Numpad9: '9'
    };

    const getEl = (id) => document.getElementById(id);

    const escapeHtml = (str) => String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    function resetAltState() {
        altBuffer = '';
        altSessionActive = false;
    }

    function fitKeyboardToScreen() {
        const viewport = getEl('kbViewport');
        const scaler = getEl('kbScaler');
        const stage = getEl('kbStage');
        if (!viewport || !scaler || !stage) return;
        const scale = Math.min(1, Math.max(0.35, (viewport.clientWidth - 4) / 820));
        scaler.style.transform = `scale(${scale})`;
        viewport.style.height = `${Math.round(stage.offsetHeight * scale)}px`;
    }

    function focusTyping() {
        const modal = getEl('customPasteModal');
        if (modal && modal.style.display === 'flex') return;
        const hiddenInput = getEl('hiddenInput');
        if (!isFinished && hiddenInput) hiddenInput.focus({ preventScroll: true });
    }

    function updateTimerUI() {
        const el = getEl('timerDisplay');
        if (!el) return;
        const m = String(Math.floor(timeLeft / 60)).padStart(2, '0');
        const s = String(timeLeft % 60).padStart(2, '0');
        el.textContent = `${m}:${s}`;
    }

    function updateStatsUI() {
        const mins = Math.max((totalTime - timeLeft) / 60, 1 / 60);
        const wpm = isRunning ? Math.max(0, Math.round((correctCount / 5) / mins)) : 0;
        const total = correctCount + errorCount;
        const acc = total > 0 ? Math.max(0, Math.round((correctCount / total) * 100)) : 100;
        if (getEl('liveWpm')) getEl('liveWpm').textContent = String(wpm);
        if (getEl('liveAcc')) getEl('liveAcc').textContent = String(acc);
        if (getEl('liveErr')) getEl('liveErr').textContent = String(errorCount);
        return { wpm, acc, errorCount };
    }

    function applyLangFontClass() {
        const textDisplay = getEl('textDisplay');
        if (!textDisplay) return;
        textDisplay.classList.remove('krutidev', 'mangal');
        if (currentLang === 'krutidev') textDisplay.classList.add('krutidev');
        if (currentLang === 'mangal') textDisplay.classList.add('mangal');
    }

    function syncLangButtons() {
        ['mangal', 'krutidev', 'english'].forEach((lang) => {
            getEl(`btn-${lang}`)?.classList.toggle('active', lang === currentLang);
        });
    }

    function renderChapters() {
        const list = getEl('chapterList');
        const chapters = window.TYPING_CHAPTERS?.[currentLang]?.[currentMode] || [];
        if (!list) return;
        list.innerHTML = '';
        chapters.forEach((ch, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `chap-btn ${!customPassageActive && idx === currentChapter ? 'active' : ''}`;
            btn.textContent = ch.title;
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                customPassageActive = false;
                currentChapter = idx;
                renderChapters();
                resetLesson();
            });
            list.appendChild(btn);
        });
    }

    function renderKeyboard() {
        const kb = getEl('visualKeyboard');
        const rows = window.KB_ROWS || [];
        if (!kb) return;
        kb.innerHTML = '';
        rows.forEach((row) => {
            const rDiv = document.createElement('div');
            rDiv.className = 'kb-row';
            row.forEach((k) => {
                const kDiv = document.createElement('div');
                kDiv.className = `key ${k.cls || ''}`;
                kDiv.dataset.en = k.en;
                if (k.id) kDiv.id = k.id;
                if (k.cls) {
                    kDiv.textContent = k.label;
                } else {
                    const tr = currentLang === 'krutidev' ? (k.kTr || '') : (currentLang === 'mangal' ? (k.mTr || '') : '');
                    const br = currentLang === 'krutidev' ? (k.kBr || '') : (currentLang === 'mangal' ? (k.mBr || '') : '');
                    kDiv.innerHTML = k.single
                        ? `<span class="k-single">${escapeHtml(k.single)}</span><span class="k-tr">${escapeHtml(tr)}</span><span class="k-br">${escapeHtml(br)}</span>`
                        : `<span class="k-tl">${escapeHtml(k.tl || '')}</span><span class="k-bl">${escapeHtml(k.bl || '')}</span><span class="k-tr">${escapeHtml(tr)}</span><span class="k-br">${escapeHtml(br)}</span>`;
                }
                rDiv.appendChild(kDiv);
            });
            kb.appendChild(rDiv);
        });
    }

    function renderPassageCodes() {
        const box = getEl('passageCodesBox');
        if (!box) return;

        const seen = new Set();
        const items = [];
        const langBook = SPECIAL_CODE_BOOK[currentLang] || {};

        for (const ch of targetChars) {
            if (!ch || ch === ' ' || ch === '\n' || seen.has(ch)) continue;
            seen.add(ch);

            const altCode = CHAR_TO_ALT[ch] || window.ALT_CODE_HINTS?.[ch] || langBook[ch];
            if (altCode) {
                items.push({ ch, code: altCode });
                continue;
            }

            if (currentLang !== 'english' && !window.CHAR_GUIDE?.[currentLang]?.[ch]) {
                const hex = ch.codePointAt(0)?.toString(16).toUpperCase().padStart(4, '0');
                items.push({ ch, code: `U+${hex} / Combo` });
            }
        }

        if (!items.length) {
            box.innerHTML = customPassageActive
                ? '<span class="codes-title">Special / Alt Codes:</span><span class="code-pill">Is text mein koi hidden Alt-code nahi hai (sab direct keys hain)</span>'
                : '';
            return;
        }

        const label = customPassageActive ? 'Custom Text Alt / Special Codes:' : 'Chapter Alt / Special Codes:';
        box.innerHTML =
            `<span class="codes-title">${escapeHtml(label)}</span>` +
            items.map((it) =>
                `<span class="code-pill alt-pill">` +
                `<span class="cp-ch">${escapeHtml(it.ch)}</span> = ${escapeHtml(it.code)}</span>`
            ).join('');
    }

    function renderText() {
        const textDisplay = getEl('textDisplay');
        if (!textDisplay) return;
        textDisplay.innerHTML = targetChars.map((ch, i) => {
            if (i < cursorIndex) return `<span class="ch-done">${ch === ' ' ? ' ' : escapeHtml(ch)}</span>`;
            if (i === cursorIndex) {
                return ch === ' '
                    ? `<span id="c-${i}" class="ch-space-curr">&nbsp;</span> `
                    : `<span id="c-${i}" class="ch-curr">${escapeHtml(ch)}</span>`;
            }
            return `<span>${ch === ' ' ? ' ' : escapeHtml(ch)}</span>`;
        }).join('');
        const currEl = getEl(`c-${cursorIndex}`);
        if (currEl) {
            const top = currEl.offsetTop - textDisplay.offsetTop;
            if (top > textDisplay.scrollTop + textDisplay.clientHeight - 36 || top < textDisplay.scrollTop) {
                textDisplay.scrollTop = Math.max(0, top - 28);
            }
        }
    }

    function setBeam(idGlow, idCore, fingerKey, keyEl, isShift) {
        const glow = getEl(idGlow);
        const core = getEl(idCore);
        const dot = !isShift ? getEl('fingerTipDot') : null;
        const stage = getEl('kbStage');
        const base = window.FINGER_ORIGINS?.[fingerKey];
        if (!glow || !core || !stage || !keyEl || !base) {
            if (glow) glow.style.opacity = '0';
            if (core) core.style.opacity = '0';
            if (dot) dot.style.opacity = '0';
            return;
        }
        const stRect = stage.getBoundingClientRect();
        const kRect = keyEl.getBoundingClientRect();
        const scale = (stRect.width || 820) / 820;
        const tx = (kRect.left + kRect.width / 2 - stRect.left) / scale;
        const ty = (kRect.top + kRect.height * 0.55 - stRect.top) / scale;
        const d = `M ${base.x},${base.y} Q ${(base.x + tx) / 2},${(base.y + ty) / 2 + 12} ${tx},${ty}`;
        glow.setAttribute('d', d);
        glow.style.opacity = '1';
        core.setAttribute('d', d);
        core.style.opacity = '1';
        if (dot) {
            dot.setAttribute('cx', String(tx));
            dot.setAttribute('cy', String(ty));
            dot.style.opacity = '0.95';
        }
    }

    function highlightNextKey() {
        document.querySelectorAll('.key').forEach((k) => k.classList.remove('key-active', 'key-shift-active'));
        setBeam('fingerBeamGlow', 'fingerBeamCore', null, null, false);
        setBeam('shiftBeamGlow', 'shiftBeamCore', null, null, true);

        const nextBadge = getEl('nextBadge');
        const fingerBadge = getEl('fingerBadge');
        const nextChar = targetChars[cursorIndex];
        if (!nextChar) {
            if (nextBadge) nextBadge.textContent = 'Done';
            if (fingerBadge) fingerBadge.textContent = '-';
            return;
        }

        if (nextChar === ' ') {
            if (nextBadge) nextBadge.textContent = 'SPACE';
            if (fingerBadge) fingerBadge.textContent = 'R-THUMB';
            const kEl = document.querySelector('.key[data-en=" "]');
            if (kEl) kEl.classList.add('key-active');
            setBeam('fingerBeamGlow', 'fingerBeamCore', 'r-thumb', kEl, false);
            return;
        }

        const info = (currentLang === 'english' || !keyMappingEnabled)
            ? { en: nextChar.toLowerCase(), shift: nextChar !== nextChar.toLowerCase(), f: 'l-index' }
            : (window.CHAR_GUIDE?.[currentLang]?.[nextChar] || null);

        if (nextBadge) nextBadge.textContent = nextChar;
        if (!info) {
            const langBook = SPECIAL_CODE_BOOK[currentLang] || {};
            const codeHint = CHAR_TO_ALT[nextChar] || window.ALT_CODE_HINTS?.[nextChar] || langBook[nextChar];
            if (fingerBadge) fingerBadge.textContent = codeHint ? `Code: ${codeHint}` : 'Combo';
            return;
        }

        if (fingerBadge) fingerBadge.textContent = `${info.f.toUpperCase()}${info.shift ? ' + SHIFT' : ''}`;
        const kEl = document.querySelector(`.key[data-en="${CSS.escape(info.en)}"]`);
        if (kEl) kEl.classList.add('key-active');
        setBeam('fingerBeamGlow', 'fingerBeamCore', info.f, kEl, false);

        if (info.shift) {
            const isLeft = info.f.startsWith('l-');
            const shiftEl = getEl(isLeft ? 'shift-r' : 'shift-l');
            if (shiftEl) shiftEl.classList.add('key-shift-active');
            setBeam('shiftBeamGlow', 'shiftBeamCore', isLeft ? 'r-pinky' : 'l-pinky', shiftEl, true);
        }
    }

    function flashWrong(keyEn) {
        errorCount++;
        updateStatsUI();
        const currEl = getEl(`c-${cursorIndex}`);
        if (currEl) {
            currEl.classList.add('ch-err-flash');
            setTimeout(() => currEl.classList.remove('ch-err-flash'), 160);
        }
        if (keyEn && keyEn !== 'alt') {
            const kEl = document.querySelector(`.key[data-en="${CSS.escape(keyEn)}"]`);
            if (kEl) {
                kEl.classList.add('key-wrong');
                setTimeout(() => kEl.classList.remove('key-wrong'), 160);
            }
        }
    }

    function finishTest() {
        if (isFinished) return;
        isFinished = true;
        clearInterval(timer);
        isRunning = false;
        resetAltState();
        const st = updateStatsUI();
        const box = getEl('resultBox');
        if (box) {
            box.style.display = 'block';
            box.textContent = `Result — Speed: ${st.wpm} WPM | Accuracy: ${st.acc}% | Errors: ${st.errorCount}`;
        }
    }

    function tryCharInput(ch, rawKey) {
        if (isFinished || cursorIndex >= targetChars.length) return;
        if (!isRunning) {
            isRunning = true;
            timer = setInterval(() => {
                timeLeft--;
                updateTimerUI();
                updateStatsUI();
                if (timeLeft <= 0) {
                    timeLeft = 0;
                    updateTimerUI();
                    finishTest();
                }
            }, 1000);
        }
        if (ch === targetChars[cursorIndex]) {
            correctCount++;
            cursorIndex++;
            renderText();
            updateStatsUI();
            highlightNextKey();
            if (cursorIndex >= targetChars.length) finishTest();
        } else {
            flashWrong(rawKey);
        }
    }

    function getKeyFromEvent(e) {
        const en = window.CODE_TO_EN?.[e.code] || (e.key && e.key.length === 1 ? e.key.toLowerCase() : '');
        if (!keyMappingEnabled || currentLang === 'english') return { ch: e.key, en };
        const table = currentLang === 'krutidev' ? window.KRUTI_CODE_MAP : window.MANGAL_CODE_MAP;
        const mapped = (e.shiftKey ? table?.shift : table?.normal)?.[e.code];
        return { ch: mapped || e.key, en };
    }

    function setPhysicalShiftState(e, isDown) {
        if (e.code === 'ShiftLeft') getEl('shift-l')?.classList.toggle('key-pressed', isDown);
        if (e.code === 'ShiftRight') getEl('shift-r')?.classList.toggle('key-pressed', isDown);
    }

    function resetLesson() {
        clearInterval(timer);
        isRunning = false;
        isFinished = false;
        cursorIndex = 0;
        correctCount = 0;
        errorCount = 0;
        resetAltState();
        totalTime = parseInt(getEl('timeSelect')?.value || '300', 10);
        timeLeft = totalTime;
        updateTimerUI();
        const box = getEl('resultBox');
        if (box) box.style.display = 'none';
        const items = window.TYPING_CHAPTERS?.[currentLang]?.[currentMode] || [];
        const sourceText = customPassageActive ? customPassageText : (items[currentChapter]?.text || '');
        targetChars = Array.from(sourceText.trim());
        const hiddenInput = getEl('hiddenInput');
        if (hiddenInput) hiddenInput.value = '';
        renderText();
        renderPassageCodes();
        updateStatsUI();
        highlightNextKey();
        focusTyping();
    }

    function setLanguage(lang) {
        customPassageActive = false;
        currentLang = lang;
        currentChapter = 0;
        syncLangButtons();
        applyLangFontClass();
        const heading = getEl('lessonHeading');
        const titles = {
            mangal: 'हिन्दी मंगल/यूनिकोड टाइपिंग सीखने हेतु अध्याय',
            krutidev: 'हिन्दी कृति देव टाइपिंग सीखने हेतु अध्याय',
            english: 'Learn English Typing Test Online'
        };
        if (heading) heading.textContent = titles[lang] || titles.mangal;
        renderChapters();
        renderKeyboard();
        resetLesson();
        fitKeyboardToScreen();
    }

    function setMode(mode) {
        customPassageActive = false;
        currentMode = mode;
        currentChapter = 0;
        getEl('tab-beginner')?.classList.toggle('active', mode === 'beginner');
        getEl('tab-advance')?.classList.toggle('active', mode === 'advance');
        const vp = getEl('kbViewport');
        if (vp) vp.style.display = mode === 'advance' ? 'none' : 'flex';
        renderChapters();
        resetLesson();
        fitKeyboardToScreen();
    }

    function toggleKeyMapping(forceState) {
        keyMappingEnabled = typeof forceState === 'boolean' ? forceState : !keyMappingEnabled;
        const btn = getEl('btn-mapping');
        if (btn) {
            btn.classList.toggle('active', keyMappingEnabled);
            btn.classList.toggle('map-off', !keyMappingEnabled);
            btn.textContent = keyMappingEnabled ? 'Mapping: ON' : 'Mapping: OFF';
        }
        const chk = getEl('customMappingToggle');
        if (chk) chk.checked = keyMappingEnabled;
        renderPassageCodes();
        highlightNextKey();
    }

    function openCustomModal() {
        const modal = getEl('customPasteModal');
        const area = getEl('customTextArea');
        if (getEl('customLangSelect')) getEl('customLangSelect').value = currentLang;
        if (getEl('customMappingToggle')) getEl('customMappingToggle').checked = keyMappingEnabled;
        if (area) {
            area.style.fontFamily = currentLang === 'krutidev'
                ? "'Kruti Dev 010', 'KrutiDev010', sans-serif"
                : "'Noto Sans Devanagari', 'Mangal', 'Segoe UI', sans-serif";
        }
        if (modal) modal.style.display = 'flex';
        setTimeout(() => area?.focus(), 40);
    }

    function closeCustomModal() {
        const modal = getEl('customPasteModal');
        if (modal) modal.style.display = 'none';
        focusTyping();
    }

    async function pasteFromClipboard() {
        const area = getEl('customTextArea');
        try {
            const clip = await navigator.clipboard.readText();
            if (clip && area) area.value = clip.trim();
        } catch (_) {
            // Clipboard permission denied; keep focus on textarea for manual Ctrl+V
        }
        area?.focus();
    }

    function applyCustomPassage() {
        const raw = (getEl('customTextArea')?.value || '').trim();
        if (!raw) return;
        customPassageActive = true;
        customPassageText = raw;
        currentLang = getEl('customLangSelect')?.value || currentLang;
        syncLangButtons();
        applyLangFontClass();
        const heading = getEl('lessonHeading');
        if (heading) heading.textContent = 'Custom Paste Typing Practice';
        toggleKeyMapping(Boolean(getEl('customMappingToggle')?.checked));
        renderKeyboard();
        closeCustomModal();
        resetLesson();
    }

    Object.assign(window, {
        focusTyping,
        setLanguage,
        setMode,
        toggleKeyMapping,
        openCustomModal,
        closeCustomModal,
        pasteFromClipboard,
        applyCustomPassage,
        resetLesson,
        finishTest
    });

    window.addEventListener('DOMContentLoaded', () => {
        const hiddenInput = getEl('hiddenInput');
        if (hiddenInput) {
            hiddenInput.addEventListener('paste', (e) => e.preventDefault());
            hiddenInput.addEventListener('keydown', (e) => {
                if (e.key === 'Shift') {
                    setPhysicalShiftState(e, true);
                    return;
                }
                if (e.key === 'Alt') {
                    e.preventDefault();
                    altSessionActive = true;
                    return;
                }
                if (isFinished || e.isComposing) return;

                // Capture multi-key Alt + Numpad sequence (e.g. Alt + 0151 -> —)
                if (e.altKey || altSessionActive) {
                    const numDigit = NUMPAD_CODE_TO_DIGIT[e.code];
                    if (numDigit !== undefined) {
                        e.preventDefault();
                        altBuffer = (altBuffer + numDigit).slice(-6);
                        const badge = getEl('fingerBadge');
                        if (badge) badge.textContent = `ALT+${altBuffer}`;
                        return;
                    }
                    if (['Control', 'Meta', 'Shift'].includes(e.key)) return;
                    e.preventDefault();
                    return;
                }

                if (['Control', 'Meta', 'CapsLock', 'Tab', 'Backspace'].includes(e.key)) {
                    e.preventDefault();
                    return;
                }
                if (e.code === 'Space') {
                    e.preventDefault();
                    tryCharInput(' ', ' ');
                    return;
                }
                if (e.key.length === 1) {
                    e.preventDefault();
                    const { ch, en } = getKeyFromEvent(e);
                    const expected = targetChars[cursorIndex];
                    if (ch === expected) tryCharInput(ch, en);
                    else if (e.key === expected) tryCharInput(e.key, en);
                    else flashWrong(en);
                }
            });

            hiddenInput.addEventListener('keyup', (e) => {
                if (e.key === 'Shift') setPhysicalShiftState(e, false);
                if (e.key === 'Alt' || e.code === 'AltLeft' || e.code === 'AltRight') {
                    if (altBuffer) {
                        const resolved = ALT_NUMPAD_MAP[altBuffer];
                        const lastBuf = altBuffer;
                        resetAltState();
                        if (resolved) {
                            tryCharInput(resolved, 'alt');
                        } else {
                            flashWrong('alt');
                            const badge = getEl('fingerBadge');
                            if (badge) badge.textContent = `Unknown ALT+${lastBuf}`;
                        }
                    } else {
                        resetAltState();
                        highlightNextKey();
                    }
                }
            });
        }

        window.addEventListener('blur', () => {
            getEl('shift-l')?.classList.remove('key-pressed');
            getEl('shift-r')?.classList.remove('key-pressed');
            resetAltState();
        });
        window.addEventListener('resize', () => {
            fitKeyboardToScreen();
            highlightNextKey();
        });

        setLanguage('mangal');
    });
})();
