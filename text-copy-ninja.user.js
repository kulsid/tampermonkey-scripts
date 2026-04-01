// ==UserScript==
// @name         Text Copy Ninja
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Shows a clipboard icon to copy text when highlighted on Amazon pages
// @author       kulsid@
// @match        https://*.google.com/*
// @match        https://*.amazon.com/*
// @grant        none
// @downloadURL  https://github.com/kulsid/tampermonkey-scripts/blob/main/text-copy-ninja.user.js
// @updateURL    https://github.com/kulsid/tampermonkey-scripts/blob/main/text-copy-ninja.user.js
// ==/UserScript==

(function() {
    'use strict';

    // Create the copy button element
    const copyButton = document.createElement('div');
    copyButton.innerHTML = '📄 Copy'; //'<i class="fas fa-copy"></i>';
    copyButton.style.cssText = `
        position: absolute;
        background: #000000ff;
        color: white;
        border: none;
        border-radius: 2px;
        padding: 4px;
        cursor: pointer;
        font-size: 11px;
        z-index: 10000;
        display: none;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        user-select: none;
        transition: all 0.2s ease;
    `;

    // Add hover effect
    copyButton.addEventListener('mouseenter', function() {
        this.style.background = '#37475A';
        this.style.transform = 'scale(1.1)';
    });

    copyButton.addEventListener('mouseleave', function() {
        this.style.background = '#232F3E';
        this.style.transform = 'scale(1)';
    });

    // Add the button to the page
    document.body.appendChild(copyButton);

    let selectedText = '';

    // Function to show the copy button
    function showCopyButton(x, y, text) {
        selectedText = text;
        copyButton.style.left = (x + 10) + 'px';
        copyButton.style.top = (y - 40) + 'px';
        copyButton.style.display = 'block';
    }

    // Function to hide the copy button
    function hideCopyButton() {
        copyButton.style.display = 'none';
        selectedText = '';
    }

    // Handle text selection
    document.addEventListener('mouseup', function(e) {
        setTimeout(function() {
            const selection = window.getSelection();
            const text = selection.toString().trim();

            if (text.length > 0) {
                const range = selection.getRangeAt(0);
                const rect = range.getBoundingClientRect();
                showCopyButton(
                    rect.left + (rect.width / 2),
                    rect.top + window.scrollY,
                    text
                );
            } else {
                hideCopyButton();
            }
        }, 10);
    });

    // Copy functionality
    copyButton.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();

        if (selectedText && navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(selectedText).then(function() {
                showCopyFeedback();
            });
        }
    });

    // Show copy feedback
    function showCopyFeedback() {
        const originalContent = copyButton.innerHTML;
        copyButton.innerHTML = '✅';
        copyButton.style.background = '#28a745';

        setTimeout(function() {
            copyButton.innerHTML = originalContent;
            copyButton.style.background = '#000000ff';
            hideCopyButton();
        }, 1000);
    }

    // Hide button when clicking elsewhere
    document.addEventListener('click', function(e) {
        if (e.target !== copyButton) {
            const selection = window.getSelection();
            if (selection.toString().trim() === '') {
                hideCopyButton();
            }
        }
    });

    // Hide button when scrolling
    document.addEventListener('scroll', function() {
        if (copyButton.style.display === 'block') {
            hideCopyButton();
        }
    });

    // Handle window resize
    window.addEventListener('resize', function() {
        if (copyButton.style.display === 'block') {
            hideCopyButton();
        }
    });

})();
