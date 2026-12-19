document.addEventListener('DOMContentLoaded', () => {
  const feedback = document.getElementById('requestFeedback');
  document.querySelectorAll('[data-request-action]').forEach(button => button.addEventListener('click', async () => {
    const status = button.dataset.requestAction;
    const id = button.dataset.requestId;
    if (status === 'rejected' && !confirm('Decline this adoption request?')) return;
    button.disabled = true;
    try {
      const response = await fetch(`/api/adoption-requests/${id}/status`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ status }) });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || 'Could not update request.');
      const card = button.closest('.request-card');
      const pill = card.querySelector('.status');
      pill.textContent = result.status; pill.className = `status status-${result.status}`;
      card.querySelector('.request-actions').remove();
      feedback.textContent = result.message; feedback.className = 'form-feedback success-text';
    } catch (error) { feedback.textContent = error.message; feedback.className = 'form-feedback error-text'; button.disabled = false; }
  }));
});
