'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const faqButtons = document.querySelectorAll('.faq-question');

  faqButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('aria-controls');
      if (!targetId) return;

      const answer = document.getElementById(targetId);
      if (!answer) return;

      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      const nextState = !isExpanded;

      button.setAttribute('aria-expanded', String(nextState));
      answer.hidden = !nextState;

      const icon = button.querySelector('.faq-icon');
      if (icon) {
        icon.textContent = nextState ? '−' : '+';
      }
    });
  });
});
