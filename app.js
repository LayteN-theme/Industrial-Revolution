const sections = {
  inventions: {name:'Изобретения', tag:'В мастерской', desc:'Как прочитать букву по шести стрелкам, сдвинуть с места состав и снять медную копию с рельефа.', image:'engine',caption:'Паровая машина. Маховик помогает валу вращаться равномерно.'},
  discoveries: {name:'Открытия', tag:'В лаборатории', desc:'Почему светится промежуток между углями? Чего стоит пустая клетка в таблице химика?', image:'laboratory',caption:'Лабораторная посуда. Изогнутая трубка отводит пар из нагреваемого сосуда.'},
  impact: {name:'Влияние', tag:'За фабричными воротами', desc:'Пассажир в вагоне, ткач в рабочей слободе, ребёнок у станка. У каждого своя история промышленного переворота.', image:'factory',caption:'Заводские корпуса и дымовые трубы. Такой силуэт становился частью городского пейзажа.'}
};
const book = '<svg class="button-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14"/></svg>';
const cogs = Array.from({length:12},(_,i)=>'<rect x="17" y="0" width="6" height="8" rx="1" transform="rotate('+i*30+' 20 20)"/>').join('');
document.querySelector('#emblem').innerHTML='<svg viewBox="0 0 40 40">'+cogs+'<path fill-rule="evenodd" d="M20 3a17 17 0 1 1 0 34 17 17 0 1 1 0-34Zm0 5a12 12 0 1 0 0 24 12 12 0 1 0 0-24Z"/><circle cx="20" cy="20" r="4"/>'+[0,60,120].map(a=>'<rect x="7" y="18.5" width="26" height="3" transform="rotate('+a+' 20 20)"/>').join('')+'</svg>';
const main = document.querySelector('#main');
const crumb = '<a class="crumb" href="#overview">Обзор атласа</a>';
const progress = {index:0, answers:[]};
function overview(){
  const contents = Object.entries(sections).map(([id,s])=>`<div class="index-row"><h3><a href="#${id}">${s.name}</a></h3><ul>${articles[id].map(a=>`<li><a href="#${id}/${a.year}">${a.title}</a></li>`).join('')}</ul></div>`).join('');
  return `<section class="cover"><div class="cover-text"><div class="running-title">Промышленная революция в России</div><h1>Железо,<br><em>пар</em> и люди</h1><p>В 1837 году из Петербурга в Царское Село можно было уехать по рельсам. Вагон тянул паровоз, а в некоторые дни к нему запрягали лошадей.</p><a class="read-story" href="#impact/1837">О первых пассажирах</a></div><figure class="photo"><img src="kompaund.jpg" alt="Паровоз на уральской железной дороге. Цветная фотография Сергея Прокудина-Горского"><figcaption><b>Урал, 1910</b><span>Паровоз «Компаунд» на линии Пермь — Екатеринбург. <a href="https://www.loc.gov/pictures/item/2018679302/">Снимок С. Прокудина-Горского</a></span></figcaption></figure></section>
  <section class="contents"><div class="contents-title"><h2>Оглавление</h2><p>Россия, XIX век</p></div><div>${contents}</div></section>
  <section class="ruled article"><div class="year">Об эпохе</div><div><h2>От мануфактуры к фабрике</h2><p>На мануфактуре изготовление вещи делили на операции, которые мастера выполняли преимущественно вручную. На фабрике часть этих операций брали на себя машины. Рабочие обслуживали станки и следили за их ходом. В России XIX века этот переход шёл постепенно. Машинное прядение соседствовало с ручным ткачеством, и даже в одной отрасли старые и новые способы работы долго существовали вместе.</p><a class="source" href="https://old.bigenc.ru/world_history/text/3180201">Большая российская энциклопедия · Промышленная революция</a></div></section>
  <section class="ruled"><h2 class="section-title">От заводской колеи до магистрали</h2><div class="timeline">
  <div><h3>1834</h3><p>В Нижнем Тагиле Ефим и Мирон Черепановы построили первый отечественный паровоз для перевозки заводских грузов.</p><a class="source" href="https://www.prlib.ru/Great_Russia/outstanding_scientists_XIX/Cherepanovs">О механиках Черепановых</a></div>
  <div><h3>1837</h3><p>Открылась пассажирская железная дорога между Петербургом и Царским Селом. Позднее путь продлили до Павловска.</p><a class="source" href="https://www.prlib.ru/history/619711">Об открытии дороги</a></div>
  <div><h3>1851</h3><p>Магистраль связала Петербург с Москвой. Пассажиры и грузы получили прямой железнодорожный путь между двумя крупнейшими городами страны.</p><a class="source" href="https://static.prlib.ru/site_zemskiy_sobor/NikolaiI.html">Россия при Николае I</a></div></div></section>`;
}
function section(id){
  const s = sections[id];
  return crumb+`<section class="chapter"><div><div class="running-title">${s.tag}</div><h1>${s.name}</h1><p class="intro">${s.desc}</p></div><figure><img src="${s.image}.webp" alt=""><figcaption>${s.caption} Современная иллюстрация.</figcaption></figure></section>`+
    articles[id].map(a=>`<article class="article" id="entry-${a.year}" tabindex="-1"><div class="year">${a.year}</div><div><h2>${a.title}</h2><p>${a.text}</p><a class="source" href="${a.url}">${a.source}</a></div></article>`).join('')+
    '<div class="ruled"><a class="secondary" href="#quiz">Проверить знания</a></div>';
}
function quizView(){
  const i = progress.index;
  const head = crumb+'<section class="innerhead"><div class="eyebrow">По материалам атласа</div><h1>Викторина</h1></section>';
  if(i===quiz.length){
    const score = quiz.filter((item,j)=>item.answer===progress.answers[j]).length;
    return head+`<section class="box"><div class="meta">Результат</div><h2>Верных ответов — ${score} из ${quiz.length}</h2><p>Викторина завершена. Все ответы можно проверить по источникам в разделах атласа.</p><div class="actions"><button class="primary" data-action="reset">Пройти ещё раз</button><a class="secondary" href="#overview">К атласу</a></div></section>`;
  }
  const item=quiz[i], chosen=progress.answers[i], answered=chosen!==undefined;
  const options=item.options.map((o,j)=>{
    const state=answered?(j===item.answer?' correct':j===chosen?' wrong':''):'';
    return `<button class="option${state}" data-option="${j}" ${answered?'disabled':''}>${o}</button>`;
  }).join('');
  const feedback=answered?`<div class="feedback" role="status"><strong>${chosen===item.answer?'Верно!':'Правильный ответ — '+item.options[item.answer]+'.'}</strong><p>${item.why}</p><button class="primary" data-action="next">${i===quiz.length-1?'Узнать результат':'Следующий вопрос'}</button></div>`:'';
  return head+`<section class="box"><div class="meta">Вопрос ${i+1} из ${quiz.length}</div><div class="bar"><span style="width:${100*(i+1)/quiz.length}%"></span></div><h2>${item.q}</h2>${options}${feedback}</section>`;
}
function render(){
  const key=location.hash.slice(1).split('/')[0];
  const id=Object.hasOwn(sections,key)||key==='quiz'?key:'overview';
  main.innerHTML=id==='overview'?overview():id==='quiz'?quizView():section(id);
  document.querySelectorAll('header a').forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  document.title=(sections[id]?.name || (id==='quiz'?'Викторина':'Промышленная революция в России'))+' · Эпоха пара';
}
main.addEventListener('click',e=>{
  const btn=e.target.closest('button');
  if(!btn)return;
  if(btn.dataset.option!==undefined && progress.answers[progress.index]===undefined)progress.answers[progress.index]=Number(btn.dataset.option);
  else if(btn.dataset.action==='next')progress.index++;
  else if(btn.dataset.action==='reset'){progress.index=0;progress.answers=[]}
  else return;
  render();
  (main.querySelector('[data-action="next"],.option:not(:disabled),[data-action="reset"]'))?.focus({preventScroll:true});
});
function moveToEntry(){
  const year=location.hash.split('/')[1];
  const entry=year && /^\d{4}$/.test(year) && document.getElementById('entry-'+year);
  if(entry){entry.focus({preventScroll:true});entry.scrollIntoView()}else{main.focus({preventScroll:true});window.scrollTo(0,0)}
}
window.addEventListener('hashchange',()=>{render();moveToEntry()});
render();
if(location.hash.includes('/'))window.addEventListener('load',moveToEntry);
