'use strict';

(function() {
    var STORAGE_KEY = 'fb2settings';

    var els = {
        theme: document.getElementById('theme'),
        fontFamily: document.getElementById('fontFamily'),
        customFontRow: document.getElementById('customFontRow'),
        customFont: document.getElementById('customFont'),
        fontSize: document.getElementById('fontSize'),
        fontSizeVal: document.getElementById('fontSizeVal'),
        lineHeight: document.getElementById('lineHeight'),
        lineHeightVal: document.getElementById('lineHeightVal'),
        textAlign: document.getElementById('textAlign'),
        paraIndent: document.getElementById('paraIndent'),
        paraIndentVal: document.getElementById('paraIndentVal'),
        bgSwatch: document.getElementById('bgSwatch'),
        bgColor: document.getElementById('bgColor'),
        textSwatch: document.getElementById('textSwatch'),
        textColor: document.getElementById('textColor'),
        linkSwatch: document.getElementById('linkSwatch'),
        linkColor: document.getElementById('linkColor'),
        linkVisitedSwatch: document.getElementById('linkVisitedSwatch'),
        linkVisitedColor: document.getElementById('linkVisitedColor'),
        colorPalette: document.getElementById('colorPalette'),
        pageWidth: document.getElementById('pageWidth'),
        pageWidthVal: document.getElementById('pageWidthVal'),
        marginTop: document.getElementById('marginTop'),
        marginTopVal: document.getElementById('marginTopVal'),
        paraSpacing: document.getElementById('paraSpacing'),
        paraSpacingVal: document.getElementById('paraSpacingVal'),
        resetBtn: document.getElementById('resetBtn'),
        langBtn: document.getElementById('langBtn')
    };

    var activeColorField = null;
    var currentSettings = null;

    function readForm() {
        var fontFamily = els.fontFamily.value;
        if (fontFamily === 'custom') {
            fontFamily = els.customFont.value.trim() || 'Georgia, serif';
        }

        return {
            theme: els.theme.value,
            bg: els.bgColor.value,
            text: els.textColor.value,
            link: els.linkColor.value,
            linkVisited: els.linkVisitedColor.value,
            fontFamily: fontFamily,
            fontSize: parseInt(els.fontSize.value, 10),
            lineHeight: parseFloat(els.lineHeight.value) / 10,
            textAlign: els.textAlign.value,
            pageWidth: parseInt(els.pageWidth.value, 10),
            marginTop: parseInt(els.marginTop.value, 10) / 10,
            marginBottom: parseInt(els.marginTop.value, 10) / 10,
            paraSpacing: parseInt(els.paraSpacing.value, 10) / 10,
            paraIndent: parseInt(els.paraIndent.value, 10) / 10
        };
    }

    function writeForm(settings) {
        setColor(els.bgSwatch, els.bgColor, settings.bg || '#faf8f5');
        setColor(els.textSwatch, els.textColor, settings.text);
        setColor(els.linkSwatch, els.linkColor, settings.link);
        setColor(els.linkVisitedSwatch, els.linkVisitedColor, settings.linkVisited);

        var fontFamily = settings.fontFamily;
        var knownFonts = [
            'Georgia, "Times New Roman", serif',
            '"Times New Roman", Times, serif',
            'Arial, Helvetica, sans-serif',
            'Verdana, Geneva, sans-serif',
            '"Courier New", Courier, monospace',
            'system-ui, sans-serif'
        ];

        if (knownFonts.indexOf(fontFamily) !== -1) {
            els.fontFamily.value = fontFamily;
            els.customFontRow.hidden = true;
        } else {
            els.fontFamily.value = 'custom';
            els.customFont.value = fontFamily;
            els.customFontRow.hidden = false;
        }

        els.fontSize.value = settings.fontSize;
        els.fontSizeVal.textContent = settings.fontSize + 'px';

        els.lineHeight.value = Math.round(settings.lineHeight * 10);
        els.lineHeightVal.textContent = settings.lineHeight.toFixed(1);

        els.textAlign.value = settings.textAlign;

        els.paraIndent.value = Math.round(settings.paraIndent * 10);
        els.paraIndentVal.textContent = settings.paraIndent.toFixed(1) + 'em';

        els.pageWidth.value = settings.pageWidth;
        els.pageWidthVal.textContent = settings.pageWidth + 'em';

        els.marginTop.value = Math.round(settings.marginTop * 10);
        els.marginTopVal.textContent = settings.marginTop.toFixed(1) + 'em';

        els.paraSpacing.value = Math.round(settings.paraSpacing * 10);
        els.paraSpacingVal.textContent = settings.paraSpacing.toFixed(1) + 'em';

        var detected = FB2Settings.detectTheme(settings);
        els.theme.value = detected;
    }

    function saveAndApply() {
        var settings = readForm();
        var themeName = settings.theme;

        var fullSettings = {};

        if (themeName !== 'custom') {
            var preset = FB2Settings.applyPreset(themeName);
            if (preset) {
                var key;
                for (key in preset) {
                    if (preset.hasOwnProperty(key)) {
                        fullSettings[key] = preset[key];
                    }
                }
            }
        } else {
            var accentKeys = [
                'citeBg', 'citeBorder', 'tableBorder', 'noteBg',
                'noteBorder', 'noteShadow', 'tocBg', 'tocBorder',
                'tocText', 'tocHoverBg', 'tocShadow'
            ];
            for (var a = 0; a < accentKeys.length; a++) {
                var ak = accentKeys[a];
                if (currentSettings && currentSettings[ak] !== undefined) {
                    fullSettings[ak] = currentSettings[ak];
                }
            }
        }

        var userKeys = [
            'bg', 'text', 'link', 'linkVisited', 'fontFamily', 'fontSize',
            'lineHeight', 'textAlign', 'pageWidth', 'marginTop', 'marginBottom',
            'paraSpacing', 'paraIndent'
        ];
        for (var j = 0; j < userKeys.length; j++) {
            var k = userKeys[j];
            fullSettings[k] = settings[k];
        }

        currentSettings = fullSettings;
        applyToCurrentTab(fullSettings);
    }

    function applyToCurrentTab(settings) {
        browser.runtime.sendMessage({
            action: 'applySettings',
            settings: settings
        }).catch(function() {});
    }

    function applyTheme(name) {
        if (name === 'custom') return;

        var preset = FB2Settings.applyPreset(name);
        if (!preset) return;

        setColor(els.bgSwatch, els.bgColor, preset.bg);
        setColor(els.textSwatch, els.textColor, preset.text);
        setColor(els.linkSwatch, els.linkColor, preset.link);
        setColor(els.linkVisitedSwatch, els.linkVisitedColor, preset.linkVisited);

        els.theme.value = name;
        saveAndApply();
    }

    function resetToDefaults() {
        writeForm(FB2Settings.DEFAULTS);
        els.theme.value = 'light';
        debouncedSave();
    }

    var saveTimeout = null;
    function debouncedSave() {
        if (saveTimeout) clearTimeout(saveTimeout);
        saveTimeout = setTimeout(saveAndApply, 200);
    }

    window.addEventListener('unload', function() {
        if (saveTimeout) {
            clearTimeout(saveTimeout);
            saveTimeout = null;
            saveAndApply();
        }
    });

    els.theme.addEventListener('change', function() {
        applyTheme(els.theme.value);
    });

    els.fontFamily.addEventListener('change', function() {
        if (els.fontFamily.value === 'custom') {
            els.customFontRow.hidden = false;
            els.customFont.focus();
        } else {
            els.customFontRow.hidden = true;
        }
        debouncedSave();
    });

    els.customFont.addEventListener('input', function() {
        debouncedSave();
    });

    els.fontSize.addEventListener('input', function() {
        els.fontSizeVal.textContent = els.fontSize.value + 'px';
        debouncedSave();
    });

    els.lineHeight.addEventListener('input', function() {
        els.lineHeightVal.textContent = (parseInt(els.lineHeight.value, 10) / 10).toFixed(1);
        debouncedSave();
    });

    els.textAlign.addEventListener('change', function() {
        debouncedSave();
    });

    els.paraIndent.addEventListener('input', function() {
        els.paraIndentVal.textContent = (parseInt(els.paraIndent.value, 10) / 10).toFixed(1) + 'em';
        debouncedSave();
    });

    els.pageWidth.addEventListener('input', function() {
        els.pageWidthVal.textContent = els.pageWidth.value + 'em';
        debouncedSave();
    });

    els.marginTop.addEventListener('input', function() {
        var val = (parseInt(els.marginTop.value, 10) / 10).toFixed(1);
        els.marginTopVal.textContent = val + 'em';
        debouncedSave();
    });

    els.paraSpacing.addEventListener('input', function() {
        var val = (parseInt(els.paraSpacing.value, 10) / 10).toFixed(1);
        els.paraSpacingVal.textContent = val + 'em';
        debouncedSave();
    });

    function setColor(swatch, hexField, color) {
        swatch.style.background = color;
        hexField.value = color;
    }

    function markCustomTheme() {
        if (els.theme.value !== 'custom') {
            els.theme.value = 'custom';
        }
    }

    function doSaveNow() {
        var settings = readForm();

        if (currentSettings) {
            var accentKeys = ['citeBg', 'citeBorder', 'tableBorder', 'noteBg',
                              'noteBorder', 'noteShadow', 'tocBg', 'tocBorder',
                              'tocText', 'tocHoverBg', 'tocShadow'];
            for (var a = 0; a < accentKeys.length; a++) {
                if (currentSettings[accentKeys[a]] !== undefined) {
                    settings[accentKeys[a]] = currentSettings[accentKeys[a]];
                }
            }
        }

        currentSettings = settings;

        var obj = {};
        obj[STORAGE_KEY] = settings;
        browser.storage.local.set(obj).catch(function() {});

        browser.runtime.sendMessage({
            action: 'applySettings',
            settings: settings
        }).catch(function() {});
    }

    function showPalette(hexField) {
        activeColorField = hexField;
        els.colorPalette.hidden = false;
    }

    function hidePalette() {
        els.colorPalette.hidden = true;
        activeColorField = null;
    }

    function applyPaletteColor(color) {
        if (!activeColorField) return;
        activeColorField.value = color;
        if (activeColorField === els.bgColor) els.bgSwatch.style.background = color;
        else if (activeColorField === els.textColor) els.textSwatch.style.background = color;
        else if (activeColorField === els.linkColor) els.linkSwatch.style.background = color;
        else if (activeColorField === els.linkVisitedColor) els.linkVisitedSwatch.style.background = color;
        markCustomTheme();
        doSaveNow();
        hidePalette();
    }

    function setupColorField(swatch, hexField) {
        swatch.addEventListener('click', function() {
            showPalette(hexField);
        });

        hexField.addEventListener('input', function() {
            var val = hexField.value.trim();
            if (/^#[0-9a-fA-F]{6}$/.test(val)) {
                swatch.style.background = val;
            }
            markCustomTheme();
            debouncedSave();
        });
    }

    setupColorField(els.bgSwatch, els.bgColor);
    setupColorField(els.textSwatch, els.textColor);
    setupColorField(els.linkSwatch, els.linkColor);
    setupColorField(els.linkVisitedSwatch, els.linkVisitedColor);

    els.colorPalette.addEventListener('click', function(e) {
        var cell = e.target.closest('.palette-cell');
        if (cell) {
            var color = cell.getAttribute('data-color');
            if (color) applyPaletteColor(color);
        }
    });

    document.addEventListener('click', function(e) {
        if (activeColorField && !els.colorPalette.contains(e.target) && e.target !== activeColorField) {
            var swatches = [els.bgSwatch, els.textSwatch, els.linkSwatch, els.linkVisitedSwatch];
            var onSwatch = false;
            for (var s = 0; s < swatches.length; s++) {
                if (swatches[s] && swatches[s].contains(e.target)) { onSwatch = true; break; }
            }
            if (!onSwatch) hidePalette();
        }
    });

    els.resetBtn.addEventListener('click', resetToDefaults);

    els.langBtn.addEventListener('click', function() {
        FB2I18N.toggleLang();
        FB2I18N.applyToDOM();
        FB2I18N.saveLang();
    });

    FB2I18N.loadLang().then(function() {
        FB2I18N.applyToDOM();
        return browser.storage.local.get(STORAGE_KEY);
    }).then(function(result) {
        var saved = result[STORAGE_KEY];
        if (saved) {
            currentSettings = saved;
            writeForm(saved);
        } else {
            currentSettings = FB2Settings.DEFAULTS;
            writeForm(FB2Settings.DEFAULTS);
        }
    }).catch(function() {
        FB2I18N.applyToDOM();
        currentSettings = FB2Settings.DEFAULTS;
        writeForm(FB2Settings.DEFAULTS);
    });
})();
