// O JavaScript é o "comportamento": faz as coisas acontecerem quando alguém clica.

const form = document.getElementById('form-agenda');
const campoDia = document.getElementById('dia');

// Não deixa escolher uma data que já passou
campoDia.min = new Date().toISOString().split('T')[0];

// Troque pelo número real (com 55 + DDD, só números). Este é fictício.
const WHATSAPP = '5511999999999';

// Botão fixo: abre uma conversa com mensagem de saudação
document.getElementById('whats-fixo').href =
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Olá! Vim pelo site e gostaria de mais informações.')}`;

form.addEventListener('submit', function (evento) {
  evento.preventDefault(); // impede a página de recarregar

  const nome = document.getElementById('nome').value;
  const servico = document.getElementById('servico').value;
  const hora = document.getElementById('hora').value;
  const [ano, mes, dia] = campoDia.value.split('-');

  const mensagem =
    `Olá! Sou ${nome} e gostaria de agendar *${servico}* ` +
    `no dia ${dia}/${mes}/${ano} às ${hora}.`;

  // Abre o WhatsApp já com a mensagem pronta
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`, '_blank');
});
