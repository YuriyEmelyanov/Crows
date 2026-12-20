(() => {
  const catalogue=window.crowsCatalogue;
  const types={weapon:"Weapons",ammunition:"Ammunition",armor:"Armor",shield:"Shields",alchemy:"Alchemy",gear:"Gear",magic:"Magic items",wearable:"Wearable magic items",supply:"Supplies",light:"Light sources",money:"Coin storage",materials:"Materials",book:"Books",placeholder:"Placeholders",treasure:"Valuables"};
  const schools={Alteration:"Alteration",Benefaction:"Benefaction",Conjuration:"Conjuration",Elemental:"Elemental",Illusion:"Illusion",Necromancy:"Necromancy"};
  const timing={Man:"Maneuver",Act:"Action",Attk:"Attack"};
  const $=id=>document.getElementById(id);
  const el=(name,s,cls)=>{const n=document.createElement(name);if(s)n.textContent=s;if(cls)n.className=cls;return n};
  const normalize=s=>s.toLowerCase().replace(/ё/g,"е").normalize("NFKC").replace(/['’]/g,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();
  const inf=(x,word)=>x===undefined?null:word+" "+x;
  const values=(node,opts)=>node.replaceChildren(...opts.map(([key,label])=>{const o=el("option",label);o.value=key;return o}));
  let view="equipment";
  const list=$("catalog-list"), inp=$("catalog-q"), type=$("catalog-type"), rank=$("catalog-rank");
  function mode(name,{clear=false}={}){
    if(clear||view!==name)inp.value="";
    view=name;
    const spell=view==="spells";
    $("catalog-rank-label").hidden=!spell;
    $("equipment").setAttribute("aria-current",String(!spell));$("spells").setAttribute("aria-current",String(spell));
    values(type,[["",spell?"All schools":"All types"],...Object.entries(spell?schools:types)]);
    values(rank,[["","All ranks"],...[0,1,2,3,4,5].map(x=>[x,"Rank "+x])]);
    type.value="";rank.value="";
    $("catalog-intro").textContent=spell?"All 81 spells from the core cards. M = Mind. Duration dice and a book’s usage dice are tracked separately.":"All 126 core cards other than individual spellbooks. A = Agility; S = Strength; RR = resistance roll. Range is in squares; prices are in gold coins (gc).";
    render();
  }
  function card(row){
    const c=el("article",null,"item-card");c.id=row.id;
    c.append(el("h3",row.en));
    const spell=row.kind==="spellbook";
    const tags=spell?[inf(row.rank,"Rank"),schools[row.school],timing[row.timing],row.self?"Self":null,inf(row.melee,"Melee"),inf(row.ranged,"Ranged"),row.duration]:[types[row.kind],inf(row.melee,"Melee"),inf(row.ranged,"Ranged"),inf(row.defense,"Armor Defense")];
    c.append(el("div",tags.filter(Boolean).join(" · "),"tags"),el("p",row.effect));
    if(row.tiers){
      const t=el("div",null,"tiers");t.setAttribute("aria-label",spell?"Effect by tier":"Damage by tier");
      for(let i=0;i<row.tiers.length;i++){const p=el("div");p.append(el("b",["I · ≤11","II · 12–16","III · 17+"][i]),document.createTextNode(row.tiers[i]));t.append(p)}
      c.append(t)
    }
    const meta=[row.attack,inf(row.slots,"Slots:"),row.stack>1?inf(row.stack,"Stack:"):null,inf(row.usageDice,"Usage dice:"),row.usageRule,row.price!==undefined?row.price.toLocaleString("en-US")+" gc":null];
    c.append(el("p",meta.filter(Boolean).join(" · ")));
    c.append(el("p","Inventory Cards · p. "+row.page,"ref"));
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
    if(!spell)visible.sort((a,b)=>a.en.localeCompare(b.en,"en"));
    $("catalog-count").textContent="Showing "+visible.length+" of "+entries.length;
    list.replaceChildren(...visible.map(card));
    if(!visible.length)list.append(el("p","No matches. Try another name or effect, or clear a filter."));
  }
  function route(){
    let hash;try{hash=decodeURIComponent(location.hash.slice(1));}catch{return}
    if(hash==="spells"||hash==="equipment"){if(hash!==view)mode(hash);return}
    const row=catalogue.find(x=>x.id===hash);
    if(row){mode(row.kind==="spellbook"?"spells":"equipment",{clear:true});$(hash)?.scrollIntoView()}
  }
  inp.addEventListener("input",render);type.addEventListener("change",render);rank.addEventListener("change",render);
  window.addEventListener("hashchange",route);
  mode("equipment");route();
})();
