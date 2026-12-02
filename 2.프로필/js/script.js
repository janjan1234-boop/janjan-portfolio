/* global jQuery */
jQuery(function ($) {
    const projectPopup = document.getElementById('project-popup');
    const buttons = document.querySelectorAll('.web_btn, .pro_btn, .pdf_btn');
    let popupTrigger = null;

   if (projectPopup) {
        buttons.forEach(function (button) {
            button.addEventListener('click', function () {
                popupTrigger = button;
                if (!projectPopup.open) projectPopup.showModal();
            });
        });

        projectPopup.addEventListener('close', function () {
            if (popupTrigger) popupTrigger.focus();
        });
    }

    $('.popup-img').click(function () {
        const number = 4;

        if (number % 2 === 0) {
            console.log('짝수');
        } else {
            console.log('홀수');
        }
    });
});

