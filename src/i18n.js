'use strict';

var FB2I18N = (function() {
    var STRINGS = {
        en: {
            title: 'FB2 Reader',
            themeLabel: 'Theme',
            themeLight: 'Light',
            themeDark: 'Dark',
            themeSepia: 'Sepia',
            themeSlate: 'Slate',
            themeCustom: 'Custom',
            sectionTypography: 'Typography',
            fontLabel: 'Font',
            fontGeorgia: 'Georgia',
            fontTimes: 'Times New Roman',
            fontArial: 'Arial',
            fontVerdana: 'Verdana',
            fontCourier: 'Courier New',
            fontSystem: 'System UI',
            fontCustom: 'Custom...',
            customFontPlaceholder: 'e.g. "Open Sans", sans-serif',
            sizeLabel: 'Size',
            lineHeightLabel: 'Line height',
            alignLabel: 'Align',
            alignJustify: 'Justify',
            alignLeft: 'Left',
            alignRight: 'Right',
            alignCenter: 'Center',
            paraIndentLabel: 'Para indent',
            sectionColors: 'Colors',
            bgLabel: 'Background',
            textLabel: 'Text',
            linkLabel: 'Links',
            visitedLabel: 'Visited',
            sectionLayout: 'Page Layout',
            widthLabel: 'Width',
            marginLabel: 'Margin',
            paraGapLabel: 'Para gap',
            resetBtn: 'Reset to defaults',
            langBtn: 'RU'
        },
        ru: {
            title: 'FB2 Ридер',
            themeLabel: 'Тема',
            themeLight: 'Светлая',
            themeDark: 'Тёмная',
            themeSepia: 'Сепия',
            themeSlate: 'Сланец',
            themeCustom: 'Своя',
            sectionTypography: 'Типографика',
            fontLabel: 'Шрифт',
            fontGeorgia: 'Georgia',
            fontTimes: 'Times New Roman',
            fontArial: 'Arial',
            fontVerdana: 'Verdana',
            fontCourier: 'Courier New',
            fontSystem: 'Системный',
            fontCustom: 'Свой...',
            customFontPlaceholder: 'напр. "Open Sans", sans-serif',
            sizeLabel: 'Размер',
            lineHeightLabel: 'Межстрочный',
            alignLabel: 'Выравнивание',
            alignJustify: 'По ширине',
            alignLeft: 'Влево',
            alignRight: 'Вправо',
            alignCenter: 'По центру',
            paraIndentLabel: 'Абзацный отступ',
            sectionColors: 'Цвета',
            bgLabel: 'Фон',
            textLabel: 'Текст',
            linkLabel: 'Ссылки',
            visitedLabel: 'Посещённые',
            sectionLayout: 'Макет страницы',
            widthLabel: 'Ширина',
            marginLabel: 'Отступы',
            paraGapLabel: 'Интервал абзацев',
            resetBtn: 'Сбросить на умолчания',
            langBtn: 'EN'
        }
    };

    var currentLang = 'en';

    var STORAGE_KEY = 'fb2lang';

    function setLang(lang) {
        currentLang = lang;
    }

    function getLang() {
        return currentLang;
    }

    function t(key) {
        var dict = STRINGS[currentLang] || STRINGS.en;
        return dict[key] || key;
    }

    function toggleLang() {
        currentLang = (currentLang === 'en') ? 'ru' : 'en';
    }

    function applyToDOM() {
        var elements = document.querySelectorAll('[data-i18n]');
        for (var i = 0; i < elements.length; i++) {
            var el = elements[i];
            var key = el.getAttribute('data-i18n');
            var translation = t(key);

            if (el.tagName === 'INPUT' && el.type === 'text') {
                el.setAttribute('placeholder', translation);
            } else if (el.tagName === 'OPTION') {
                el.textContent = translation;
            } else if (el.tagName === 'BUTTON') {
                el.textContent = translation;
            } else {
                el.textContent = translation;
            }
        }
    }

    function loadLang() {
        try {
            return browser.storage.local.get(STORAGE_KEY).then(function(result) {
                currentLang = result[STORAGE_KEY] || 'en';
                return currentLang;
            }).catch(function() {
                currentLang = 'en';
                return currentLang;
            });
        } catch (e) {
            currentLang = 'en';
            return Promise.resolve(currentLang);
        }
    }

    function saveLang() {
        try {
            var obj = {};
            obj[STORAGE_KEY] = currentLang;
            return browser.storage.local.set(obj);
        } catch (e) {
            return Promise.resolve();
        }
    }

    return {
        t: t,
        setLang: setLang,
        getLang: getLang,
        toggleLang: toggleLang,
        loadLang: loadLang,
        saveLang: saveLang,
        applyToDOM: applyToDOM
    };
})();
