document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('adoptionForm');
  if (!form) return;
  const feedback = document.getElementById('adoptionFeedback');
  const button = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const message = form.message.value.trim();
    if (message.length < 15) { feedback.textContent = 'Please write at least 15 characters about the home you can offer.'; feedback.className = 'form-feedback error-text'; return; }
    button.disabled = true; button.classList.add('is-loading'); feedback.textContent = 'Sending your request…';
    try {
      const response = await fetch(`/api/pets/${form.dataset.petId}/adopt`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ message }) });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || 'Could not send request.');
      feedback.textContent = result.message; feedback.className = 'form-feedback success-text';
      form.innerHTML = `<div class="notice notice-success">${result.message}</div><a class="btn btn-outline btn-full" href="/dashboard/requests">View my requests</a>`;
    } catch (error) { feedback.textContent = error.message; feedback.className = 'form-feedback error-text'; button.disabled = false; button.classList.remove('is-loading'); }
  });
});
