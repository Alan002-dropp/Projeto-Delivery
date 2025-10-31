// Seleciona o elemento principal
const app = document.getElementById('app');
app.classList.add('container'); // aplica o layout lateral

// ===== SEÇÃO DE INFORMAÇÕES =====
const infoSection = document.createElement('section');
infoSection.classList.add('info');

// Logo
const logoDiv = document.createElement('div');
logoDiv.classList.add('logo');
const logoImg = document.createElement('img');
logoImg.src = 'logo.png';
logoImg.alt = 'Logo Blue Delivery';
logoDiv.appendChild(logoImg);

// Título
const titulo = document.createElement('h1');
titulo.textContent = 'Blue Delivery';
titulo.style.fontFamily = "'Pacifico', cursive";

// Texto descritivo
const descricao = document.createElement('p');
descricao.textContent =
  'Junte-se a milhares de clientes que já descobriram a melhor experiência de delivery da cidade.';

// Lista de benefícios
const lista = document.createElement('ul');
const beneficios = [
  {
    titulo: 'Ofertas Exclusivas',
    texto: 'Descontos especiais e promoções apenas para membros cadastrados.'
  },
  {
    titulo: 'Endereços Salvos',
    texto: 'Salve seus endereços favoritos para pedidos mais rápidos.'
  },
  {
    titulo: 'Histórico de Pedidos',
    texto: 'Acompanhe seus pedidos e refaça seus pratos favoritos facilmente.'
  }
];

beneficios.forEach(b => {
  const li = document.createElement('li');
  const strong = document.createElement('strong');
  strong.textContent = b.titulo;
  li.appendChild(strong);
  li.appendChild(document.createTextNode(b.texto));
  lista.appendChild(li);
});

// Monta a seção de informações
infoSection.appendChild(logoDiv);
infoSection.appendChild(titulo);
infoSection.appendChild(descricao);
infoSection.appendChild(lista);

// ===== SEÇÃO DO FORMULÁRIO =====
const formSection = document.createElement('section');
formSection.classList.add('form-section');

// Formulário
const form = document.createElement('form');
form.id = 'signupForm';
form.autocomplete = 'off';

// Indicador de etapas
const stepIndicator = document.createElement('div');
stepIndicator.classList.add('step-indicator');
['1', '2', '3'].forEach((num, i) => {
  const step = document.createElement('div');
  step.classList.add('step');
  if (i === 0) step.classList.add('current');
  step.textContent = num;
  stepIndicator.appendChild(step);
});
form.appendChild(stepIndicator);

// Título e subtítulo
const formTitle = document.createElement('h2');
formTitle.textContent = 'Criar sua conta';
form.appendChild(formTitle);

const formText = document.createElement('p');
formText.textContent = 'Preencha seus dados para começar';
form.appendChild(formText);

// Campos do formulário
const campos = [
  { id: 'nome', label: 'Nome completo', type: 'text', placeholder: 'Digite seu nome completo' },
  { id: 'email', label: 'Endereço de email', type: 'email', placeholder: 'Digite seu email' },
  { id: 'telefone', label: 'Telefone celular', type: 'tel', placeholder: '(11) 99999-9999' },
  { id: 'senha', label: 'Senha', type: 'password', placeholder: 'Crie uma senha segura' },
  { id: 'confirmarSenha', label: 'Confirmar senha', type: 'password', placeholder: 'Confirme sua senha' }
];

campos.forEach(campo => {
  const label = document.createElement('label');
  label.htmlFor = campo.id;
  label.textContent = campo.label;
  const input = document.createElement('input');
  input.type = campo.type;
  input.id = campo.id;
  input.name = campo.id;
  input.placeholder = campo.placeholder;
  input.required = true;
  form.appendChild(label);
  form.appendChild(input);
});

// Checkboxes
const termosLabel = document.createElement('label');
termosLabel.classList.add('checkbox-label');
const termosInput = document.createElement('input');
termosInput.type = 'checkbox';
termosInput.id = 'termos';
termosInput.required = true;
termosLabel.appendChild(termosInput);
termosLabel.innerHTML += ` Eu concordo com os <a href="#">Termos de Uso</a> e <a href="#">Política de Privacidade</a> do Blue Delivery.`;
form.appendChild(termosLabel);

const ofertasLabel = document.createElement('label');
ofertasLabel.classList.add('checkbox-label');
const ofertasInput = document.createElement('input');
ofertasInput.type = 'checkbox';
ofertasInput.id = 'ofertas';
ofertasLabel.appendChild(ofertasInput);
ofertasLabel.appendChild(document.createTextNode(' Quero receber ofertas exclusivas e novidades por email e SMS.'));
form.appendChild(ofertasLabel);

// Botão principal
const btnCriar = document.createElement('button');
btnCriar.type = 'submit';
btnCriar.classList.add('btn-primary');
btnCriar.textContent = 'Criar minha conta';
form.appendChild(btnCriar);

// Divisor
const divisor = document.createElement('div');
divisor.classList.add('divider');
divisor.textContent = 'ou cadastre-se com';
form.appendChild(divisor);

// Botões alternativos
const btnGoogle = document.createElement('button');
btnGoogle.type = 'button';
btnGoogle.classList.add('btn-outline', 'google-btn');
btnGoogle.textContent = 'Continuar com Google';
form.appendChild(btnGoogle);

const btnApple = document.createElement('button');
btnApple.type = 'button';
btnApple.classList.add('btn-outline', 'apple-btn');
btnApple.textContent = 'Continuar com Apple';
form.appendChild(btnApple);

// Link login
const loginLink = document.createElement('p');
loginLink.classList.add('login-link');
loginLink.innerHTML = 'Já tem uma conta? <a href="#">Fazer login</a>';
form.appendChild(loginLink);

// Adc o formulário 
formSection.appendChild(form);

// ===== Junta tudo no app =====
app.appendChild(infoSection);
app.appendChild(formSection);

// ===== Validação do formulário =====
document.getElementById('signupForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const senha = document.getElementById('senha').value;
  const confirmarSenha = document.getElementById('confirmarSenha').value;

  if (senha !== confirmarSenha) {
    alert('As senhas não coincidem!');
    return;
  }

  if (!document.getElementById('termos').checked) {
    alert('Você deve concordar com os Termos de Uso e Política de Privacidade.');
    return;
  }

  alert('Conta criada com sucesso!');
  this.reset();
});

