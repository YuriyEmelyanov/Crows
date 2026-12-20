(() => {
"use strict";
const official="https://www.patreon.com/mcdm/posts/crows-public-3-172281213";
const rules="Книга правил", chars="Книга персонажей";
const groups=["Герой","Проверки","Снаряжение","Бой","Магия","Вылазка","Отдых","Развитие"];
const data=[
["background","Герой","Предыстория","Background","Выбирает стартовый набор: сильную характеристику, выносливость, черту, специализации и снаряжение. При генерации два d6 читаются по порядку: 1–2 и 2–1 не одно и то же.",chars,"Создание персонажа","создать генерация профессия ручной выбор"],
["characteristics","Герой","Характеристики","Characteristics","Ловкость помогает уклоняться, красться и пользоваться лёгким или дистанционным оружием. Разум нужен для магии, наблюдательности и знаний. Сила нужна для физического усилия и части атак. По ситуации ведущий определяет, что подходит.",rules,"Characteristics / Tests","сила ловкость разум S A M strength agility mind"],
["trait","Герой","Черта","Trait","Черта меняет конкретное правило для героя, например использование снаряжения или отдых. Первую даёт предыстория. При выборе новой сверяй её условия, а не только название.",chars,"Traits / Trait Trees","талант способность характеристика"],
["connection","Герой","Связь в деревне","NPC Connection","У ворона есть значимый человек в родной деревне. Кто вам этот человек и какую выгоду даёт связь — разные вопросы. Опиши отношения, затем уточни, когда работает выбранная выгода.",chars,"NPC Connection","дом родная домашняя деревня отношения выгода npc"],
["omen","Герой","Примета","Omen","Примета — деталь образа, которая помогает сыграть героя. Не добавляй к броску бонус только за наличие приметы: игровое преимущество должно следовать из ситуации или конкретного правила.",chars,"Создание персонажа","особенность персонажа внешность"],
["test","Проверки","Проверка и три ступени","Test / tiers","Брось 2d10 и прибавь подходящую характеристику. До 11 включительно — неудача; 12–16 — частичный успех или успех с ценой; от 17 — полный успех. Для атак и заклинаний конкретный эффект может быть указан на карточке.",rules,"Tests / Test Results","бросок 2d10 успех ступень степень сложность проверка риск"],
["crit","Проверки","Крит и рок","Crit / Doom","Смотри на сумму самих кубиков: 19–20 дают третью ступень с дополнительной выгодой; 2–3 дают первую с серьёзным осложнением. Модификаторы и усилие не превращают рок в успех.",rules,"Crits and Dooms","фатум провал натуральный кости"],
["edges","Проверки","Преимущество и помеха","Edge / Bane","Одно преимущество прибавляет 2, одна помеха отнимает 2. Двойное преимущество поднимает ступень, двойная помеха опускает; в этих случаях не добавляй ещё ±2. Встречные преимущества и помехи сначала компенсируют друг друга.",rules,"Edges and Banes","бонус штраф преимущество помеха double edge bane"],
["effort","Проверки","Усилие и специализация","Effort / Expertise","После подходящей проверки без рока назови применимую специализацию. Обычно одно усилие повышает ступень на одну, максимум до третьей. Специализация не даёт отдельного запаса: все списания идут из общего усилия героя. Стартовый максимум — 2.",rules,"Effort & Expertise","усилие специализация скрытность скрыться stealth ячейки трата"],
["retry","Проверки","Повторная попытка","Trying Again","Не перебрасывай провал при тех же условиях. Измени подход: раздобудь инструмент, попроси подходящую помощь или найди другой путь. Если хороший план снимает риск, ведущий может не требовать броска.",rules,"Trying Again / Tests","повтор переброс план помощь"],
["inventory","Снаряжение","Рюкзак, пояс и руки","Inventory Slots","У героя 10 ячеек рюкзака, 4 на поясе и 2 в руках. Для носимых магических предметов предусмотрены ещё 3 особые ячейки. Громоздкая вещь занимает соседние ячейки одного типа; палатка или двуручный меч занимают по две ячейки в рюкзаке.",rules,"Inventory Slots / Magic Item Slots","багаж слоты вещи предметы палатка tent greatsword инвентарь"],
["draw","Снаряжение","Достать вещь в бою","Swapping Slots","Вне боевых раундов вещи можно переставлять свободно. В раундах перестановка между поясом и руками требует манёвра. Чтобы за манёвр достать вещь из рюкзака, назови её и брось d10: нужно достичь номера хотя бы одной занятой ею ячейки.",rules,"Swapping Slots","переложить достать вытащить сменить слоты карман глубина"],
["usage","Снаряжение","Кубики использования","Usage Dice · UD","Кубик использования — d6. Карточка говорит, когда их бросать. Каждый результат 1 или 2 убирает один кубик; при нуле предмет выдохся, сломался или закончился, в зависимости от вида. Не путай кубики запаса предмета с кубиками длительности эффекта.",rules,"Usage Dice","расход ресурс сломался факел свет ud заряд"],
["wounds","Снаряжение","Раны в ячейках","Wounds","После исчерпания защиты и выносливости новый урон превращается в раны. Игрок выбирает ячейки рюкзака, куда их поставить. Каждая ячейка, в которой есть и вещь, и рана, отнимает 1 от скорости. Переложить вещь — не значит переместить рану.",rules,"Damage / Wounds","wound рана лечение пластырь скорость injury stamina"],
["armor","Бой","Защита и выносливость","Armor Defense / Stamina","Сначала урон уменьшает защиту, потом выносливость; у ворона остаток превращается в раны. Носимая броня и щит — не одно и то же: проверь карточку и то, где находится предмет.",rules,"Damage / Wearing Armor","щит доспех броня здоровье AD hp урон"],
["attack","Бой","Атака оружием","Attack","Бросок определяет ступень, а карточка оружия — урон и дополнительные последствия. Сначала проверь, что оружие в руках, цель в пределах дальности, а для стрелкового оружия учтены боеприпасы.",rules,"Attacks / Combat","атака урон оружие knife bow shortbow нож лук стрелы бросок"],
["turns","Бой","Порядок раунда","Initiative / Fast and Slow Turns","Определите, какая сторона первая. Сначала быстрые ходы первой и второй сторон, затем медленные ходы первой и второй. Быстрый ход даёт действие или манёвр. Медленный даёт действие и манёвр либо два манёвра. Перемещение — манёвр.",rules,"Combat / Fast Turn / Slow Turn","инициатива раунд очередность быстрый медленный боевой ход"],
["maneuver","Бой","Манёвры и реакции","Maneuvers / Reactions","Манёвр можно потратить, например, чтобы вынуть вещь, переставить снаряжение между поясом и руками или вырваться из захвата. Реакцию объявляют при её конкретном условии, в том числе не в свой ход.",rules,"Maneuvers / Reactions","маневр вырваться reaction реакция условие действие"],
["held","Бой","Вырваться из захвата","Escape Grab","Попытка вырваться из захвата — манёвр. Брось 2d10 + Ловкость или Сила и сверь свою ступень с результатом Escape Grab. Ограничения захвата — в Conditions.",rules,"Conditions: Grabbed / Escape Grab","захват схвачен удержали схватили вырваться освобождение состояние"],
["conditions","Бой","Состояния: первые действия","Conditions","При захвате можно вырваться манёвром; если тебя сбили с ног, проверь, можешь ли встать; без сознания сам не действуешь. Состояние может задавать дополнительные запреты или отдельное условие снятия — смотри его описание.",rules,"Conditions","состояние сбит с ног лежу prone unconscious сознание захват"],
["spell","Магия","Как читать карточку заклинания","Spellbook","Возьми книгу в руку, проверь момент применения, дальность, цели и длительность. Обычно для сотворения используют 2d10 + Разум. Дальше смотри нужную ступень именно на этой карточке; разные книги не дают одинакового эффекта.",rules,"Spellcasting / Spellbooks","магия каст книга чтение заклинание сила школы"],
["chaos","Магия","Хаос и обратный удар","Chaos / Backlash","Рок сразу вызывает обратный удар. На обычной первой ступени проверь хаос: d10 + ранг заклинания; с 8 начинается обратный удар вместо обычного эффекта. Для определения последствия используется d100 + ранг.",rules,"Chaos Roll / Backlashes","магия откат провал антиуспех хаос ранг"],
["healing","Магия","Малое исцеление","Minor Healing","Книга может помочь самому ворону или одной другой цели, если она подходит по карточке. Выбери цель до броска, затем сверь ступень, величину восстановления и расход книги. Не списывай раны по аналогии: восстановление выносливости — не то же самое.",rules,"Spellcasting; базовые карточки, Minor Healing","заживление лечение малое исцеление heal восстановление"],
["delve","Вылазка","Ход исследования","Dungeon Turn · DT","При входе начинается ход, обычно на 30 реальных минут. В конце бросают кубики использования для света и эффектов, привязанных к концу хода; ведущий проверяет встречу, затем начинается новый ход. Вне подземелья для таких эффектов один ход обычно соответствует двум часам в мире игры.",rules,"Dungeon Turns / Dungeon Encounters","подземелье ход свет факел исследование время"],
["travel","Вылазка","Темп и роли в пути","Overland Travel","Медленный / обычный / быстрый темп: 1 / 2 / 3 гекса до поправок, базовое число встречи 2 / 4 / 6. Медленный даёт преимущество ролевым проверкам, быстрый — помеху. Порядок рискованных ролей: поддержка → проводник → разведчик → следопыт.",rules,"Travel Procedure / Travel Pace / Travel Roles","путешествие скорость вылазка гекс навигация разведчик следопыт проводник темп en"],
["miasma","Вылазка","Миазма и укрытие","Miasma","Обычная палатка защищает от погоды, но не от миазмы. Полностью замкнутое каменное или металлическое помещение не пропускает миазму. В зоне защиты маяка её тоже нет.",rules,"Miasma / Resting","туман отравление маска маяк защита ночь лагерь укрытие"],
["miasma-rest","Отдых","Отдых в миазме","Miasma Resistance Roll","Обычное усилие не восстанавливается. После завершения отдыха человек бросает 2d10 + Разум − накопленная жестокость. Первая ступень даёт жестокость и эффект; вторая не меняет ничего; третья позволяет убрать все свои уровни жестокости или поднять результат одного другого отдыхавшего на ступень.",rules,"Miasma Effects / Resting","жестокость cruelty бросок сопротивление миазма"],
["rest","Отдых","Как завершить отдых","Resting","Для отдыха нужны 6 часов без прерывания, из них хотя бы 4 часа сна, и еда. Завершение возвращает выносливость и позволяет снять одну выбранную рану. Обычное восстановление усилия требует защиты от миазмы; прерванный отдых нельзя засчитать как завершённый.",rules,"Resting / Rest Activities","сон восстановиться лагерь рацион пища рана усилие recharge"],
["watch","Отдых","Дозор и занятия","Rest Activities","Договоритесь, кто спит и кто на дозоре. За отдых обычно можно выбрать одно лёгкое занятие, например починку или изучение предмета; результат применяют только после завершения отдыха.",rules,"Rest Activities","дозор починка крафт изготовление identify лагерь"],
["xp","Развитие","Опыт за добычу","XP / Total XP","Подходящая добыча засчитывается при возвращении домой: её стоимость делят на число игроков. Не каждая вещь даёт опыт, у уникальных предметов он может быть указан отдельно. Храни накопленный за всю игру опыт и уже потраченный отдельно.",chars,"Advancement","опыт добыча сокровища золото уровень тхр txp"],
["level","Развитие","Повышение уровня","Level Up","Второй уровень начинается со 100 суммарного опыта. Бонусы становятся доступны после завершённого отдыха. При повышении герой, как правило, получает +2 к выносливости и специализацию; изменения максимума усилия и характеристик происходят на указанных в таблице уровнях.",chars,"Character Level / Advancement","прокачка уровень опыт 100 txp expertise"],
["buy-traits","Развитие","Покупка новой черты","Buying Traits","Покупка черт — не повышение уровня: она тратит доступный опыт, но не уменьшает сумму для уровня. После отдыха можно купить начальную черту дерева или черту, связанную с уже взятой; проверь цену конкретного узла.",chars,"Buying Traits / Trait Trees","черта купить трата xp дерево"],
];
for(const [id,group,title,en,summary,book,page,tags] of window.crowsRulesExtra??[]){
 data.push([id,group,title,en,summary,book==="C"?chars:rules,"PDF · с. "+page,tags]);
 if(!groups.includes(group))groups.push(group);
}
const get=id=>document.getElementById(id);
const input=get("q"), clear=get("clear"), filters=get("filters"), results=get("results"), status=get("count");
const norm=v=>v.toLowerCase().replace(/ё/g,"е").normalize("NFKC").replace(/[^\p{L}\p{N}]+/gu," ").trim();
const index=data.map(([id,group,title,en,summary,book,source,tags])=>({id,group,title,en,summary,book,source,hay:norm([group,title,en,summary,tags].join(" ")),priority:norm([title,en,tags].join(" "))}));
let active="Все";
const filtersByName=new Map();
for(const label of ["Все",...groups]){
 const btn=document.createElement("button");btn.type="button";btn.textContent=({Магия:"Механика магии",Снаряжение:"Правила инвентаря"})[label]??label;btn.setAttribute("aria-pressed",String(label===active));
 btn.addEventListener("click",()=>{active=label;render();});filtersByName.set(label,btn);filters.append(btn);
}
const make=(tag,value,className)=>{const el=document.createElement(tag);if(value)el.textContent=value;if(className)el.className=className;return el;};
function match(row,term){
 if(row.hay.includes(term))return true;
 if(term.length<6)return false;
 return row.hay.includes(term.slice(0,-2));
}
function render(){
 const terms=norm(input.value).split(" ").filter(Boolean);
 const visible=index.filter(row=>(active==="Все"||row.group===active)&&(row.group!=="Черты"||active==="Черты"||terms.length)&&terms.every(term=>match(row,term)));
 if(terms.length)visible.sort((a,b)=>terms.filter(t=>b.priority.includes(t)).length-terms.filter(t=>a.priority.includes(t)).length);
 for(const [label,btn] of filtersByName)btn.setAttribute("aria-pressed",String(label===active));
 clear.hidden=!input.value;
 results.replaceChildren();
 const cardMatches=terms.length && (active==="Все"||active==="Магия"||active==="Снаряжение") ? (window.crowsCatalogue??[]).filter(row=>{
   if(active==="Магия"&&row.kind!=="spellbook"||active==="Снаряжение"&&row.kind==="spellbook")return false;
   return terms.every(t=>match({hay:norm([row.ru,row.en,row.effect].join(" "))},t));
 }) : [];
 status.textContent=terms.length||active!=="Все"?"Статей: "+visible.length+(cardMatches.length?" · Карточек: "+cardMatches.length:""):"Статей: "+visible.length;
 for(const row of cardMatches){
   const item=make("article",null,"entry");const link=make("a",row.ru);link.href="#"+row.id;
   const h=make("h3");h.append(link,make("small",row.en));item.append(make("div",row.kind==="spellbook"?"Заклинание":"Предмет","summaryGroup"),h,make("p",row.effect,"cardBody"));results.append(item);
 }
 if(!visible.length&&!cardMatches.length){results.append(make("p","Ничего не нашлось. Попробуй другое слово или выбери «Все».","empty"));return;}
 for(const row of visible){
   const entry=make("article",null,"entry");entry.id="entry-"+row.id;
   const name=make("h3",row.title);name.append(make("small",row.en));
   const section=make("div",row.group,"summaryGroup");
   const body=make("div",null,"cardBody");body.append(make("p",row.summary));
   const links=make("div",null,"cardMeta");
   const src=make("a",row.book+" ↗");src.href=official;src.target="_blank";src.rel="noopener noreferrer";links.append(src,make("span",row.source));
   if(row.group==="Черты"){const local=make("a","В дереве ↓");local.href="traits.html#"+row.id;links.append(local);}
   else if(get(row.id)){const local=make("a","Таблица ↓");local.href="#"+row.id;links.append(local);}

   const link=make("a","Ссылка", "permalink");link.href="#"+entry.id;link.setAttribute("aria-label","Ссылка: "+row.title);links.append(link);
   body.append(links);entry.append(section,name,body);results.append(entry);
 }
}
function openHash(){
 const id=location.hash.slice(1);if(!id.startsWith("entry-"))return;
 let target=get(id);
 if(!target){active="Все";input.value="";render();target=get(id);}
 if(target)target.scrollIntoView({block:"start"});
}
for(const [level,xp,effort,characteristic] of window.crowsLevels??[]){
 const tr=make("tr");const th=make("th",String(level));th.scope="row";tr.append(th,
  make("td",xp.toLocaleString("ru-RU")),make("td",String(effort)),make("td",characteristic?"Да":"—"));
 get("levels-body").append(tr);
}
get("print-guide").addEventListener("click",()=>window.print());
input.disabled=false;
input.addEventListener("input",render);
clear.addEventListener("click",()=>{input.value="";render();input.focus();});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&document.activeElement===input&&input.value){input.value="";render();}});
window.addEventListener("hashchange",openHash);
render();openHash();
})();
