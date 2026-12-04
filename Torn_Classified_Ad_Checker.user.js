// ==UserScript==
// @name         Torn Classified Ad Checker
// @namespace    https://github.com/peetam22/Torn-Newspaper-Classified-Ad-Checker
// @version      1.6
// @description  Checks whether your classified advertisement is still active.
// @author       peeta22
// @homepageURL  https://github.com/peetam22/Torn-Newspaper-Classified-Ad-Checker
// @supportURL   https://github.com/peetam22/Torn-Newspaper-Classified-Ad-Checker/issues
// @updateURL    https://raw.githubusercontent.com/peetam22/Torn-Newspaper-Classified-Ad-Checker/main/Torn_Classified_Ad_Checker.user.js
// @downloadURL  https://raw.githubusercontent.com/peetam22/Torn-Newspaper-Classified-Ad-Checker/main/Torn_Classified_Ad_Checker.user.js
// @match        https://www.torn.com/newspaper_class.php*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    let playerID = null;
    let panel = null;
    let bottomReached = false;
    let scanTimer = null;
    let observer = null;

    // Create notification panel
    function createPanel() {
        const helpMessage = document.querySelector('.help-message');

        if (!helpMessage) return false;

        const rightMessage = helpMessage.querySelector('.message.right');

        if (!panel) {
            panel = document.createElement('div');
            panel.id = 'torn-classified-checker';

            panel.style.cssText = `
                float: left !important;
                width: 38% !important;
                min-height: 65px !important;
                margin: 8px 2% 8px 0 !important;
                transform: translateX(8px) !important;
                padding: 10px !important;
                box-sizing: border-box !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                text-align: center !important;
                border-radius: 4px !important;
                border: 2px solid #d5a33a !important;
                font-size: 14px !important;
                font-weight: bold !important;
                background: #333 !important;
                color: white !important;
            `;
        }

        if (panel.parentElement !== helpMessage) {
            helpMessage.insertBefore(
                panel,
                rightMessage || helpMessage.firstChild
            );
        }

        return true;
    }

    // Display notification
    function showStatus(message, color) {
        if (!createPanel()) return;

        if (
            panel.dataset.message === message &&
            panel.dataset.color === color &&
            panel.textContent === message
        ) return;

        panel.dataset.message = message;
        panel.dataset.color = color;
        panel.textContent = message;

        // Apply color to the entire border
        panel.style.setProperty(
            'border',
            `2px solid ${color}`,
            'important'
        );
    }

    // Get current player's ID
    function getPlayerID() {
        const link = document.querySelector(
            'a[aria-label^="Name:"][href*="profiles.php"]'
        );

        if (!link) return null;

        const url = new URL(link.href, location.origin);

        return url.searchParams.get('XID');
    }

    // Check classified advertisements
    function checkAdvertisements() {
        if (!playerID) {
            playerID = getPlayerID();
        }

        if (!playerID) {
            showStatus(
                'Unable to identify your player ID.',
                '#d5a33a'
            );
            return;
        }

        const links = document.querySelectorAll(
            'a[href*="profiles.php"]'
        );

        let found = false;

        for (const link of links) {
            const url = new URL(link.href, location.origin);
            const advertiserID = url.searchParams.get('XID');

            // Only match actual advertisement links
            if (
                advertiserID === playerID &&
                new RegExp(`\\\\[\\\\s*${playerID}\\\\s*\\\\]`).test(
                    link.textContent
                )
            ) {
                found = true;
                break;
            }
        }

        if (found) {
            showStatus(
                '✓ Your classified advertisement is ACTIVE!',
                '#36a852'
            );
        } else if (bottomReached) {
            showStatus(
                '✗ No active classified advertisement found. You need to create a new one!',
                '#d94343'
            );
        } else {
            showStatus(
                'Checking classified advertisements...',
                '#d5a33a'
            );
        }
    }

    // Check if bottom of page is reached
    function checkScrollPosition() {
        const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 100;

        if (atBottom && !bottomReached) {
            bottomReached = true;
            scheduleScan();
        }
    }

    // Schedule scan
    function scheduleScan() {
        clearTimeout(scanTimer);

        scanTimer = setTimeout(() => {
            createPanel();
            checkAdvertisements();
        }, 500);
    }

    // Watch for advertisements loading
    function observePage() {
        if (observer) observer.disconnect();

        observer = new MutationObserver((mutations) => {
            const relevantChange = mutations.some(mutation => {
                if (
                    panel &&
                    (
                        mutation.target === panel ||
                        panel.contains(mutation.target)
                    )
                ) {
                    return false;
                }

                return true;
            });

            if (relevantChange) {
                scheduleScan();
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // Initialize script
    function initialize() {
        playerID = getPlayerID();

        if (!playerID || !createPanel()) {
            setTimeout(initialize, 500);
            return;
        }

        checkAdvertisements();
        observePage();

        window.addEventListener(
            'scroll',
            checkScrollPosition
        );

        checkScrollPosition();
    }

    initialize();

})();
