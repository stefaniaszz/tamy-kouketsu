/* ==========================================================================
   CONFIGURACOES DO SITE — contatos, links e mensagens. EDITE AQUI.
   ========================================================================== */
window.CONFIG = {

  /* WhatsApp: DDI + DDD + numero, SO NUMEROS (sem +, espacos ou tracos).
     Informado: +55 48 99963-3286.  */
  whatsappNumero: '5548999633286',

  /* MENSAGEM DO WHATSAPP — montada com os dados que a cliente preenche no formulario
     (so nome e procedimento; o horario e combinado depois pela Tamy), para ela nao apagar nada na conversa.
     Marcadores: {nome} {servico}
     "\n" = quebra de linha; *texto* = negrito no WhatsApp; _texto_ = italico. */
  mensagens: {
    formulario: 'Olá, Tamy! Estou solicitando um agendamento.\n\n*Nome:* {nome}\n*Procedimento:* {servico}',
  },

  instagramProfissional: { usuario: 'tamymaquiadora_',    url: 'https://www.instagram.com/tamymaquiadora_/' },
  instagramEstudio:      { usuario: 'coworking_de_beleza', url: 'https://www.instagram.com/coworking_de_beleza/' },

  /* Cidade exibida na secao Localizacao. O endereco NAO e mostrado no site:
     ele e enviado na confirmacao do agendamento, pelo WhatsApp. */
  cidade: 'Torres/RS',

  /* Formas de pagamento (fonte: catalogo) */
  pagamento: ['Pix', 'Débito e crédito (taxa fixa de R$ 5,00 à vista)'],
};
