'use strict';

(function() {
    if (document.getElementById('fb2-content-wrapper')) return;

    var STORAGE_KEY = 'fb2settings';

    function buildWrapperHTML(cssVars, cssBaseUrl) {
        return (
            '<html xmlns="http://www.w3.org/1999/xhtml" ' +
            'xmlns:fb="http://www.gribuser.ru/xml/fictionbook/2.0">' +
            '<head>' +
            '<title>Untitled FB2</title>' +
            '<link rel="icon" sizes="16x16" href="' + cssBaseUrl + 'icons/icon-16.png" type="image/png" />' +
            '<link rel="icon" sizes="32x32" href="' + cssBaseUrl + 'icons/icon-16-2x.png" type="image/png" />' +
            '<link rel="stylesheet" href="' + cssBaseUrl + 'css/fb2.css" />' +
            '<link rel="stylesheet" href="' + cssBaseUrl + 'css/html.css" />' +
            '<link rel="stylesheet" href="' + cssBaseUrl + 'css/print.css" media="print" />' +
            '<style id="fb2-settings" type="text/css">' + cssVars + '</style>' +
            '</head>' +
            '<body>' +
            '<div id="contents"><div>\u00A7</div></div>' +
            '</body>' +
            '</html>'
        );
    }

    function getCSSBaseUrl() {
        try {
            return browser.runtime.getURL('');
        } catch (e) {
            return '';
        }
    }

    var cssBase = getCSSBaseUrl();
    var cssVars = FB2Settings.buildCSS(FB2Settings.DEFAULTS);

    browser.storage.local.get(STORAGE_KEY).then(function(result) {
        var userSettings = result[STORAGE_KEY];
        if (userSettings) {
            var merged = FB2Settings.mergeWithDefaults(userSettings);
            cssVars = FB2Settings.buildCSS(merged);
        }
        wrapDocument();
    }).catch(function() {
        wrapDocument();
    });

    function wrapDocument() {
        var parser = new DOMParser();
        var bookTree = document.documentElement;
        var htmlWrapper = buildWrapperHTML(cssVars, cssBase);
        var bookHTML = parser.parseFromString(htmlWrapper, 'application/xml');

        var titleTags = bookTree.getElementsByTagName('book-title');
        if (titleTags.length > 0) {
            var title = titleTags[0].textContent;
            var htmlTitle = bookHTML.getElementsByTagName('title')[0];
            if (htmlTitle) htmlTitle.textContent = title;
        }

        bookTree.appendChild(bookHTML.documentElement);
        FB2Tools.init(document);
    }
})();
