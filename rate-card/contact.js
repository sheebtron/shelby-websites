const dialog = document.querySelector('#email-dialog');
document.querySelectorAll('.email-trigger').forEach(button => button.addEventListener('click', () => dialog.showModal()));
document.querySelector('.custom-quote').addEventListener('click', () => {
  document.querySelector('#email-subject').value = 'Custom quote';
  document.querySelector('#email-message').value = '[Insert brand/name here]';
  dialog.showModal();
});
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.querySelector('#email-form').addEventListener('submit', event => {
  event.preventDefault();
  const subject = document.querySelector('#email-subject').value.trim();
  const body = document.querySelector('#email-message').value.trim();
  window.location.href = `mailto:shelby@lockedn.gg?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  dialog.close();
});
