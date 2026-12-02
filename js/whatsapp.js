/* Utilitarios do WhatsApp. Configuracao: js/config.js
   Os botoes "Agendar" abrem a janela de preenchimento (js/agendamento.js), que envia a mensagem. */
(function () {
  const C = window.CONFIG || {};
  const numero = String(C.whatsappNumero || '').replace(/\D/g, '');

  // Troca {marcadores} pelos valores; o que faltar fica em branco.
  const montar = (modelo, v) => String(modelo || '').replace(/\{(\w+)\}/g, (_, k) => (v && v[k]) || '');
  window.linkWhatsApp = (modelo, valores) => `https://wa.me/${numero}?text=${encodeURIComponent(montar(modelo, valores))}`;
  window.temWhatsApp = () => Boolean(numero);

  if (!numero) console.warn('WhatsApp: preencha "whatsappNumero" em js/config.js');

  /* Chamada "Agende seu horario" do botao flutuante: aparece sozinha depois de ~2,5 s, com entrada suave.
     O "x" fecha so a chamada (o botao continua visivel); a escolha vale ate fechar a aba (sessionStorage). */
  const chamada = document.getElementById('whatsapp-chamada');
  if (chamada) {
    const CHAVE = 'wa-chamada-fechada';
    let fechada = false;
    try { fechada = sessionStorage.getItem(CHAVE) === '1'; } catch (e) { /* armazenamento indisponivel: segue sem lembrar */ }
    if (!fechada) setTimeout(() => chamada.classList.add('visivel'), 2500);
    chamada.querySelector('.whatsapp-flutuante__fechar').addEventListener('click', () => {
      chamada.classList.remove('visivel');
      try { sessionStorage.setItem(CHAVE, '1'); } catch (e) { /* idem */ }
    });
  }
})();
