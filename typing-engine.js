function getKeyFromEvent(e) {
    const en = window.CODE_TO_EN[e.code] || (e.key && e.key.length === 1 ? e.key.toLowerCase() : '');
    if (!keyMappingEnabled || currentLang === 'english') {
        return { ch: e.key, en };
    }
    const table = currentLang === 'krutidev' ? window.KRUTI_CODE_MAP : window.MANGAL_CODE_MAP;
    const modeTable = e.shiftKey ? table.shift : table.normal;
    const mapped = modeTable[e.code];
    return { ch: mapped || e.key, en };
}

function setPhysicalShiftState(e, isDown) {
    if (e.code === 'ShiftLeft') {
        document.getElementById('shift-l')?.classList.toggle('key-pressed', isDown);
    } else if (e.code === 'ShiftRight') {
        document.getElementById('shift-r')?.classList.toggle('key-pressed', isDown);
    }
}

hiddenInput.addEventListener('keydown', function(e) {
    if (e.key === 'Shift') {
        setPhysicalShiftState(e, true);
        return;
    }
    if (isFinished || e.isComposing) return;
    if (['Control', 'Alt', 'Meta', 'CapsLock', 'Tab', 'Backspace'].includes(e.key)) {
        e.preventDefault();
        return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.code === 'Space') {
        e.preventDefault();
        tryCharInput(' ', ' ');
        return;
    }

    if (e.key.length === 1) {
        e.preventDefault();
        const { ch, en } = getKeyFromEvent(e);
        const expected = targetChars[cursorIndex];

        // Agar Shift + key se mapped character match na kare, to raw e.key bhi check karo (IME / custom paste safety)
        if (ch === expected) {
            tryCharInput(ch, en);
        } else if (e.key === expected) {
            tryCharInput(e.key, en);
        } else {
            flashWrong(en);
        }
    }
});

hiddenInput.addEventListener('keyup', function(e) {
    if (e.key === 'Shift') {
        setPhysicalShiftState(e, false);
    }
});

window.addEventListener('blur', () => {
    document.getElementById('shift-l')?.classList.remove('key-pressed');
    document.getElementById('shift-r')?.classList.remove('key-pressed');
});
