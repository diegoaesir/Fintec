/* app.js - Swift frontend interactions (no external backend) */
function qs(id){ return document.getElementById(id); }

const state = {
  user: null,
  points: 900,
  rank: "Vendedor Bronze",
  career: { current: "Vendedor Bronze", next: "Vendedor Prata", progress: 205, target: 800 },
  ranking: [
    {name:"Lendro S.", pts:10220},
    {name:"Rafael M.", pts:9550},
    {name:"Luisa F.", pts:8885},
    {name:"Gabriela L.", pts:8200},
    {name:"Ricardo W.", pts:7600},
    {name:"Susane M.", pts:2020},
    {name:"Clarice L.", pts:1000}
  ],
  challenges: [
    {id:1,title:"Conhece tudo - quiz cortes de carne", pts:300, status:"novo"},
    {id:2,title:"Atendimento nota 10 - 8 avaliações", pts:400, status:"finalizado"},
    {id:3,title:"Top ticket - 5 atendimentos nota 10", pts:350, status:"novo"},
    {id:4,title:"Combo campeão - vender 20 combos", pts:500, status:"em andamento"},
    {id:5,title:"Hora do chef - sugerir receitas", pts:250, status:"novo"}
  ],
  rewards: [
    {id:1,title:"Kit Churrasco", pts:2500},
    {id:2,title:"Mochila Swift", pts:2000},
    {id:3,title:"Brinde especial", pts:1500},
    {id:4,title:"Vale-compras", pts:1200},
    {id:5,title:"Almoço pago", pts:1000},
    {id:6,title:"Certificado de reconhecimento", pts:800},
    {id:7,title:"Tour pela fábrica", pts:700},
    {id:8,title:"Caneca personalizada", pts:400}
  ]
};

function showView(id){
  document.querySelectorAll('.view').forEach(v=> v.classList.add('hidden'));
  const el = qs(id);
  if(el) el.classList.remove('hidden');
}

function saveState(){
  if(state.user) localStorage.setItem('swiftState', JSON.stringify({user:state.user, points: state.points}));
}

function loadState(){
  const raw = localStorage.getItem('swiftState');
  if(raw){
    try{
      const s = JSON.parse(raw);
      if(s.user) state.user = s.user;
      if(typeof s.points === 'number') state.points = s.points;
    }catch(e){}
  }
}

function renderHeader(){
  const headerRight = qs('header-right');
  headerRight.innerHTML = '';
  if(state.user){
    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.textContent = state.user.initials || 'U';
    const info = document.createElement('div');
    info.innerHTML = `<div style="font-weight:700">${state.points} PT</div><div class="muted" style="font-size:.8rem">${state.user.name}</div>`;
    headerRight.appendChild(avatar);
    headerRight.appendChild(info);
  }
}

function renderProfile(){
  if(!state.user) return;
  qs('profile-avatar').textContent = state.user.initials;
  qs('profile-name').textContent = state.user.name;
  qs('profile-rank').textContent = state.rank;
  qs('profile-points').textContent = `${state.points} PT`;
}

function renderMiniRanking(){
  const container = qs('mini-ranking');
  container.innerHTML = '';
  const list = [...state.ranking];
  if(state.user) list.push({name: state.user.name, pts: state.points});
  list.sort((a,b)=> b.pts - a.pts);
  list.slice(0,4).forEach((r, idx) => {
    const div = document.createElement('div');
    div.className = 'd-flex justify-content-between align-items-center py-1';
    div.innerHTML = `<div style="font-size:.95rem">${idx+1} - ${r.name}</div><div class="muted">${r.pts}PT</div>`;
    container.appendChild(div);
  });
}

function renderDailyChallenges(){
  const container = qs('daily-challenges');
  container.innerHTML = '';
  state.challenges.slice(0,3).forEach(c => {
    const el = document.createElement('div');
    el.className = 'card-small d-flex justify-content-between align-items-center';
    let badge = c.status === 'finalizado' ? '<span class="badge bg-success">Finalizado</span>' : (c.status === 'em andamento' ? '<span class="badge bg-warning text-dark">Em andamento</span>' : '');
    el.innerHTML = `<div>
                      <div style="font-weight:600">${c.title}</div>
                      <div class="muted" style="font-size:.85rem">${badge}</div>
                    </div>
                    <div style="text-align:right">
                      <div style="font-weight:700">${c.pts}PT</div>
                      ${c.status !== 'finalizado' ? '<button class="btn btn-sm btn-outline-primary mt-2 btn-complete" data-id="'+c.id+'">Concluir</button>' : ''}
                    </div>`;
    container.appendChild(el);
  });
}

function renderAllChallenges(){
  const c = qs('all-challenges');
  if(!c) return;
  c.innerHTML = '';
  state.challenges.forEach(ch=>{
    const el = document.createElement('div');
    el.className = 'challenge-card d-flex justify-content-between align-items-center';
    el.innerHTML = `<div style="flex:1">
                      <div style="font-weight:600">${ch.title}</div>
                      <div class="muted">${ch.status}</div>
                    </div>
                    <div style="text-align:right">
                      <div style="font-weight:700">${ch.pts}PT</div>
                      ${ch.status !== 'finalizado' ? '<button class="btn btn-sm btn-outline-primary mt-2 btn-complete" data-id="'+ch.id+'">Concluir</button>' : ''}
                    </div>`;
    c.appendChild(el);
  });
}

function renderRewards(){
  const grid = qs('rewards-grid');
  if(!grid) return;
  grid.innerHTML = '';
  state.rewards.forEach(r=>{
    const div = document.createElement('div');
    div.className = 'reward-item';
    div.innerHTML = `<div>
      <div style="font-weight:600">${r.title}</div>
      <div class="muted" style="font-size:.85rem">${r.pts} PT</div>
    </div>
    <div>
      <button class="btn btn-sm btn-outline-secondary btn-redeem" data-id="${r.id}" data-pts="${r.pts}">Resgatar</button>
    </div>`;
    grid.appendChild(div);
  });
}

function renderRankingList(){
  const list = qs('ranking-list');
  if(!list) return;
  list.innerHTML = '';
  const arr = [...state.ranking];
  if(state.user) arr.push({name: state.user.name, pts: state.points});
  arr.sort((a,b)=> b.pts - a.pts);
  arr.forEach((r, idx) => {
    const el = document.createElement('div');
    el.className = 'list-group-item d-flex justify-content-between align-items-center';
    el.innerHTML = `<div>${idx+1} • ${r.name}</div><div class="muted">${r.pts} PT</div>`;
    list.appendChild(el);
  });
}

function updateCareerProgress(addPts=0){
  state.career.progress = Math.min(state.career.progress + addPts, state.career.target);
  qs('career-rank-title').textContent = `Rank Atual: ${state.career.current}`;
  qs('career-benefit').textContent = `Benefício: Multiplicador de Pontos 1.1X • Cupom 5% Off`;
  const perc = Math.round(state.career.progress / state.career.target * 100);
  qs('career-progress').style.width = `${perc}%`;
  qs('career-progress').textContent = `${state.career.progress}/${state.career.target}`;
}

document.addEventListener('DOMContentLoaded', ()=>{
  loadState();
  if(state.user){
    renderHeader();
    renderProfile();
    renderMiniRanking();
    renderDailyChallenges();
    showView('view-dashboard');
  } else {
    showView('view-login');
  }

  qs('btn-login')?.addEventListener('click', ()=>{
    const nome = qs('input-name').value.trim();
    const role = qs('input-role').value;
    if(!nome) return alert('Digite seu nome para entrar.');
    state.user = { name: nome, initials: nome.split(' ').map(p=>p[0]).slice(0,2).join('').toUpperCase(), role };
    localStorage.setItem('swiftUser', nome);
    saveState();
    renderHeader();
    renderProfile();
    renderMiniRanking();
    renderDailyChallenges();
    showView('view-dashboard');
  });

  document.body.addEventListener('click', (e)=>{
    if(e.target.classList.contains('btn-complete')){
      const id = Number(e.target.getAttribute('data-id'));
      const ch = state.challenges.find(x=> x.id === id);
      if(ch && ch.status !== 'finalizado'){
        ch.status = 'finalizado';
        state.points += ch.pts;
        updateCareerProgress(ch.pts);
        saveState();
        renderProfile();
        renderDailyChallenges();
        renderAllChallenges();
        renderMiniRanking();
        alert('Parabéns! +'+ch.pts+' PT recebidos.');
      }
    }
    if(e.target.classList.contains('btn-redeem')){
      const id = Number(e.target.getAttribute('data-id'));
      const pts = Number(e.target.getAttribute('data-pts'));
      if(state.points >= pts){
        if(confirm('Deseja resgatar esta recompensa por '+pts+' pontos?')){
          state.points -= pts;
          saveState();
          renderProfile();
          renderRewards();
          alert('Recompensa resgatada! (demo)');
        }
      } else {
        alert('Pontos insuficientes para resgatar.');
      }
    }
  });

  qs('btn-open-challenges')?.addEventListener('click', ()=>{
    renderAllChallenges();
    showView('view-challenges');
  });
  qs('btn-back-from-challenges')?.addEventListener('click', ()=> showView('view-dashboard'));
  qs('btn-open-rewards')?.addEventListener('click', ()=> { renderRewards(); showView('view-rewards'); });
  qs('btn-back-from-rewards')?.addEventListener('click', ()=> showView('view-dashboard'));
  qs('btn-back-from-ranking')?.addEventListener('click', ()=> showView('view-dashboard'));
  qs('btn-open-career')?.addEventListener('click', ()=> { updateCareerProgress(0); showView('view-career'); });
  qs('btn-back-from-career')?.addEventListener('click', ()=> showView('view-dashboard'));

  qs('nav-dashboard')?.addEventListener('click', ()=> { renderProfile(); renderMiniRanking(); renderDailyChallenges(); showView('view-dashboard'); });
  qs('nav-challenges')?.addEventListener('click', ()=> { renderAllChallenges(); showView('view-challenges'); });
  qs('nav-rewards')?.addEventListener('click', ()=> { renderRewards(); showView('view-rewards'); });
  qs('nav-ranking')?.addEventListener('click', ()=> { renderRankingList(); showView('view-ranking'); });
  qs('nav-career')?.addEventListener('click', ()=> { updateCareerProgress(0); showView('view-career'); });
});
