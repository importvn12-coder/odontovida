const services = [
  ['prev','Limpeza dental','Profilaxia completa, polimento e orientação personalizada.','A partir de R$120','🦷'],
  ['est','Clareamento','Clareamento profissional com protocolo seguro e acompanhamento.','A partir de R$350','✨'],
  ['cir','Implante dentário','Reposição de dentes com planejamento digital e materiais premium.','A partir de R$1.800','💎'],
  ['est','Ortodontia','Aparelhos fixos e alinhadores para corrigir sorriso e mordida.','A partir de R$180/mês','😁'],
  ['cir','Tratamento de canal','Tratamento endodôntico com anestesia moderna e foco em conforto.','A partir de R$480','🔬'],
  ['inf','Odontopediatria','Atendimento leve e cuidadoso para crianças.','A partir de R$100','👶']
];

const doctors = [
  ['Dra. Mariana Costa','Clínica geral e estética','MC'],
  ['Dr. Rafael Souza','Implantodontia e cirurgia','RS'],
  ['Dra. Juliana Melo','Ortodontia e infantil','JM'],
  ['Dr. André Lima','Endodontia','AL']
];

function renderServices(filter = 'all') {
  const items = services.filter(item => filter === 'all' || item[0] === filter);
  document.getElementById('services').innerHTML = items.map(item => `
    <article class="card">
      <div class="service-art">${item[4]}</div>
      <div class="card-body">
        <h3>${item[1]}</h3>
        <p>${item[2]}</p>
        <div class="meta">
          <span class="price">${item[3]}</span>
          <button class="ghost" onclick="selectService('${item[1]}')">Agendar</button>
        </div>
      </div>
    </article>
  `).join('');
}

function renderTeam() {
  document.getElementById('team').innerHTML = doctors.map(doc => `
    <article class="doctor">
      <div class="portrait">${doc[2]}</div>
      <div>
        <h3>${doc[0]}</h3>
        <p>${doc[1]}</p>
      </div>
    </article>
  `).join('');
}

function goToBooking() {
  document.getElementById('agendar').scrollIntoView({behavior:'smooth'});
}

function selectService(name) {
  document.getElementById('servico').value = name;
  goToBooking();
  toast(`Serviço selecionado: ${name}`);
}

function submitBooking(event) {
  event.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const servico = document.getElementById('servico').value;
  const data = document.getElementById('data').value.split('-').reverse().join('/');
  toast(`${nome}, solicitação recebida para ${servico} em ${data}.`);
  event.target.reset();
  setMinDate();
}

function toast(message) {
  const element = document.getElementById('toast');
  element.textContent = message;
  element.style.display = 'block';
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => element.style.display = 'none', 3600);
}

function setMinDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  document.getElementById('data').min = `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}

document.querySelectorAll('.chip').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    renderServices(button.dataset.filter);
  });
});

renderServices();
renderTeam();
setMinDate();
