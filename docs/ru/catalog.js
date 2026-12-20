(() => {
  const catalogue=window.crowsCatalogue;
  const types={weapon:"Оружие",ammunition:"Боеприпасы",armor:"Броня",shield:"Щиты",alchemy:"Алхимия",gear:"Обычные вещи",magic:"Магические предметы",wearable:"Носимые волшебные предметы",supply:"Припасы",light:"Свет",money:"Хранение монет",materials:"Материалы",book:"Книги",placeholder:"Шаблоны",treasure:"Ценности"};
  const schools={Alteration:"Преображение",Benefaction:"Благодеяние",Conjuration:"Призыв",Elemental:"Стихии",Illusion:"Иллюзия",Necromancy:"Некромантия"};
  const timing={Man:"манёвр",Act:"действие",Attk:"атака"};
  const $=id=>document.getElementById(id);
  const el=(name,s,cls)=>{const n=document.createElement(name);if(s)n.textContent=s;if(cls)n.className=cls;return n};
  const normalize=s=>s.toLowerCase().replace(/ё/g,"е").replace(/[^\p{L}\p{N}]+/gu," ").trim();
  const inf=(x,word)=>x===undefined?null:word+" "+x;
  const values=(node,opts)=>node.replaceChildren(...opts.map(([key,label])=>{const o=el("option",label);o.value=key;return o}));
  let view="equipment";
  const list=$("catalog-list"), inp=$("catalog-q"), type=$("catalog-type"), rank=$("catalog-rank");
  function mode(name,reset=true){
    if(reset&&view!==name)inp.value="";
    view=name;
    const spell=view==="spells";
    $("catalog-rank-label").hidden=!spell;
    $("equipment").setAttribute("aria-current",String(!spell));$("spells").setAttribute("aria-current",String(spell));
    values(type,[["",spell?"Все школы":"Все типы"],...Object.entries(spell?schools:types)]);
    values(rank,[["","Все ранги"],...[0,1,2,3,4,5].map(x=>[x,"Ранг "+x])]);
    $("catalog-intro").textContent=spell?"Все 81 заклинание из базовых карточек. Р = Разум. Кости длительности и расход книги считаются отдельно.":"Все 126 карточек базового набора, не считая книг отдельных заклинаний. Л = Ловкость, С = Сила. Боевая дальность в клетках; стоимость в золотых монетах.";
    render();
  }
  function card(row){
    const c=el("article",null,"item-card");c.id=row.id;
    c.append(el("h3",row.ru),el("p",row.en,"en"));
    const spell=row.kind==="spellbook";
    const tags=spell?[inf(row.rank,"Ранг"),schools[row.school],timing[row.timing],row.self?"на себя":null,inf(row.melee,"ближняя"),inf(row.ranged,"дальняя"),row.duration]:[types[row.kind],inf(row.melee,"ближняя"),inf(row.ranged,"дальняя"),inf(row.defense,"защита")];
    c.append(el("div",tags.filter(Boolean).join(" · "),"tags"),el("p",row.effect));
    if(row.tiers){
      const t=el("div",null,"tiers");t.setAttribute("aria-label",spell?"Эффект по ступеням":"Урон по ступеням");
      for(let i=0;i<row.tiers.length;i++){const p=el("div");p.append(el("b",["I · ≤11","II · 12–16","III · 17+"][i]),document.createTextNode(row.tiers[i]));t.append(p)}
      c.append(t)
    }
    const meta=[row.attack,inf(row.slots,"Ячеек:"),row.stack>1?inf(row.stack,"В стопке:"):null,inf(row.usageDice,"Костей использования:"),row.usageRule,row.price!==undefined?row.price.toLocaleString("ru-RU")+" зм":null];
    c.append(el("p",meta.filter(Boolean).join(" · ")));
    c.append(el("p","Inventory Cards · с. "+row.page,"ref"));
    return c;
  }
  function render(){
    const spell=view==="spells", terms=normalize(inp.value).split(" ").filter(Boolean);
    const entries=catalogue.filter(row=>(row.kind==="spellbook")===spell);
    const visible=entries.filter(row=>{
      if(type.value&&(spell?row.school:row.kind)!==type.value)return false;
      if(spell&&rank.value!==""&&row.rank!==Number(rank.value))return false;
      const hay=normalize([row.ru,row.en,row.effect,types[row.kind],schools[row.school],timing[row.timing],...(row.tiers||[])].filter(Boolean).join(" "));
      return terms.every(t=>hay.includes(t)||(t.length>=6&&hay.includes(t.slice(0,-2))));
    });
    if(!spell)visible.sort((a,b)=>a.ru.localeCompare(b.ru,"ru"));
    $("catalog-count").textContent="Показано "+visible.length+" из "+entries.length;
    list.replaceChildren(...visible.map(card));
    if(!visible.length)list.append(el("p","Ничего не найдено. Попробуй другое название, эффект или сбрось фильтр."));
  }
  function route(){
    const hash=decodeURIComponent(location.hash.slice(1));
    if(hash==="spells"||hash==="equipment"){mode(hash);return}
    const row=catalogue.find(x=>x.id===hash);
    if(row){mode(row.kind==="spellbook"?"spells":"equipment");document.getElementById(hash)?.scrollIntoView()}
  }
  inp.addEventListener("input",render);type.addEventListener("change",render);rank.addEventListener("change",render);
  window.addEventListener("hashchange",route);
  mode("equipment",false);route();
})();
