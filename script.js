const PHONE = '5511971249331';
const DEFAULT_MESSAGE = 'Olá! Vi o site da SX ImobiVision e gostaria de receber uma amostra para um imóvel.';

function waLink(message = DEFAULT_MESSAGE) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.header');
  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  toggle?.addEventListener('click', () => {
    links?.classList.toggle('open');
    toggle.setAttribute('aria-expanded', links?.classList.contains('open') ? 'true' : 'false');
  });
  links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

  document.querySelectorAll('[data-whatsapp]').forEach(link => {
    const msg = link.getAttribute('data-whatsapp') || DEFAULT_MESSAGE;
    link.setAttribute('href', waLink(msg));
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener');
  });

  document.querySelectorAll('.compare').forEach(compare => {
    const range = compare.querySelector('input[type="range"]');
    const after = compare.querySelector('.after-image');
    const line = compare.querySelector('.compare-line');
    const handle = compare.querySelector('.compare-handle');
    const update = value => {
      const v = Number(value);
      after.style.clipPath = `inset(0 0 0 ${v}%)`;
      line.style.left = `${v}%`;
      handle.style.left = `${v}%`;
    };
    range?.addEventListener('input', e => update(e.target.value));
    update(range?.value || 50);
  });

  const calcButtons = document.querySelectorAll('.calc-btn');
  const planName = document.querySelector('[data-plan-name]');
  const planText = document.querySelector('[data-plan-text]');
  const planPrice = document.querySelector('[data-plan-price]');
  const planCta = document.querySelector('[data-plan-cta]');
  const plans = {
    'ate-4': { name: 'Plano Destaque', price: 'R$ 397 por imóvel', text: 'Ideal para começar com fotos aprimoradas, vídeo vertical, capa e identidade do anúncio.' },
    '5-10': { name: 'Plano Cinematográfico', price: 'R$ 697 por imóvel', text: 'Para imóveis com maior potencial de venda, com vídeo de até 45 segundos e versões extras.' },
    '11-20': { name: 'Plano Imobiliária', price: 'a partir de R$ 1.490/mês', text: 'Fluxo recorrente com identidade visual, prioridade, materiais por imóvel e entrega white label.' },
    'mais-20': { name: 'Plano Sob Medida', price: 'proposta personalizada', text: 'Operação de volume para imobiliárias, incorporadoras ou agências, com calendário e SLA de produção.' }
  };
  calcButtons.forEach(btn => btn.addEventListener('click', () => {
    calcButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const p = plans[btn.dataset.volume];
    if (!p) return;
    if (planName) planName.textContent = p.name;
    if (planText) planText.textContent = p.text;
    if (planPrice) planPrice.textContent = p.price;
    if (planCta) planCta.href = waLink(`Olá! Usei a calculadora do site e quero saber mais sobre o ${p.name}.`);
  }));

  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item[data-category]');
  filterButtons.forEach(btn => btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    portfolioItems.forEach(item => {
      const show = filter === 'todos' || item.dataset.category === filter;
      item.style.display = show ? '' : 'none';
    });
  }));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
