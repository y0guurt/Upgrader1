'use strict';
const $ = s => document.querySelector(s);
const money = n => new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB',maximumFractionDigits:0}).format(n);
const discount = (price, oldPrice) => oldPrice > price ? Math.round((oldPrice-price)/oldPrice*100) : 0;
const status = p => p.available ? 'В каталоге' : 'Недоступен';
const fieldsOf=p=>Object.assign({},...Object.values(p.details||{}));
const summaryKeys={gpu:['Графический процессор','Объём видеопамяти','Тип памяти','Разрядность шины','Интерфейс подключения'],cpu:['Сокет','Количество ядер','Количество потоков','Максимальная частота','Базовая мощность / TDP','Кэш L3'],case:['Тип корпуса','Формат материнской платы','Передняя панель','Боковая панель'],ram:['Объём комплекта','Тип памяти','Частота','Комплект модулей'],mb:['Сокет','Чипсет','Форм-фактор','Тип памяти','Wi-Fi'],psu:['Мощность','Сертификат эффективности','Форм-фактор','Модульные кабели'],ssd:['Объём','Форм-фактор','Интерфейс','Протокол','Скорость чтения','Скорость записи'],air:['Тип','Тепловые трубки','Конструкция','Вентиляторы'],aio:['Тип','Размер радиатора','Вентиляторы','Особенности'],hdd:['Объём','Форм-фактор','Интерфейс','Скорость вращения']};
function summaryRows(p){const f=fieldsOf(p);return (summaryKeys[p.category]||[]).filter(k=>f[k]).map(k=>[k,f[k]]);}
const summary=p=>summaryRows(p).map(([k,v])=>k+': '+v).join(' · ') || p.specs.join(' · ');
function miniSpecs(p){const d=el('dl','mini-specs');for(const [k,v] of summaryRows(p)){const row=el('div');row.append(el('dt','',k+': '),el('dd','',v));d.append(row);}return d;}
let compared=[];function readCompare(){try{const raw=JSON.parse(localStorage.getItem('upgrader-compare')||'[]');compared=Array.isArray(raw)?[...new Set(raw)].filter(id=>products.some(p=>p.id===id)):[];}catch{}}readCompare();
function syncCompare(persist=true){if(persist){try{localStorage.setItem('upgrader-compare',JSON.stringify(compared));}catch{}}const n=$('#compare-count');if(n)n.textContent=compared.length;document.querySelectorAll('[data-compare]').forEach(b=>{const yes=compared.includes(b.dataset.compare);b.textContent=yes?'✓ В сравнении':'⇄ Сравнить';b.setAttribute('aria-pressed',String(yes));});}
function toggleCompare(p){readCompare();if(compared.includes(p.id))compared=compared.filter(id=>id!==p.id);else{if(compared.length>=12){toast('Можно сравнить до 12 товаров');return;}compared.push(p.id);}syncCompare();}
function compareButton(p){const b=button(compared.includes(p.id)?'✓ В сравнении':'⇄ Сравнить',()=>toggleCompare(p),'button button--ghost compare-toggle');b.dataset.compare=p.id;b.setAttribute('aria-pressed',String(compared.includes(p.id)));return b;}
function backLink(href,label='Назад'){const a=link('← '+label,href,'back-link');a.addEventListener('click',e=>{try{const r=new URL(document.referrer);if(r.origin===location.origin&&r.pathname.endsWith('/catalog.html')&&document.body.dataset.page==='product.html'){e.preventDefault();history.back();}}catch{}});return a;}
function thumbnail(p){const d=el('div','cart-thumb');const fallback=el('img');fallback.src='images/categories/'+p.category+'.svg';fallback.alt='';d.append(fallback);const img=el('img');img.alt=p.name;img.hidden=true;img.onload=()=>{img.hidden=false;fallback.hidden=true;};img.onerror=()=>img.remove();img.src=p.image;d.append(img);return d;}

const params = new URLSearchParams(location.search);
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function link(text,href,cls){const a=el('a',cls,text);a.href=href;return a;}
function button(text,fn,cls='button'){const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;}
let cart={};try{cart=JSON.parse(localStorage.getItem('upgrader-cart')||'{}')||{};}catch{};cart=Object.fromEntries(products.filter(p=>Number.isInteger(cart[p.id])&&cart[p.id]>0).map(p=>[p.id,Math.min(99,cart[p.id])]));
function save(){try{localStorage.setItem('upgrader-cart',JSON.stringify(cart));}catch{} $('#cart-count').textContent=Object.values(cart).reduce((a,b)=>a+b,0);}
let toastTimer;function toast(text){const t=$('#toast');t.textContent=text;t.classList.add('toast--visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('toast--visible'),3000);}
function add(p){cart[p.id]=Math.min(99,(cart[p.id]||0)+1);save();toast('Добавлено: '+p.name);}
function media(p){const a=el('div','product-card__media');const ph=el('div','placeholder');ph.append(el('strong','',categories[p.category][1]),el('span','','МЕСТО ДЛЯ ФОТО'));a.append(ph);const picture=el('picture');const source=el('source');source.media='(max-width: 650px)';source.srcset=p.image;picture.append(source);const img=el('img');img.alt=p.name;img.loading='lazy';img.src=p.image;img.srcset=p.image+' 800w';img.sizes='(max-width:650px) 50vw, 350px';img.hidden=true;img.addEventListener('load',()=>{img.hidden=false;ph.hidden=true;});img.addEventListener('error',()=>{picture.remove();});picture.append(img);a.append(picture);return a;}
const typeLabels={gpu:'Видеокарта',cpu:'Процессор',case:'Корпус',ram:'Оперативная память',mb:'Материнская плата',psu:'Блок питания',ssd:'SSD-накопитель',air:'Воздушное охлаждение',aio:'Водяное охлаждение',hdd:'Жёсткий диск'};
function card(p,options={}){const a=el('article','product-card'+(options.featured?' product-card--featured':''));const href='product.html?id='+p.id;const imageLink=link('',href);imageLink.setAttribute('aria-label','Открыть '+p.name);imageLink.append(media(p));const title=el('h3','product-card__title');title.append(link(p.name,href));const bottom=el('div','product-card__bottom');const b=button('В корзину',()=>add(p));b.setAttribute('aria-label','В корзину: '+p.name);bottom.append(el('span','product-card__price',money(p.price)),b,compareButton(p));a.append(el('span','product-card__badge',options.badgeText||categories[p.category][1]),imageLink,el('div','product-card__brand',options.metaText||p.brand),title,miniSpecs(p),bottom);return a;}
function renderCards(target,list,options){target.replaceChildren(...list.map(p=>card(p,typeof options==='function'?options(p):options)));if(!list.length)target.append(el('p','empty','Ничего не найдено. Попробуйте изменить фильтры.'));}
function home(){for(const [id,[name,tag]] of Object.entries(categories)){const a=link('','catalog.html?category='+id,'category-card');const visual=el('div','category-card__media');const fallback=el('img','category-card__icon');fallback.src='images/categories/'+id+'.svg';fallback.alt='';visual.append(fallback);const image=el('img');image.alt='';image.loading='lazy';image.hidden=true;image.addEventListener('load',()=>{image.hidden=false;fallback.hidden=true;});image.addEventListener('error',()=>image.remove());image.src='images/categories/'+id+'.webp';visual.append(image);a.append(visual,el('strong','',name),el('span','category-card__tag',tag+' ↗'),el('small','',products.filter(p=>p.category===id).length+' моделей'));$('#category-grid').append(a);}const featuredIds=['gpu-03','gpu-04','cpu-04','cpu-01','ssd-03','mb-05'];const featuredProducts=featuredIds.map(id=>products.find(p=>p.id===id)).filter(Boolean);renderCards($('#featured'),featuredProducts,p=>({featured:true,metaText:typeLabels[p.category]}));}
function catalog(){
 let category=Object.hasOwn(categories,params.get('category'))?params.get('category'):'';
 const q=$('#query'),brand=$('#brand'),max=$('#max-price'),min=$('#min-price'),sort=$('#sort'),list=$('#category-list');
 q.value=params.get('q')||'';
 const facets=el('div','facet-list'); $('.price-range').after(facets);
 const selections=new Map();const picker=$('.category-picker');
 function navigation(){const crumb=$('.breadcrumbs');crumb.replaceChildren(link('Главная','index.html'),document.createTextNode(' / '));if(category){crumb.append(link('Каталог','catalog.html'),document.createTextNode(' / '),el('span','',categories[category][0]));}else crumb.append(el('span','','Каталог'));$('#chosen-category').textContent=category?categories[category][0]:'Все товары';$('main h1').textContent=category?categories[category][0]:'Каталог комплектующих';document.title=$('main h1').textContent+' — UPGRADER';picker.open=!category;}
 $('.breadcrumbs').after(backLink(category?'catalog.html':'index.html',category?'Все категории':'На главную'));
 function choose(id){category=id;const u=new URL(location.href);if(id)u.searchParams.set('category',id);else u.searchParams.delete('category');history.pushState({},'',u);setup();navigation();$('.back-link').href=id?'catalog.html':'index.html';$('.back-link').textContent=id?'← Все категории':'← На главную';render();}
 window.addEventListener('popstate',()=>{category=new URLSearchParams(location.search).get('category')||'';if(!Object.hasOwn(categories,category))category='';setup();navigation();$('.back-link').href=category?'catalog.html':'index.html';$('.back-link').textContent=category?'← Все категории':'← На главную';render();});
 const fields=p=>Object.assign({},...Object.values(p.details||{}));
 const pool=()=>products.filter(p=>!category||p.category===category);
 function setup(){
  brand.replaceChildren(new Option('Все бренды',''),...[...new Set(pool().map(p=>p.brand))].sort().map(v=>new Option(v,v)));
  selections.clear();facets.replaceChildren();if(!category)return;
  const keys=[...new Set(pool().flatMap(p=>Object.keys(fields(p))))].filter(k=>!['Модель','Производитель'].includes(k));
  for(const key of keys){const values=[...new Set(pool().map(p=>fields(p)[key]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ru',{numeric:true}));if(!values.length)continue;
   const group=el('details','facet');group.append(el('summary','facet__title',key));const body=el('div','facet__options');
   for(const value of values){const label=el('label','facet__option');const input=el('input');input.type='checkbox';input.addEventListener('change',()=>{if(!selections.has(key))selections.set(key,new Set());const set=selections.get(key);input.checked?set.add(value):set.delete(value);render();});label.append(input,el('span','',value));body.append(label);}group.append(body);facets.append(group);
  }
 }
 for(const [id,name] of [['','Все товары'],...Object.entries(categories).map(([k,v])=>[k,v[0]])]){const btn=button(name+' · '+products.filter(p=>!id||p.category===id).length,()=>choose(id),'');btn.dataset.category=id;list.append(btn);}
 function render(){for(const btn of list.children)btn.setAttribute('aria-pressed',String(btn.dataset.category===category));const term=q.value.toLowerCase().trim();let result=pool().filter(p=>(!brand.value||p.brand===brand.value)&&(!max.value||p.price<=Number(max.value))&&(!min.value||p.price>=Number(min.value))&&[p.name,p.brand,summary(p),...Object.values(fields(p))].join(' ').toLowerCase().includes(term)&&[...selections].every(([key,set])=>!set.size||set.has(fields(p)[key])));if(sort.value==='asc')result.sort((a,b)=>a.price-b.price);if(sort.value==='desc')result.sort((a,b)=>b.price-a.price);if(sort.value==='name')result.sort((a,b)=>a.name.localeCompare(b.name));$('#result-count').textContent='Найдено: '+result.length+' из '+pool().length;renderCards($('#products'),result);}
 for(const n of [q,brand,min,max,sort])n.addEventListener('input',render);$('#reset').addEventListener('click',()=>{q.value=min.value=max.value='';sort.value='default';setup();render();});setup();navigation();render();}
const descriptions={gpu:'Видеокарта для игровой сборки и задач с аппаратным ускорением. Перед покупкой проверьте длину платы, мощность блока питания и разъёмы.',cpu:'Процессор для игровой сборки, многозадачности и ресурсоёмких приложений.',case:'Корпус для самостоятельной сборки ПК. Учитывайте формат платы, размеры видеокарты и радиатора.',ram:'Комплект оперативной памяти для настольных ПК. Сверьте тип памяти и поддерживаемые профили с материнской платой.',mb:'Материнская плата — основа системы. Проверьте совместимость процессора, памяти и накопителей.',psu:'Блок питания для настольной системы. Выбирайте мощность с учётом потребления всех компонентов.',ssd:'Твердотельный накопитель для системы, приложений и игр. Проверьте интерфейс и форм-фактор.',air:'Воздушный кулер для процессора. Учитывайте сокет, высоту корпуса и зазор над памятью.',aio:'Замкнутая система жидкостного охлаждения. Проверьте крепления сокета и место для радиатора.',hdd:'Механический накопитель для хранения данных. Проверьте наличие отсека и SATA-разъёмов.'};
function detail(){const p=products.find(x=>x.id===params.get('id'));const target=$('#product-detail');if(!p){target.append(el('h1','','Товар не найден'),link('Вернуться в каталог','catalog.html','button'));return;}document.title=p.name+' — UPGRADER';const crumb=$('.breadcrumbs');crumb.replaceChildren(link('Главная','index.html'),document.createTextNode(' / '),link('Каталог','catalog.html'),document.createTextNode(' / '),link(categories[p.category][0],'catalog.html?category='+p.category),document.createTextNode(' / '),el('span','',p.name));crumb.after(backLink('catalog.html?category='+p.category,'К категории'));const d=el('div','detail'),info=el('div');const actions=el('div','detail__actions');actions.append(button('Добавить в корзину',()=>add(p)),link('Перейти в корзину','order.html','button button--ghost'),compareButton(p));info.append(el('span','eyebrow',categories[p.category][1]+' / '+p.id.toUpperCase()),el('h1','',p.name),el('p','',descriptions[p.category]),el('div','detail__price',money(p.price)),el('p','muted','Ориентировочная цена · '+status(p)),actions,link('Характеристики ↓','#specifications','detail-jump'),miniSpecs(p));d.append(media(p),info);target.append(d);const section=el('section','spec-panel');section.id='specifications';section.append(el('h2','','Характеристики'));const grid=el('div','spec-grid');for(const [group,fields] of Object.entries(p.details||{})){const block=el('article','spec-group');block.append(el('h3','',group));const dl=el('dl','spec-group__list');for(const [key,value] of Object.entries(fields)){const row=el('div','spec-row');row.append(specLabel('dt',key,p.category),el('dd','',value));dl.append(row);}block.append(dl);grid.append(block);}section.append(grid);target.append(section);const reviews=el('section','spec-panel reviews');reviews.append(el('h2','','Отзывы'),el('p','muted','Пока нет отзывов о товаре.'));target.append(reviews);renderCards($('#related'),products.filter(x=>x.category===p.category&&x.id!==p.id));}
function order(){const target=$('#cart-items'),checkout=$('#checkout');function render(){target.replaceChildren();let total=0;for(const p of products.filter(p=>cart[p.id])){const row=el('article','cart-row');const name=link(p.name,'product.html?id='+p.id,'cart-row__name');const count=el('input');count.type='number';count.min=1;count.max=99;count.value=cart[p.id];count.setAttribute('aria-label','Количество '+p.name);count.addEventListener('change',()=>{cart[p.id]=Math.max(1,Math.min(99,Math.floor(Number(count.value)||1)));save();render();});const price=el('strong','',money(p.price*cart[p.id]));const remove=button('Удалить',()=>{delete cart[p.id];save();render();},'button button--ghost');const thumb=link('','product.html?id='+p.id);thumb.setAttribute('aria-label',p.name);thumb.append(thumbnail(p));const info=el('div','cart-info');info.append(name,miniSpecs(p));const qty=el('div','quantity');const change=delta=>{cart[p.id]=Math.max(1,Math.min(99,cart[p.id]+delta));save();render();};qty.append(button('−',()=>change(-1),'button button--ghost'),count,button('+',()=>change(1),'button button--ghost'));row.append(thumb,info,qty,price,remove);target.append(row);total+=p.price*cart[p.id];}if(!total){const empty=el('div','empty');empty.append(el('p','','Корзина пока пуста.'),link('Перейти в каталог','catalog.html','button'));target.append(empty);}$('#total').textContent=money(total);checkout.disabled=!total;}render();checkout.addEventListener('click',()=>$('#order-dialog').showModal());$('#close-dialog').addEventListener('click',()=>$('#order-dialog').close());return render;}
function comparison(){const target=$('#comparison');function render(){target.replaceChildren();if(!compared.length){target.append(el('p','empty','Добавьте товары для сравнения.'),link('Перейти в каталог','catalog.html','button'));return;}const clear=button('Очистить сравнение',()=>{compared=[];syncCompare();render();},'button button--ghost');target.append(clear);for(const [cat,[name]] of Object.entries(categories)){const list=compared.map(id=>products.find(p=>p.id===id)).filter(p=>p&&p.category===cat);if(!list.length)continue;const section=el('section','spec-panel');section.append(el('h2','',name),link('Добавить товар ↗','catalog.html?category='+cat));const wrap=el('div','table-wrap');const table=el('table','compare-table');const head=el('thead');const tr=el('tr');tr.append(el('th','','Характеристика'));for(const p of list){const th=el('th');th.append(thumbnail(p),link(p.name,'product.html?id='+p.id),el('p','',money(p.price)),button('Удалить',()=>{toggleCompare(p);render();},'button button--ghost'));tr.append(th);}head.append(tr);table.append(head);const tbody=el('tbody');const keys=[...new Set(list.flatMap(p=>Object.keys(fieldsOf(p))))].filter(k=>k!=='Модель');for(const k of keys){const row=el('tr');const th=specLabel('th',k,cat);th.scope='row';row.append(th,...list.map(p=>el('td','',fieldsOf(p)[k]||'—')));tbody.append(row);}table.append(tbody);wrap.append(table);section.append(wrap);target.append(section);}}render();return render;}
const specHelp={
'Производитель':'Компания, выпускающая конкретную модель комплектующего.',
'Модель':'Точное название устройства, по которому можно отличить его от других версий.',
'Разработчик GPU':'Компания, разработавшая графический чип, а не обязательно саму видеокарту.',
'Графический процессор':'Модель чипа, который выполняет графические и параллельные вычисления.',
'Микроархитектура':'Внутреннее устройство вычислительных блоков чипа. Влияет на возможности и эффективность.',
'Вычислительные ядра':'Количество вычислительных блоков GPU. Сравнивать их число лучше внутри одной архитектуры.',
'Трассировка лучей':'Технология расчёта освещения, отражений и теней с моделированием лучей света.',
'Объём видеопамяти':'Количество собственной памяти видеокарты для текстур, кадров и других графических данных.',
'Тип памяти':'Стандарт памяти. Он определяет совместимость и особенности передачи данных.',
'Разрядность шины':'Ширина канала между GPU и видеопамятью в битах. Вместе со скоростью памяти влияет на пропускную способность.',
'Интерфейс подключения':'Стандарт соединения устройства с системой. Для видеокарт обычно используется PCI Express.',
'Типичная мощность GPU':'Ориентир энергопотребления графической платы под нагрузкой; фактическое потребление зависит от режима работы.',
'Базовая частота':'Номинальная рабочая частота чипа без учёта динамического ускорения.',
'Частота Boost':'Частота автоматического ускорения чипа при подходящих температуре и лимитах мощности.',
'Видеоразъёмы':'Разъёмы подключения мониторов, например HDMI и DisplayPort.',
'Тип охлаждения':'Способ отвода тепла от устройства, например воздушный или жидкостный.',
'Количество вентиляторов':'Число вентиляторов в системе охлаждения. Само по себе не определяет её эффективность.',
'Сокет':'Тип разъёма процессора на материнской плате. Должен быть совместим с процессором и поддерживаться BIOS.',
'Архитектура':'Поколение и организация вычислительных блоков процессора.',
'Количество ядер':'Число физических вычислительных ядер процессора.',
'Количество потоков':'Число логических потоков, которые процессор может обрабатывать одновременно.',
'Кэш L3':'Быстрая память третьего уровня внутри процессора, уменьшающая обращения к оперативной памяти.',
'Максимальная частота':'Предельная заявленная частота ускорения при подходящих условиях; не обязательно для всех ядер одновременно.',
'Базовая мощность / TDP':'Показатель для оценки требований к питанию и охлаждению. Методика зависит от производителя.',
'Встроенная графика':'Графическое ядро внутри процессора, позволяющее выводить изображение без отдельной видеокарты при наличии подходящих выходов.',
'Производительные ядра':'Ядра, рассчитанные на высокую скорость выполнения ресурсоёмких задач.',
'Энергоэффективные ядра':'Ядра, рассчитанные на эффективную обработку фоновых и параллельных задач.',
'Максимальная турбомощность':'Заявленный предел мощности процессора в режиме ускорения по спецификации производителя.',
'Кулер в комплекте':'Указывает, поставляется ли процессор с системой охлаждения.',
'Формат материнской платы':'Стандарт размеров платы, например ATX или Micro-ATX; определяет совместимость с корпусом.',
'Тип корпуса':'Класс корпуса по размеру и компоновке, влияющий на размещение компонентов.',
'Передняя панель':'Конструкция передней части корпуса, влияющая на поступление воздуха и внешний вид.',
'Боковая панель':'Материал или конструкция боковой стенки корпуса.',
'Объём комплекта':'Суммарная ёмкость всех модулей оперативной памяти в комплекте.',
'Комплект модулей':'Количество планок памяти и ёмкость каждой из них.',
'Частота':'Для оперативной памяти показатель скорости передачи данных, обычно в МТ/с.',
'Форм-фактор':'Стандарт физических размеров, формы и расположения креплений или разъёмов устройства. Помогает проверить совместимость компонентов.',
'Чипсет':'Набор системной логики материнской платы, определяющий часть возможностей подключения и расширения.',
'Слотов памяти':'Количество разъёмов для установки модулей оперативной памяти.',
'Wi-Fi':'Поддержка беспроводного подключения к локальной сети.',
'Мощность':'Номинальная выходная мощность блока питания в ваттах.',
'Сертификат эффективности':'Класс энергоэффективности блока питания, например 80 PLUS. Не является полной оценкой его качества.',
'Модульные кабели':'Возможность отсоединять часть или все кабели блока питания для удобной сборки.',
'Объём':'Номинальная ёмкость накопителя для хранения данных.',
'Интерфейс':'Стандарт физического или логического подключения накопителя к системе.',
'Протокол':'Набор правил обмена данными между накопителем и системой, например NVMe.',
'Скорость чтения':'Заявленная скорость получения данных с накопителя. Реальная скорость зависит от нагрузки и системы.',
'Скорость записи':'Заявленная скорость сохранения данных на накопитель. Может изменяться при длительной записи.',
'Тип':'Разновидность устройства по конструкции или принципу работы.',
'Тепловые трубки':'Элементы кулера, переносящие тепло от основания к радиатору.',
'Конструкция':'Компоновка системы охлаждения, например башенная или низкопрофильная.',
'Вентиляторы':'Количество и размеры вентиляторов, создающих воздушный поток.',
'Размер радиатора':'Номинальный размер радиатора жидкостного охлаждения; необходимо проверить место для установки в корпусе.',
'Особенности':'Дополнительные функции или конструктивные отличия конкретной модели.',
'Скорость вращения':'Частота вращения пластин жёсткого диска в оборотах в минуту.',
'Технология записи':'Способ размещения данных на магнитных пластинах, например CMR или SMR.'
};
function specLabel(tag,key,category){const node=el(tag,'spec-label');node.append(document.createTextNode(key+' '));const help=button('?',()=>showSpecHelp(key,category),'spec-help');help.setAttribute('aria-label','Что означает: '+key);node.append(help);return node;}
let helpDialog;
function showSpecHelp(key,category){if(!helpDialog){helpDialog=el('dialog','spec-help-dialog');helpDialog.setAttribute('aria-labelledby','spec-help-title');const title=el('h2','','');title.id='spec-help-title';const body=el('p','spec-help-dialog__body');const close=button('Понятно',()=>helpDialog.close());helpDialog.append(title,body,close);document.body.append(helpDialog);helpDialog.addEventListener('click',e=>{if(e.target===helpDialog){const r=helpDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)helpDialog.close();}});}helpDialog.querySelector('h2').textContent=key;helpDialog.querySelector('p').textContent=specHelp[key]||'Характеристика, указанная для данной модели комплектующего.';helpDialog.showModal();}

const page=document.body.dataset.page;const current=document.querySelector('.site-nav a[href="'+page+'"]');if(current)current.setAttribute('aria-current','page');save();syncCompare(false);let renderOrder,renderComparison;if(page==='index.html')home();if(page==='catalog.html')catalog();if(page==='product.html')detail();if(page==='order.html')renderOrder=order();if(page==='compare.html')renderComparison=comparison();function refreshCompare(){const before=compared.join('|');readCompare();syncCompare(false);if(renderComparison&&before!==compared.join('|'))renderComparison();}window.addEventListener('pageshow',refreshCompare);window.addEventListener('focus',refreshCompare);window.addEventListener('storage',e=>{if(e.key==='upgrader-compare'||e.key===null)refreshCompare();});const form=$('#request-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);if(String(data.get('name')).trim().length<2){toast('Укажите имя не короче двух символов');return;}form.reset();if(renderOrder){cart={};save();renderOrder();$('#order-dialog').close();}toast('Заявка оформлена. Данные не отправлены.');});console.info('UPGRADER:',products.length,'товаров; пример:',money(products[0].price),summary(products[0]),'скидка:',discount(products[0].price,products[0].price));

// Live product search shared by every page.
function initLiveSearch(){
  const form=document.querySelector('.search'); if(!form)return;
  const input=form.querySelector('input'), submit=form.querySelector('button');
  submit.textContent='';
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','2');svg.setAttribute('stroke-linecap','round');
  const circle=document.createElementNS(svg.namespaceURI,'circle');circle.setAttribute('cx','10.5');circle.setAttribute('cy','10.5');circle.setAttribute('r','6.5');
  const line=document.createElementNS(svg.namespaceURI,'path');line.setAttribute('d','M15.5 15.5 21 21');svg.append(circle,line);submit.append(svg);
  input.autocomplete='off';input.setAttribute('role','combobox');input.setAttribute('aria-autocomplete','list');input.setAttribute('aria-expanded','false');input.setAttribute('aria-controls','search-suggestions');
  const panel=el('div','search-suggestions');panel.id='search-suggestions';panel.setAttribute('role','listbox');panel.setAttribute('aria-label','Найденные товары');panel.hidden=true;form.append(panel);
  let matches=[],active=-1;
  function close(){panel.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');active=-1;}
  function select(index){active=index;[...panel.querySelectorAll('[role=option]')].forEach((row,i)=>row.setAttribute('aria-selected',String(i===index)));if(index>=0){const row=panel.querySelectorAll('[role=option]')[index];input.setAttribute('aria-activedescendant',row.id);row.scrollIntoView({block:'nearest'});}else input.removeAttribute('aria-activedescendant');}
  function render(){const q=input.value.trim().toLowerCase();panel.replaceChildren();active=-1;if(!q){close();return;}
    const words=q.split(/\s+/);matches=products.map((p,i)=>{const name=p.name.toLowerCase(),text=[name,p.brand,categories[p.category][0],categories[p.category][1],...p.specs].join(' ').toLowerCase();return {p,i,rank:words.every(w=>name.includes(w))?0:1,match:words.every(w=>text.includes(w))};}).filter(x=>x.match).sort((a,b)=>a.rank-b.rank||a.i-b.i).map(x=>x.p).slice(0,8);
    for(const [i,p] of matches.entries()){const row=link('','product.html?id='+encodeURIComponent(p.id),'search-suggestions__item');row.id='search-option-'+i;row.setAttribute('role','option');row.setAttribute('aria-selected','false');row.tabIndex=-1;
      const thumb=el('div','search-suggestions__thumb');const fallback=el('img');fallback.src='images/categories/'+p.category+'.svg';fallback.alt='';thumb.append(fallback);const img=el('img');img.alt='';img.hidden=true;img.addEventListener('load',()=>{img.hidden=false;fallback.hidden=true;});img.addEventListener('error',()=>img.remove());img.src=p.image;thumb.append(img);
      const info=el('div','search-suggestions__info');info.append(el('small','',typeLabels[p.category]),el('strong','',p.name));row.append(thumb,info,el('span','search-suggestions__price',money(p.price)));panel.append(row);}
    if(!matches.length)panel.append(el('div','search-suggestions__empty','Ничего не найдено'));
    panel.hidden=false;input.setAttribute('aria-expanded','true');input.removeAttribute('aria-activedescendant');}
  input.addEventListener('input',render);input.addEventListener('focus',render);
  input.addEventListener('keydown',e=>{if(e.key==='Escape'){close();return;}if(e.key==='Tab'){close();return;}if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(panel.hidden)render();if(!matches.length||panel.hidden)return;e.preventDefault();select(e.key==='ArrowDown'?(active+1)%matches.length:(active<0?matches.length-1:(active-1+matches.length)%matches.length));}else if(e.key==='Enter'&&!panel.hidden&&active>=0){e.preventDefault();location.href='product.html?id='+encodeURIComponent(matches[active].id);}});
  document.addEventListener('pointerdown',e=>{if(!form.contains(e.target))close();});form.addEventListener('focusout',e=>{if(!form.contains(e.relatedTarget))close();});
}
initLiveSearch();
