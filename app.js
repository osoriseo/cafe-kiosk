'use strict';
const drinks=[
 {id:'americano',name:'아메리카노',family:'coffee',taste:'plain'},
 {id:'latte',name:'카페라떼',family:'coffee',taste:'sweet'},
 {id:'espresso',name:'에스프레소',family:'coffee',taste:'plain',only:'warm'},
 {id:'strawtea',name:'딸기 차',family:'tea',taste:'sweet'},
 {id:'green',name:'녹차',family:'tea',taste:'plain'},
 {id:'chamomile',name:'캐모마일 꽃차',family:'tea',taste:'plain'},
 {id:'shake',name:'초코쉐이크',family:'other',taste:'sweet',only:'cold'},
 {id:'pear',name:'배 스무디',family:'other',taste:'fruit',only:'cold'},
 {id:'strawmilk',name:'딸기우유',family:'other',taste:'fruit',only:'cold'},
 {id:'chocomilk',name:'초코우유',family:'other',taste:'sweet'},
 {id:'vanilla',name:'바닐라라떼',family:'coffee',taste:'sweet'},
 {id:'mocha',name:'카페모카',family:'coffee',taste:'sweet'},
 {id:'cappuccino',name:'카푸치노',family:'coffee',taste:'plain'},
 {id:'coldbrew',name:'콜드브루',family:'coffee',taste:'plain',only:'cold'},
 {id:'yuja',name:'유자차',family:'tea',taste:'sweet'},
 {id:'lemon',name:'레몬차',family:'tea',taste:'sweet'},
 {id:'peppermint',name:'페퍼민트차',family:'tea',taste:'plain'},
 {id:'mango',name:'망고 스무디',family:'other',taste:'fruit',only:'cold'},
 {id:'blueberry',name:'블루베리 스무디',family:'other',taste:'fruit',only:'cold'},
 {id:'banana',name:'바나나우유',family:'other',taste:'sweet',only:'cold'}
];
const menuInfo={
 americano:[2500,'커피에 물을 더한 음료예요. 우유 없이 깔끔하고 쌉쌀해요.','커피 원두'],
 latte:[3500,'커피에 우유를 넉넉히 넣었어요. 우유의 고소함과 은은한 단맛이 나요.','커피 · 우유'],
 espresso:[2500,'작은 잔에 담은 아주 진한 커피예요. 양은 적고 쓴맛이 강해요.','커피 원두'],
 strawtea:[3800,'딸기청을 물에 풀어 만든 차예요. 우유 없이 딸기의 달콤한 맛을 즐겨요.','딸기'],
 green:[3000,'녹차 잎을 물에 우린 맑은 차예요. 달지 않고 은은하게 쌉쌀해요.','녹차 잎'],
 chamomile:[3500,'작은 하얀 꽃을 우린 허브차예요. 카페인이 없고 은은한 꽃향이 나요.','캐모마일 꽃'],
 shake:[4500,'초콜릿과 우유, 얼음을 곱게 갈았어요. 초코우유보다 걸쭉하고 차가워요.','초콜릿 · 우유'],
 pear:[4500,'배와 얼음을 곱게 갈았어요. 배의 시원한 단맛이 나고 살얼음처럼 걸쭉해요.','배'],
 strawmilk:[4000,'딸기청 위에 우유를 부었어요. 딸기 과육이 씹히고 부드럽고 달콤해요.','딸기 · 우유'],
 chocomilk:[3500,'우유에 초콜릿을 섞었어요. 얼음을 갈지 않아 쉐이크보다 묽고 부드러워요.','초콜릿 · 우유'],
 vanilla:[4000,'커피와 우유에 바닐라 향을 더했어요. 카페라떼보다 달콤하고 향긋해요.','바닐라 · 커피 · 우유'],
 mocha:[4200,'커피와 우유에 초콜릿을 넣었어요. 초코우유와 달리 커피의 쌉쌀함도 나요.','초콜릿 · 커피 · 우유'],
 cappuccino:[3500,'커피 위에 우유 거품을 두껍게 올렸어요. 카페라떼보다 커피 맛이 진해요.','커피 · 우유 거품'],
 coldbrew:[3500,'찬물로 천천히 우린 커피예요. 우유 없이 깔끔하고 묵직한 맛이 나요.','커피 원두'],
 yuja:[3800,'유자 껍질이 든 달콤한 유자청을 물에 풀었어요. 감귤처럼 향긋하고 새콤해요.','유자'],
 lemon:[3800,'레몬청을 물에 풀었어요. 달콤한 맛에 레몬의 새콤한 맛이 어우러져요.','레몬'],
 peppermint:[3500,'박하 잎을 우린 허브차예요. 달지 않고 입안에 시원한 향이 남아요.','박하 잎'],
 mango:[4500,'망고와 얼음을 곱게 갈았어요. 열대 과일의 진한 단맛이 나는 걸쭉한 음료예요.','망고'],
 blueberry:[4500,'블루베리와 얼음을 곱게 갈았어요. 새콤달콤한 보라색 과일 음료예요.','블루베리'],
 banana:[4000,'바나나와 우유를 곱게 섞었어요. 바나나의 달콤한 향과 우유의 고소함이 나요.','바나나 · 우유']
};
for(const d of drinks){[d.price,d.description,d.ingredients]=menuInfo[d.id]}
const money=n=>n.toLocaleString('ko-KR')+'원';
let guideEnabled=true,guideTimer,cart=[],recommendOffset=0,staffOpen=false;
const extras=[['decaf','디카페인 샷 추가',1000],['pearl','펄 추가',700],['cream','휘핑 추가',500],['stevia','저당 스테비아',600]];
function linePrice(s=state){return drinks.find(d=>d.id===s.drink).price+s.shots*600+(s.extras||[]).reduce((n,id)=>n+extras.find(e=>e[0]===id)[2],0)}
function total(){return state.mode==='detailed'?cart.reduce((n,s)=>n+linePrice(s)*s.quantity,0):linePrice()}
function completeOptions(){if(state.mode==='detailed'){cart.push({...state,extras:[...(state.extras||[])],quantity:1});go('catalog')}else go('payment')}
function changeQuantity(i,delta){cart[i].quantity+=delta;if(!cart[i].quantity)cart.splice(i,1);render()}
function nextRecommendations(){recommendOffset=recommendOffset+2>=results().length?0:recommendOffset+2;render()}
function shownResults(){const all=results();return all.slice(recommendOffset,recommendOffset+2)}
const catalogGroups={coffee:'커피',latte:'라떼',milk:'우유 음료',smoothie:'쉐이크·스무디',tea:'차'};
function catalogGroup(d){return d.family==='tea'?'tea':d.family==='coffee'?(['latte','vanilla','mocha','cappuccino'].includes(d.id)?'latte':'coffee'):['shake','pear','mango','blueberry'].includes(d.id)?'smoothie':'milk'}
const familyNames={coffee:'커피',tea:'차 종류',other:'이외 음료'},tasteNames={sweet:'달달한 맛',plain:'달지 않은 맛',fruit:'상큼한 맛'},temperatureNames={warm:'따뜻함',cold:'차가움'};
const screen=document.querySelector('#screen'),nav=document.querySelector('#navigation');
const initial=()=>({page:'home',category:'coffee',mode:'guided',family:'coffee',taste:'sweet',drink:null,temp:null,sugar:100,shots:0,method:'',receipt:false,extras:[]});
let state=initial(),history=[];
function go(page,changes={}){history.push({...state});state={...state,...changes,page};render()}
function home(){state=initial();history=[];cart=[];recommendOffset=0;render()}
function back(){if(history.length){state=history.pop();render()}}
function start(mode){history.push({...state});state={...initial(),mode,page:mode==='detailed'?'catalog':mode==='easy'?'easyCatalog':'drinkType'};render()}
function selectDrink(id){const d=drinks.find(d=>d.id===id);go(d.only?'options':'temperature',{drink:id,temp:d.only||null,sugar:100,shots:0,extras:[]})}
function current(){return drinks.find(d=>d.id===state.drink)}
function results(){return drinks.filter(d=>d.family===state.family&&d.taste===state.taste)}
function art(d,temp){return asset(`assets/${d.id}-${temp||d.only||'warm'}.png`)}
function detail(d){return d.description}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
function asset(path){return path.replace('assets/','')}
const ingredientMap={americano:'coffee',latte:'coffee',espresso:'coffee',strawtea:'strawberry',green:'green',chamomile:'chamomile',shake:'chocolate',pear:'pear',strawmilk:'strawberry',chocomilk:'chocolate'};
function image(d,temp){const wrap=el('span','drink-art'),img=el('img','drink-photo');img.src=art(d,temp);img.alt='';wrap.append(img);if(ingredientMap[d.id]){const ingredient=el('img','ingredient-art');ingredient.src=asset('assets/ingredient-'+ingredientMap[d.id]+'.png');ingredient.alt='';wrap.append(ingredient)}return wrap}
function button(title,fn,secondary=false){const b=el('button','main-button'+(secondary?' secondary':''),title);b.onclick=fn;return b}
function tile(title,fn,{d,temp,note='',color='ivory',compact=false,cls='',symbol=''}={}){const b=el('button',`tile ${color} ${compact?'compact':''} ${cls}`);if(d)b.append(image(d,temp));if(symbol)b.append(el('span','symbol',symbol));b.append(el('strong','',title));if(d)b.append(el('span','price',money(d.price)));if(note)b.append(el('small','',note));b.onclick=fn;return b}
function row(...items){const r=el('div','row');r.append(...items);return r}
function heading(text){screen.append(el('h1','',text))}
function note(text){screen.append(el('p','',text))}
function chosenStrip(){const d=current(),s=el('div','strip'),text=el('div');s.append(image(d,state.temp));text.append(el('strong','',d.name));if(state.temp)text.append(el('p','',temperatureNames[state.temp]));s.append(text);return s}
function summary(){const d=current(),s=el('div','summary');s.append(el('strong','',d.name));let parts=[temperatureNames[state.temp]];if(d.taste==='sweet')parts.push(`당도 ${state.sugar}%`);if(d.family==='coffee'&&state.shots)parts.push(`샷 ${state.shots}번 추가`);parts.push(...(state.extras||[]).map(id=>extras.find(e=>e[0]===id)[1]));s.append(el('p','',parts.join(' · ')),el('p','',money(linePrice())));return s}
function choices(values,selected,label,fn){const r=el('div','choices');for(const v of values){const b=el('button',v===selected?'selected':'',label(v));b.setAttribute('aria-pressed',String(v===selected));b.onclick=()=>fn(v);r.append(b)}return r}
function paid(){state={...state,page:'receipt'};history=[];render()}
function finish(receipt){state={...state,page:'finished',receipt};render();if(receipt)window.print()}
function render(){
 clearInterval(guideTimer);document.querySelector('#finger')?.remove();screen.replaceChildren();nav.replaceChildren();screen.classList.toggle('scroll-screen',['catalog','easyCatalog','custom','cart'].includes(state.page));
 switch(state.page){
 case 'home':{
  const h=el('h1','home-title');h.append('주문 방식을',el('br'),'선택해 주세요');screen.append(h);
  screen.append(tile('상세 주문',()=>start('detailed'),{note:'전체 메뉴를 보며 고를게요',cls:'home'}),tile('쉬운 주문',()=>start('easy'),{note:'큰 그림으로 고를게요',color:'blue',cls:'home'}),tile('주문 추천 받기',()=>start('guided'),{note:'질문에 답하며 고를게요',color:'pink',cls:'home'}));break;
 }
 case 'easyCatalog':{heading('마시고 싶은 음료를 눌러 주세요');const g=el('div','grid easy-grid');for(const d of drinks)g.append(tile(d.name,()=>go('description',{drink:d.id}),{d,note:'눌러서 설명 보기',compact:true}));screen.append(g);break;}
 case 'description':{const d=current();heading(d.name);const box=el('div','description');box.append(image(d),el('strong','',money(d.price)),el('p','',d.description),el('p','ingredients',d.ingredients));screen.append(box,button('이걸로 할게요',()=>selectDrink(d.id)),button('다른 음료 볼래요',back,true));break;}
 case 'categories':heading('어떤 음료를 원하세요?');for(const f of ['coffee','tea','other'])screen.append(tile(familyNames[f],()=>go('catalog',{family:f}),{cls:'category',d:drinks.find(d=>d.id===({coffee:'latte',tea:'chamomile',other:'strawmilk'}[f])),color:f==='coffee'?'ivory':f==='tea'?'blue':'pink'}));break;
 case 'catalog':{
  heading(state.mode==='detailed'?'메뉴를 골라 주세요':`${familyNames[state.family]}에서 골라 주세요`);
  if(state.mode==='detailed')screen.append(choices(Object.keys(catalogGroups),state.category,f=>catalogGroups[f],f=>{state.category=f;render()}));
  const g=el('div','grid');for(const d of drinks.filter(d=>state.mode==='detailed'?catalogGroup(d)===state.category:d.family===state.family))g.append(tile(d.name,()=>selectDrink(d.id),{d,note:d.only?temperatureNames[d.only]+'만 가능':'따뜻함 · 차가움',compact:true}));screen.append(g);const dock=button(`담은 메뉴 ${cart.reduce((n,s)=>n+s.quantity,0)}개 · ${money(cart.reduce((n,s)=>n+linePrice(s)*s.quantity,0))} / 주문 확인하기`,()=>go('cart'));dock.disabled=!cart.length;dock.classList.add('cart-dock');screen.append(dock);break;
 }
 case 'drinkType':heading('어떤 음료를 원하세요?');screen.append(row(tile('커피',()=>go('flavor',{family:'coffee'})),tile('커피 아닌 음료',()=>go('nonCoffee'),{color:'pink'})));break;
 case 'nonCoffee':heading('이 중 어떤 음료를 원하세요?');screen.append(row(tile('차 종류',()=>go('flavor',{family:'tea'}),{color:'blue'}),tile('이외 음료',()=>go('flavor',{family:'other'}),{note:'우유 · 스무디 등',color:'pink'})));break;
 case 'flavor':heading('어떤 맛을 원하세요?');screen.append(row(...(state.family==='other'?['sweet','fruit']:['sweet','plain']).map(t=>tile(tasteNames[t],()=>{recommendOffset=0;go('results',{taste:t})},{color:t==='sweet'?'pink':'blue',note:t==='fruit'?'과일 맛':''}))));break;
 case 'results':{
  heading('이 음료는 어떠세요?');const found=shownResults();screen.append(row(...found.map((d,i)=>tile(d.name,()=>selectDrink(d.id),{d,color:i?'blue':'ivory',note:detail(d),cls:'recommend-card'}))));
  if(found.length>1)screen.append(button('무작위 뽑기',()=>selectDrink(found[Math.floor(Math.random()*found.length)].id)));
  screen.append(button('마음에 드는 메뉴가 없어요.',nextRecommendations,true));break;
 }
 case 'retry':heading('어떻게 고를까요?');screen.append(button('전체 메뉴를 보고 직접 고를래요!',home,true),button('다시 추천 받을래요!',()=>start('guided')));break;
 case 'temperature':heading('온도를 선택해 주세요');screen.append(chosenStrip(),row(tile('따뜻함',()=>go('options',{temp:'warm'}),{d:current(),temp:'warm',color:'pink'}),tile('차가움',()=>go('options',{temp:'cold'}),{d:current(),temp:'cold',color:'blue'})));break;
 case 'options':heading(state.mode==='detailed'?'이 메뉴를 담을까요?':'이대로 주문할까요?');screen.append(chosenStrip(),row(tile('기본',()=>{state.sugar=100;state.shots=0;state.extras=[];completeOptions()},{note:'그대로 주문',color:'blue',symbol:'✓'}),tile('상세 옵션',()=>go('custom'),{note:'변경 항목 확인',color:'pink',symbol:'≡'})));break;
 case 'custom':{
  heading('옵션을 골라 주세요');screen.append(chosenStrip());const d=current();if(!d.only){note('온도');screen.append(choices(['warm','cold'],state.temp,v=>temperatureNames[v],v=>{state.temp=v;render()}))}
  if(d.taste==='sweet'){note('당도');screen.append(choices([0,50,70,100],state.sugar,v=>`${v}%`,v=>{state.sugar=v;render()}))}
  if(d.family==='coffee'){note('샷 추가');screen.append(choices([0,1,2],state.shots,v=>v?`${v}번`:'추가 안 함',v=>{state.shots=v;if(v===2)state.extras=state.extras.filter(x=>x!=='decaf');render()}))}
  if(d.taste!=='sweet'&&d.family!=='coffee')note('이 음료는 기본으로 제공돼요.');for(const [id,label,cost] of extras){if((id==='decaf'&&d.family!=='coffee')||(id==='stevia'&&d.taste!=='sweet'))continue;const b=button(`${(state.extras||[]).includes(id)?'✓ ':''}${label} +${money(cost)}`,()=>{state.extras=state.extras.includes(id)?state.extras.filter(x=>x!==id):[...state.extras,id];if(id==='decaf'&&state.extras.includes(id)&&state.shots===2)state.shots=1;render()},true);b.setAttribute('aria-pressed',String(state.extras.includes(id)));screen.append(b)}note('합계 '+money(linePrice()));screen.append(button('선택 완료',completeOptions));break;
 }
 case 'cart':{heading('담은 메뉴를 확인해 주세요');for(const [i,item] of cart.entries()){const d=drinks.find(d=>d.id===item.drink),box=el('div','summary');box.append(el('strong','',d.name),el('p','',temperatureNames[item.temp]+' · '+money(linePrice(item))),row(button('−',()=>changeQuantity(i,-1),true),el('span','quantity',String(item.quantity)),button('+',()=>changeQuantity(i,1),true)));screen.append(box)}note('합계 '+money(cart.reduce((n,s)=>n+linePrice(s)*s.quantity,0)));screen.append(button('메뉴 더 고르기',()=>go('catalog'),true));const pay=button('결제하기',()=>go('payment'));pay.disabled=!cart.length;screen.append(pay);break;}
 case 'payment':heading('어떻게 결제하시겠어요?');screen.append(state.mode==='detailed'?el('p','summary',`총 ${cart.reduce((n,s)=>n+s.quantity,0)}잔 · ${money(total())}`):summary(),row(tile('카드',()=>go('card',{method:'카드'}),{color:'blue',symbol:'▰'}),tile('기타 결제 수단',()=>go('wallets'),{color:'pink',symbol:'▤'})));break;
 case 'wallets':heading('결제 수단을 골라 주세요');for(const m of ['카카오페이','네이버페이','토스페이','페이코'])screen.append(button(m,()=>go('wallet',{method:m}),true));break;
 case 'card':{heading('카드를 그림처럼 넣어 주세요');const img=el('img','card-art');img.src=asset('assets/card.svg');img.alt='카드를 아래에서 위쪽 투입구로 넣는 모습';screen.append(img,button('카드 넣기',paid));break;}
 case 'wallet':{heading(`${state.method}로 결제해 주세요`);const phone=el('div','phone');phone.innerHTML='<svg viewBox="0 0 90 150" aria-hidden="true"><rect x="8" y="3" width="74" height="142" rx="12" fill="none" stroke="currentColor" stroke-width="6"/><path d="M32 15h26M36 133h18" stroke="currentColor" stroke-width="5"/><path d="m25 73 13 14 27-30" fill="none" stroke="currentColor" stroke-width="7"/></svg>';screen.append(phone,button('결제하기',paid));break;}
 case 'receipt':heading('결제가 완료되었습니다');screen.append(el('span','success','✓'));note('영수증을 출력하시겠습니까?');screen.append(row(tile('예',()=>finish(true),{color:'blue'}),tile('아니오',()=>finish(false))));break;
 case 'finished':heading(state.receipt?'주문 영수증':'주문이 끝났어요');screen.append(state.receipt?summary():chosenStrip());if(state.receipt){if(state.mode==='detailed'){screen.replaceChildren();heading('주문 영수증');for(const item of cart)note(`${drinks.find(d=>d.id===item.drink).name} ${item.quantity}잔 · ${money(linePrice(item)*item.quantity)}`);note('합계 '+money(total()))}note(`결제 수단 · ${state.method}`);screen.append(button('다시 인쇄',()=>window.print(),true))}else note('이용해 주셔서 감사합니다.');screen.append(button('처음으로',home));break;
 }
 if(!['home','receipt','finished'].includes(state.page)){const b=el('button','','이전 화면');b.onclick=back;const h=el('button','','처음으로');h.onclick=home;nav.append(b,h)}
 renderHelpers();
}
function renderHelpers(){
 let support=document.querySelector('#support');if(!support){support=el('div');support.id='support';document.querySelector('#kiosk').append(support)}support.replaceChildren();
 const toggle=button('손가락 안내 '+(guideEnabled?'켜짐':'꺼짐'),()=>{guideEnabled=!guideEnabled;renderHelpers()},true);toggle.setAttribute('aria-pressed',String(guideEnabled));support.append(toggle,button('직원 호출',callStaff,true));
 clearInterval(guideTimer);document.querySelector('#finger')?.remove();if(!guideEnabled||staffOpen)return;
 const finger=el('span','finger','👆');finger.id='finger';finger.setAttribute('aria-hidden','true');document.querySelector('#kiosk').append(finger);let i=0;
 const move=()=>{const buttons=[...screen.querySelectorAll('button:not(:disabled)')].filter(b=>{const r=b.getBoundingClientRect(),s=screen.getBoundingClientRect();return r.top>=s.top&&r.bottom<=s.bottom});if(!buttons.length){finger.hidden=true;return}finger.hidden=false;const b=buttons[i++%buttons.length],r=b.getBoundingClientRect(),k=document.querySelector('#kiosk').getBoundingClientRect(),scale=k.width/520;finger.style.left=((r.right-k.left)/scale-28)+'px';finger.style.top=((r.bottom-k.top)/scale-25)+'px'};move();guideTimer=setInterval(move,2200);
}
function callStaff(){if(staffOpen)return;staffOpen=true;renderHelpers();const previous=document.activeElement,dialog=el('dialog','staff-dialog');dialog.setAttribute('aria-labelledby','staff-title');const title=el('h2','','직원을 불렀어요');title.id='staff-title';dialog.append(title,el('p','','잠시만 기다려 주세요. 곧 도와드릴게요.'),el('p','','천천히 하셔도 괜찮아요.'));const close=()=>{dialog.close();dialog.remove();staffOpen=false;renderHelpers();previous?.focus()};dialog.append(button('확인',close));dialog.addEventListener('cancel',e=>{e.preventDefault();close()});document.querySelector('#kiosk').append(dialog);dialog.showModal()}
function fit(){const s=Math.min(window.innerWidth/520,window.innerHeight/734);const k=document.querySelector('#kiosk');k.style.position='absolute';k.style.left='50%';k.style.top='50%';k.style.transform=`translate(-50%,-50%) scale(${s})`;document.body.style.overflow='hidden'}
window.addEventListener('resize',fit);render();fit();
