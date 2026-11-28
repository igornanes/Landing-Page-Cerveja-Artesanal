document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('f');
  const okBox = document.getElementById('ok');
  if (!form || !okBox) return;

  okBox.setAttribute('role', 'status');
  okBox.setAttribute('aria-live', 'polite');

  // Cole aqui a Access Key gerada no Web3Forms
  const WEB3FORMS_ACCESS_KEY = '595baaa0-94d4-496b-b82c-ae063e0a43a6';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : '';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';
    }

    const payload = Object.fromEntries(new FormData(form).entries());
    payload.access_key = WEB3FORMS_ACCESS_KEY;
    payload.subject = 'Novo contato no site — Cerveja de Batata-Doce';
    payload.from_name = 'Landing Page Cerveja de Batata-Doce';

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.message || `HTTP ${res.status}`);
      }

      form.style.display = 'none';
      okBox.style.display = 'block';
    } catch (err) {
      console.error('Erro ao enviar formulário:', err);
      alert('Não foi possível enviar agora. Tente novamente em instantes.');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });
});