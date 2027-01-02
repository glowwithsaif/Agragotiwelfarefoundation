const CONFIG={
  saveUrl:'https://script.google.com/macros/s/AKfycbwNNGLxtbcytfl7YFrIKiPHD9bNSU8vFi4VGj3ZVns-CpWsiOfU0sPIlJfkxgwzoWjb/exec',            // paste your Apps Script web app URL here
  memberUrl:'https://script.google.com/macros/s/AKfycbxpVJcfWboVp2VKsnqhWh_qBlnbYJVP9UshyxMGd4ud2m8pHeW2n3AFqnbRqgF5Pc0f/exec',          // new member sheet: paste its Apps Script URL here (see MEMBER-SHEET-SETUP.txt)
  helpline:'01856-355363',gapDays:90, // set true only with donors' permission
  facebook:'https://www.facebook.com/Agragotiwelfarefoundation',whatsapp:'' // full links
};
// member requests go to their own sheet once memberUrl is filled in
const urlFor=type=>/^(member|donation|donor)/.test(type)&&CONFIG.memberUrl||CONFIG.saveUrl;
const PAY={Bkash:{'Send Money':'01856-355363',Payment:'01717-420148',c:'#E2136E'},Nagad:{'Send Money':'01717-420148',c:'#ED1C24'},Rocket:{Agent:'01717-420148',c:'#8C3494'},Bank:{c:'#00664E'}};
const BANKS=[['Dutch Bangla Bank Ltd','7017 5128 85 634'],['The City Bank','101 110 1234 567']];
const GROUPS=['A+','A-','B+','B-','O+','O-','AB+','AB-'];
const $=(s,e=document)=>e.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const icon=p=>`<svg viewBox="0 0 24 24"><path d="${p}"/></svg>`;
const I={check:'M12 22a10 10 0 100-20 10 10 0 000 20zM8 12l3 3 5-6',shirt:'M8 3L3 6l2 5 2-1v11h10V10l2 1 2-5-5-3a4 4 0 01-8 0z',phone:'M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2z',pin:'M12 22s-7-7-7-12a7 7 0 0114 0c0 5-7 12-7 12zM12 13a3 3 0 100-6 3 3 0 000 6z',home:'M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6',blood:'M12 3C9 7 5 11 5 15a7 7 0 0014 0c0-4-4-8-7-12zM12 12v6M9 15h6',join:'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-9 14-9 14 0M16 3a4 4 0 010 8M18 15c3 1 4 3 4 6',donate:'M12 10S8 8 8 5a2 2 0 014-1 2 2 0 014 1c0 3-4 5-4 5zM3 14v7M3 15c5-3 7 1 11 1h-4M6 20l8 1 7-5c-1-2-3-1-6 0',search:'M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l5 5',user:'M10 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-9 13-10 15-4M15 19l2 2 5-5',bag:'M4 8h16v13H4zM8 8V6a4 4 0 018 0v2M12 11v6M9 14h6',clock:'M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2',heart:'M12 21C-4 11 5-1 12 7c7-8 16 4 0 14z'};
const NAV=[['home','Home'],['blood','Blood'],['join','Join'],['donate','Donate']];
const BACK='<span><svg viewBox="0 0 24 24"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></span>Back';
const btn=(href,text,cls='',ic='')=>`<a class="btn ${cls}" href="${href}">${text}${ic&&icon(I[ic])}</a>`;
const field=(name,label,type='text',opt=false,extra='')=>`<label>${label}<input name="${name}" type="${type}" ${opt?'':'required'} ${extra}></label>`;
const select=(name,label,list,opt=false)=>`<label>${label}<select name="${name}" ${opt?'':'required'}><option value="">Select</option>${list.map(x=>`<option>${x}</option>`).join('')}</select></label>`;
const submit=t=>`<button class="btn navy full" style="margin-top:20px">${t}</button>`;
const page=(title,sub,body)=>`<div class="wrap page"><button type="button" data-back>${BACK}</button>${title?`<h1 style="margin-top:20px">${title}</h1><small>${sub}</small>`:''}${body}</div>`;
const groupPicker=()=>`<div class="finder"><b>Select your Blood group</b><div class="groups">${GROUPS.map(g=>`<button type="button" class="btn red" data-group="${g}">${g}</button>`).join('')}</div></div><input type="hidden" name="group">`;
const PROJECTS=[['Community','signing'],['Tree Plantation','tree'],['Winter Clothes','winter'],['Relief','relief','center 28%'],['Winter Clothes','kids']];
const views={
home:()=>`<section class="split"><img class="photo" src="img/hero.jpg" alt="Volunteer donating blood"><div class="wrap"><div class="stack">${btn('#blood','Search for Blood','red','search')}${btn('#donor','Become a Donor')}</div></div></section>
<section class="about-sec wrap"><h2>Who we are?</h2><div class="about-grid">${[['heart','For the child who needs','care.','red'],['join','The family who needs','support.',''],['blood','The person searching for','blood.','red']].map(([i,a,w,c])=>`<div class="need ${c?'warm':''}"><span>${icon(I[i])}</span><p>${a}</p><em>${w}</em></div>`).join('')}<div class="need"><span>${icon(I.user)}</span><p>Together, we can be</p><em>there.</em></div></div></section>
<section class="split"><img class="photo" src="img/team.jpg" alt="Foundation members"><div class="wrap"><div class="row">${btn('#join','Become a Member','navy','user')}${btn('#donate','Donate','','heart')}</div></div></section>
<section class="ongoing wrap"><article><div class="shot"><img class="photo" src="img/cards.jpg" alt="Installing a reminder card"><span class="pill"><i class="dot"></i>Ongoing Project</span></div><div class="body"><h3>Spreading remembrance of Allah</h3><p class="clamp" id="about-project">This is an ongoing community initiative by <b>Agragoti Welfare Foundation</b> to place short, simple reminders of dhikr and good habits in public spaces. So far, we have created and installed 100+ cards in two settings.</p><button type="button" class="readmore" data-read aria-expanded="false" aria-controls="about-project">Read more</button><div class="row"><button class="btn navy" data-scroll="impact">See our impact</button>${btn('#project','View Details')}</div></div></article></section>
<section class="wrap" id="impact"><h2>Our impact so far</h2><p class="center" style="margin-bottom:16px"><b>Together, we're making a real difference in our community.</b></p><div class="stories">${[['home','200+','Families Supported','Standing beside families when help matters most.'],['check','30+','Projects Completed','Community-led work with real, visible results.'],['join','60+','Active Volunteers','Passionate people who power our mission.'],['shirt','100+','Families Clothed','Essential clothing delivered through our drives.']].map(([i,n,t,q])=>`<article><span>${icon(I[i])}</span><b>${n}</b><h4>${t}</h4><p>${q}</p></article>`).join('')}</div></section>
<section class="narrow"><h2>Our work</h2><div class="chips">${['All Projects','Tree Plantation','Winter Clothes','Relief','Community'].map((c,i)=>`<button class="btn ${i?'':'green'}" data-cat="${c}">${c}</button>`).join('')}</div><div class="slider"><img id="slide" class="photo" src="${src('signing')}" alt="Project"><span id="count">1 / 5</span><button id="prev" aria-label="Previous">‹</button><button id="next" aria-label="Next">›</button></div><div class="wrap">${btn('#project','View Details')}</div></section>
<section class="wrap stats-sec"><div class="stats">${[['user','100+','Registered Donor'],['bag','45+','Units Donated'],['clock','24H','Emergency Support']].map(([i,n,t])=>`<div>${icon(I[i])}<b>${n}</b>${t}</div>`).join('')}</div></section>
<section class="join-sec"><div class="wrap page"><h2>Join with us</h2><p>You can support our mission of serving humanity by connecting with us through any of the options below.</p><nav class="join-list">${[['donate','donate','Make a Donation','Mobile banking or bank transfer'],['join','user','Become a Member','A monthly contribution from ৳100'],['donor','blood','Become a Blood Donor','Add your name to our donor list']].map(([h,i,t,d])=>`<a href="#${h}" class="to-${h}"><span>${icon(I[i])}</span><div><b>${t}</b><small>${d}</small></div>${icon('M9 6l6 6-6 6')}</a>`).join('')}</nav><h2>Connect with us</h2><div class="row"><button class="btn navy" data-link="facebook">Facebook Page</button><button class="btn green" data-link="whatsapp">WhatsApp</button></div></div></section>`,
project:()=>page('Spreading Remembrance of Allah','Ongoing project',`<img class="full" style="margin:16px 0" src="${src('cards')}" alt=""><p>Short reminders of dhikr and good habits, placed in public spaces. 100+ cards created and installed in two settings.</p>`),
blood:()=>`<div class="wrap page"><button type="button" data-back class="back">${BACK}</button>${switcher('blood')}<h1>Search for donors</h1><small>No Login or Registration Required</small><div class="finder"><b>Select Needed Blood group</b><div class="groups">${GROUPS.map(g=>`<button type="button" class="btn red ${g==find.group?'on':''}" data-find="${g}">${g}</button>`).join('')}</div></div>${select('district','Select District',Object.keys(GEO))}${select('upazila','Select Upazila (optional)',[])}<button class="btn navy full" id="go" style="margin-top:12px">Search</button><div id="donors" aria-live="polite"></div></div>`,
submitted:()=>{
  if(!req)return views.request();
  const sent=!!CONFIG.saveUrl,d=req.date.split('-').reverse().join('/'),[h,m]=req.time.split(':');
  const time=`${String(h%12||12).padStart(2,'0')}:${m} ${h<12?'AM':'PM'}`;
  return `<div class="wrap page"><div class="done"><svg viewBox="0 0 90 90"><path fill="#04533F" d="M45 6C36 24 19 39 19 57a26 26 0 0052 0C71 39 54 24 45 6z"/><path stroke="#fff" stroke-width="7" d="M45 44v26M32 57h26"/>${sent?'<circle cx="70" cy="70" r="13" fill="#05AA79"/><path fill="none" stroke="#fff" stroke-width="3" d="M64 70l4 4 8-8"/>':''}</svg></div><div class="center"><h1 class="done-title">${sent?'Request Submitted!':'Call us to send your request'}</h1><small>${sent?'Our team will review your request and notify you soon.':'Online requests are not connected yet, so we have not received this.'}</small></div><div class="summary"><h4>Request Summary</h4><dl>${[['Patient Name',req.patient],['Blood Group',req.group],['Units Needed',req.units+(req.units>1?' Units':' Unit')],['Hospital',req.hospital],['Contact Number',req.mobile],['Date & Time',d+', '+time]].map(([a,b])=>`<dt>${a}</dt><dd>: ${esc(b)}</dd>`).join('')}</dl></div><div class="notice">${sent?'You’ll receive a confirmation call shortly.<br>If you need immediate help, please contact us.':'Please call or WhatsApp us now and share the details above.'}<i>!</i></div>${sosBox()}${btn('#home','Back To Home','navy full')}</div>`},
request:()=>page('Request for Blood','Provide the details below',`<form data-type="blood-request" data-next="submitted" novalidate>${field('patient','Patient Name')}${select('group','Blood Group',GROUPS)}${select('units','Number of Units',[1,2,3,4,5])}${field('problem','Patient Problem')}${field('hospital','Hospital Name')}${field('mobile','Contact Mobile Number','tel')}<div class="row">${field('date','Donation Date','date')}${field('time','Donation Time','time')}</div><input type="hidden" name="donor" value="${esc(picked)}">${submit('Submit Request')}</form>`),
donor:()=>`<div class="wrap page"><button type="button" data-back class="back">${BACK}</button>${switcher('donor')}<h1>Become a Blood Donor</h1><small>Your details help save lives</small><form data-type="donor" data-next="registered" novalidate>${field('name','Full Name')}${field('mobile','Mobile Number','tel')}${areaFields()}${groupPicker()}${field('last','Last blood donation (leave empty if never)','date',true)}<label class="check"><input type="checkbox" required>I'm 18 or older and weigh at least 50 kg.</label>${submit('Register as Donor')}</form></div>`,
join:()=>page('Become an Agragoti Member','From anywhere in Bangladesh.',`<div class="m-hero">${icon(I.join)}<h4>Membership Contribution</h4><strong>৳100<span>or more / month</span></strong><p>Support our humanitarian work through a monthly contribution.</p></div><ol class="m-steps">${[['M3 6h18v12H3zM3 10h18','Manual Monthly Payment','This is not an automatic debit. You make the payment yourself every month.'],['M5 12h14M13 6l6 6-6 6','How To Pay','After you submit this form, you will see payment instructions on the next screen.'],[I.user,'Activation After Verification','Your membership is activated after we verify your payment and details.']].map(([i,t,p])=>`<li><span>${icon(i)}</span><div><b>${t}</b><p>${p}</p></div></li>`).join('')}</ol><form data-type="member" data-next="pay" novalidate><section class="panel"><h4>Your details</h4>${field('name','Full Name')}${field('mobile','Mobile Number','tel',false,'placeholder="01XXXXXXXXX"')}${areaFields()}</section><section class="panel"><h4>Additional Details <em>optional</em></h4>${field('dob','Date of Birth','date',true)}${select('job','Occupation',['Businessman','Service','Student','Other'],true)}${select('religion','Religion',['Islam','Hinduism','Buddhism','Christianity','Other'],true)}</section><section class="panel"><label class="check"><input type="checkbox" id="also">Also Register as a Blood Donor.</label><div id="extra" hidden>${groupPicker()}${field('last','Last blood donation','date',true)}<label class="check"><input type="checkbox" name="fit">I'm 18 or older and weigh at least 50 kg.</label></div></section>${submit('Continue to transfer first payment')}</form>`),
pay:()=>page('Become an Agragoti Member','From anywhere in Bangladesh.',`<section class="panel amount"><h4>Monthly Contribution <em>BDT</em></h4><div class="groups">${[100,200,500,1000].map(a=>`<button type="button" class="btn ${a==500?'green':''}" data-amt="${a}">৳${a}</button>`).join('')}</div><label>Or type a custom amount<input id="amount" type="number" min="100" value="500"></label><small>A small monthly contribution helps us support people in need across the country.</small></section><h4 style="margin-top:24px">Select a payment method</h4>${payBlock()}`),
donate:()=>page('Donate','No account needed. Send from your own app.',payBlock(true)),
registered:()=>{
  if(!donorReg)return views.donor();
  const d=donorReg,info=[['Blood Group',d.group],['Full Name',d.name],['Mobile',d.mobile.replace(/^(\d{5})(\d{6})$/,'$1-$2')],['Address',`${d.upazila}, ${d.district}`],['Last Donation',d.last?new Date(d.last+'T00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):'Never']];
  return `<div class="wrap page registered"><button type="button" data-back class="back">${BACK}</button>
  <h1>Donor Registration Successful</h1><p class="lead">Thank you for registering as a donor.</p>
  <div class="status ok"><svg viewBox="0 0 24 24"><path d="M4 13l5 5L20 7"/></svg></div>
  <dl class="donor-info">${info.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  <section class="eligibility"><h4>Blood Donation Eligibility</h4><ul><li>Minimum body weight: <b>50 kg</b></li><li>You cannot donate blood again within the 90-day recovery period. You must wait at least <b>90 days</b> between whole-blood donations.</li></ul></section>
  <h4 class="care">After Donation: <span>Take Care of Yourself ♥</span></h4>
  <ul class="care-list"><li>Rest for at least 10–15 minutes after donating.</li><li>Drink plenty of water and fluids.</li><li>Eat a healthy meal or light snack.</li><li>Avoid heavy exercise and lifting for the rest of the day.</li><li>Keep the bandage on for at least 4–6 hours.</li><li>If you feel dizzy, sit or lie down until you feel better.</li></ul>
  <p class="health"><b>Your health matters!</b> If bleeding continues or you experience persistent dizziness or other concerning symptoms, seek medical assistance.</p>
  <div class="stack">${btn('#home','Back to Home','navy')}</div></div>`;
},
pending:()=>{
  if(!last)return views.donate();
  if(last.verified)return isMember()?views.welcome():views.receipt();
  const bad=!!last.unmatched,member=isMember(),fix=member?'pay':'donate';
  const art=bad?`<div class="pay-art" role="img" aria-label="Alert"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 16.5c2-2.4 6-2.4 8 0M9 9.5v.5M15 9.5v.5"/></svg></div>`:`<div class="pay-art"><i></i><b>৳</b></div>`;
  const hero=`<section class="pay-hero ${bad?'bad-state':''}">${art}<span class="chip">${bad?(member?'Rejected':'Not matched'):'Verification in progress'}</span><h1>${bad?(member?'Your payment was rejected':'We couldn’t match this transfer'):'We’re checking your '+(member?'payment':'donation')}</h1><p>${bad?'Please check the details below, or contact us with your reference.':'Your details are with us. We’ll match your transfer and prepare your receipt. This usually takes up to two hours.'}</p><strong>${last.amount?'৳'+esc(last.amount):''}</strong><small>Ref: ${esc(last.ref)}</small></section>`;
  const steps=bad?'':`<div class="card steps"><h4>Where things stand</h4><ol><li class="ok"><b>Details received</b><small>${when(last.at)}</small></li><li class="now"><b>Matching your transfer</b><small>We compare it with our ${esc(last.method.split(' ·')[0])} records.</small></li><li><b>Receipt ready</b><small>You’ll find it on this page.</small></li></ol></div>`;
  return page('','',`${hero}${steps}<div class="card"><h4>What you submitted</h4>${rows()}</div><div class="pay-actions"><a class="btn ${bad?'red':'navy'} full" href="#${fix}">${bad?'Submit Again':'Fix a Detail'}</a><div class="row"><a class="btn" href="https://wa.me/8801856355363" target="_blank" rel="noopener">Contact Us</a><a class="btn" href="#home">Back to Home</a></div></div>`);
},

receipt:()=>{
  if(!last?.verified||isMember())return views.pending();
  return page('','',`<div class="status ok"><svg viewBox="0 0 24 24"><path d="M4 13l5 5L20 7"/></svg></div><div class="center"><h1>Donation verified</h1><p class="lead">We matched your transfer.<br>Submitted on ${when(last.at)}</p></div><div class="card receipt"><div class="center"><small>Amount received</small><strong>${last.amount?'৳'+esc(last.amount):'As per your transfer'}</strong><small>Receipt <b>${esc(last.ref)}</b></small></div>${rows()}<h4>Keep this receipt</h4><small>Your donation is recorded under the receipt number above. Quote it if you contact us about this donation.</small></div><p class="thanks">Thank you for giving.</p><div class="row"><button class="btn navy" onclick="print()">Save Receipt</button>${btn('#donate','Donate More')}</div><div class="stack no-print" style="margin-top:32px">${btn('#home','Back to Home','navy')}</div>`);
},
welcome:()=>{
  if(!last?.verified||!isMember())return views.pending();
  const first=esc((last.name||'').trim().split(/\s+/)[0]);
  return `<div class="wrap page welcome"><div class="confetti" aria-hidden="true">${Array.from({length:24},(_,i)=>`<i style="--x:${(i*41)%100}%;--t:${(i%6)*.15}s"></i>`).join('')}</div>
  <div class="status ok"><svg viewBox="0 0 24 24"><path d="M4 13l5 5L20 7"/></svg></div>
  <div class="center"><h1>Congratulations${first?', '+first:''}!</h1><p class="lead">Your payment is verified. You are now a member of Agragoti Welfare Foundation.</p></div>
  <div class="member-card"><div class="mc-top"><img src="img/logo.png" alt=""><span>Agragoti<br>Welfare Foundation</span><em>● Active</em></div>
  <small>Member</small><strong>${esc(last.name||'Agragoti Member')}</strong>
  <dl><div><dt>Reference</dt><dd>${esc(last.ref)}</dd></div><div><dt>Monthly</dt><dd>৳${esc(last.amount)}</dd></div><div><dt>Since</dt><dd>${new Date(last.at).toLocaleDateString('en-GB',{month:'short',year:'numeric'})}</dd></div></dl></div>
  <div class="card"><h4>What happens next</h4><ul class="next"><li>Send your contribution again next month. Nothing is debited automatically.</li><li>Keep your reference number for any questions.</li><li>Follow our Facebook page for upcoming activities.</li></ul></div>
  <div class="stack no-print"><button class="btn navy" onclick="print()">Save Member Card</button><button class="btn" data-link="facebook">Facebook Page</button>${btn('#home','Back to Home','green')}</div></div>`;
}
};
const isMember=()=>last?.type=='membership-payment';
let member={};
try{member=JSON.parse(localStorage.getItem('member'))||{}}catch{}
let donorReg=null,bank=0,method='Bkash',kind='Send Money',last=null,picked='',donors,slides=PROJECTS,at=0;
const areaFields=()=>select('district','Select District',Object.keys(GEO))+select('upazila','Select Upazila',[]);
// project slider
function showSlide(){
  const [label,img,pos='center']=slides[at],el=$('#slide');if(!el)return;
  el.src=src(img);el.alt=label;el.style.objectPosition=pos;
  el.style.animation='none';el.offsetWidth;el.style.animation=''; // replay the fade
  $('#count').textContent=`${at+1} / ${slides.length}`;
  $('#prev').hidden=$('#next').hidden=slides.length<2;
}
function move(step){at=(at+step+slides.length)%slides.length;showSlide()}
let startX=null,startY=0;
addEventListener('touchstart',e=>{const t=e.target.closest('.slider');startX=t?e.touches[0].clientX:null;startY=e.touches[0].clientY},{passive:true});
addEventListener('touchend',e=>{if(startX===null)return;const x=e.changedTouches[0].clientX-startX,y=e.changedTouches[0].clientY-startY;startX=null;if(Math.abs(x)>40&&Math.abs(x)>Math.abs(y))move(x<0?1:-1)},{passive:true});
function src(n){return (window.IMG||{})[n]||`img/${n}.jpg`}
const when=t=>new Date(t).toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true});
const rows=()=>[['Amount',last.amount?last.amount+' tk':'Not given'],['Method',last.method],last.txn?['Transaction ID',last.txn]:['Sent from',last.from.replace(/^(\d{5}).*(\d{3})$/,'$1-•••$2')],['Sent to','Agragoti Welfare Foundation\n'+last.to]].map(([a,b])=>`<p><span>${a}</span><b>${esc(b)}</b></p>`).join('');
function bankBlock(donation){
  const radio=(v,t,on)=>`<label class="pick"><input type="radio" name="has" value="${v}" ${on?'checked':''}>${t}</label>`;
  const line=(label,value,copy)=>`<div class="line"><div><small>${label}</small><b>${value}</b></div>${copy?`<button type="button" data-copy="${value}">Copy</button>`:''}</div>`;
  return `<p class="warn">These bank account numbers are placeholders. Please don’t transfer yet.</p><p class="choose">Choose a bank and copy the account number.</p>${BANKS.map(([name,no],i)=>`<div class="bank ${i==bank?'on':''}" data-bank="${i}"><label class="bank-name">${name}<input type="radio" name="bank" value="${i}" ${i==bank?'checked':''}></label>${line('Account name','Agragoti Welfare Foundation')}${line('Account number',no,true)}${line('Branch','Narayanganj Branch')}</div>`).join('')}<form data-type="${donation?'donation':'membership-payment'}" data-next="pending" novalidate><h4>Bank Transfer Details</h4><p class="sub">Enter your bank transaction information to verify your ${donation?'donation':'payment'}.</p><p class="chosen">Bank selected: <b id="chosen">${BANKS[bank][0]}</b></p>${radio('yes','I have a Reference Number',true)}<div class="indent"><fieldset id="has-yes">${field('txn','Reference no.','text',false,'placeholder="found in your bank’s success message"')}</fieldset><p class="hint">Enter the <b>reference no</b> or choose the alternative details option such as sender <b>account no. and account holder name.</b></p></div>${radio('no','I do not have a Reference No')}<div class="indent"><fieldset id="has-no" disabled>${field('holder','Account holder name')}${field('digits','Last 4 digits of sender’s account','text',false,'inputmode="numeric" maxlength="4" pattern="[0-9]{4}"')}</fieldset><small class="note">We only need the last 4 digits. Never share your PIN or OTP.</small></div>${donation?field('amount','Amount you sent (৳) (optional)','number',true,'min="1"'):''}${donation?field('name','Your name (optional)','text',true)+field('mobile','Your WhatsApp number (optional, for the receipt)','tel',true):''}${submit('Submit for verification')}<small class="center note">We check every ${donation?'donation':'payment'} before preparing a receipt.</small></form>`;
}
function payBlock(donation){
  const tabs=`<div class="tabs" style="--c:${PAY[method].c}">${Object.keys(PAY).map(m=>`<button type="button" class="${m==method?'on':''}" data-method="${m}">${m}</button>`).join('')}</div>`;
  const kinds=Object.keys(PAY[method]).filter(k=>k!='c');
  if(method=='Bank')return tabs+bankBlock(donation);
  if(!kinds.includes(kind))kind=kinds[0];
  const num=PAY[method][kind];
  const radio=(v,t,on)=>`<label class="pick"><input type="radio" name="has" value="${v}" ${on?'checked':''}>${t}</label>`;
  return `${tabs}<div class="tabs kinds" style="--c:${PAY[method].c}">${kinds.map(k=>`<button type="button" class="${k==kind?'on':''}" data-kind="${k}">${k}</button>`).join('')}</div><div class="num"><div><small>${kind} to</small><b>Agragoti Welfare Foundation</b></div><strong>${num}</strong><button type="button" data-copy="${num}">Copy Number ${icon('M9 9h11v12H9zM5 15H4V3h11v2')}</button></div><form data-type="${donation?'donation':'membership-payment'}" data-next="pending" novalidate><h1 class="center">After ${kind}, Confirm Us</h1><small class="center">So we can match your transfer and prepare your receipt.</small>${radio('yes','I have a transaction ID',true)}<div class="indent"><fieldset id="has-yes">${field('txn','Transaction ID')}</fieldset><p class="hint">Enter the <b>transaction ID</b> or choose the alternative details option such as sender <b>mobile number and amount.</b></p></div>${radio('no','I do not have a transaction ID')}<div class="indent"><fieldset id="has-no" disabled>${field('from','Number you sent from','tel')}${field('amount','Amount you sent (৳)','number',false,donation?'min="1"':'id="sent" value="500"')}</fieldset></div>${donation?field('name','Your name (optional)','text',true)+field('mobile','Your WhatsApp number (optional, for the receipt)','tel',true):''}${submit('Submit for verification')}<small class="center note">We check every ${donation?'donation':'payment'} before preparing a receipt.</small></form>`;
}
// monthly contribution box and "Amount you sent" always show the same figure
function setAmt(v){
  for(const id of ['#amount','#sent']){const e=$(id);if(e&&e.value!==String(v))e.value=v}
  $$('[data-amt]').forEach(b=>b.classList.toggle('green',b.dataset.amt==v));
}
function toast(t){const e=$('#toast');e.textContent=t;e.className='show';setTimeout(()=>e.className='',3500)}
// donor list comes from the "blood list" tab, through the members Apps Script
// saved copy without phone numbers, used only when the live list cannot be loaded
const SNAPSHOT='AWF-D11|Jibon|B+|Available|||;AWF-D12|Rafi|B+|Available|01 Oct 2026|9|;AWF-D13|Ridoy|B+|Available|||;AWF-D14|Soyaeb|B+|Available|||;AWF-D15|Saiful Islam|O+|Available|||;AWF-D16|Kawsar|AB+|Available|||;AWF-D17|Shakibul Hasan|B-|Available|||;AWF-D18|Aminul|O+|Available|||;AWF-D19|Awlad|B+|Available|||;AWF-D20|Obaidul|A+|Available|||;AWF-D21|Sultan|O-|Available|||;AWF-D22|Saddam Hosen|A+|Available|||;AWF-D23|Noyon|B-|Available|||;AWF-D24|Abu Nayem Khan|O+|Available|||;AWF-D25|Sajib|O+|Available|||;AWF-D26|Rubel|O+|Available|||;AWF-D27|Taijul Islam|O-|Available|||;AWF-D28|Saidur Rahman|O+|Available|||;AWF-D29|Saiful|A+|Available|||;AWF-D30|Samiul Islam|A+|Available|||;AWF-D31|Arif|O+|Available|||;AWF-D32|Shakib|A+|Available|||;AWF-D33|Shahin|A+|Available|||;AWF-D34|Ratul Hasan|A-|Available|||;AWF-D35|Tanjil|A+|Available|21 August|2|;AWF-D36|Mustafiz|AB+|Available|||;AWF-D37|Fahim|O+|Available|||;AWF-D38|Siyam|O+|Available|||;AWF-D39|Johir|O+|Available|||;AWF-D40|Mamun|B+|Unavailable|3 Dec 2026|4|;AWF-D41|Shamim|O+|Available|||Keraniganj, Dhaka;AWF-D42|Nobin|B+|Unavailable|29 Dec 2026|3|;AWF-D43|Zihad Mamun|B+|Available|30 Sep 2026|1|;AWF-D44|Riyaz|B+|Available|28 Sep 2026|16|;AWF-D45|Mehedi Hasan|O+|Available|24 Sep 2026|4|;AWF-D46|Moon|B+|Available|22 Sep 2026||';
// "b +", "B−", "B+ (ve)" all mean B+
const bloodGroup=v=>String(v||'').toUpperCase().replace(/[−–—]/g,'-').replace(/\(?VE\)?|\s/g,'');
async function loadDonors(){
  const box=$('#donors');if(box&&searched)box.innerHTML='<p class="count">Loading donor list…</p>';
  try{
    const {rows:all}=await(await fetch(`${CONFIG.memberUrl}?list=donors`)).json();
    const at=all.findIndex(r=>r.some(h=>/group|গ্রুপ/i.test(h))&&r.some(h=>/name|নাম/i.test(h))); // skips title rows
    if(at<0)throw 0;
    const head=all[at];
    const col=re=>head.findIndex(h=>re.test(String(h).trim().toLowerCase()));
    const k={name:col(/name|নাম/),group:col(/group|গ্রুপ/),english:col(/english/),area:col(/area|address|location|ঠিকানা|লোকেশন/),times:col(/count|times|donations|কতবার/),status:col(/availab|status/),last:col(/last/),id:col(/^(sl|id)$/)};
    donors=all.slice(at+1).map(r=>Object.fromEntries(Object.entries(k).map(([n,i])=>[n,r[i]??'']))).filter(d=>d.group&&d.name);
  }catch{
    donors=SNAPSHOT.split(';').map(r=>{const[id,name,group,status,last,times,area]=r.split('|');return{id,name,group,status,last,times,area}});
    toast('Live list unavailable. Showing the saved copy.');
  }
  showDonors();
}
const find={group:'',district:'',upazila:''},shown={free:1,off:1};let searched=false;
const switcher=on=>`<div class="switch">${[['blood','Search for Donors'],['donor','Become a Donor']].map(([h,t])=>`<a href="#${h}" class="${h==on?'on':''}">${t}</a>`).join('')}</div>`;
function daysLeft(last){
  const m=String(last||'').trim().match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);
  const t=m?new Date(m[3],m[2]-1,m[1]):new Date(last);
  return last&&!isNaN(t)?Math.max(0,Math.ceil(CONFIG.gapDays-(Date.now()-t)/864e5)):0;
}
// AWF-D01, AWF-D29 ... built from the sheet's SL (or ID) column
const donorId=v=>/^awf/i.test(v)?v:'AWF-D'+String(v).padStart(2,'0');
// unavailable if the sheet says so, or the waiting period has not passed
const isOff=d=>/unavail/i.test(d.status||'')||daysLeft(d.last)>0;
const donorCard=d=>{const left=daysLeft(d.last),off=isOff(d);return `<article class="donor ${off?'off':''}">${d.id?`<span class="donor-id">${esc(donorId(d.id))}</span>`:''}<div class="donor-head"><span class="donor-group">${esc(d.group)}</span><div><h4>${esc(d.english||d.name)}</h4>${d.times?`<small>Donate: ${esc(d.times)} Times</small>`:''}</div></div><p class="donor-area">${icon(I.pin)}${esc(d.area||HOME)}</p>${off?`<button class="btn full" disabled>Unavailable Now</button>${left?`<p class="days"><b>${left} Days</b> left to be Available.</p>`:''}`:`<a class="btn red full" href="#request" data-donor="${esc(d.name+(d.id?' ('+donorId(d.id)+')':''))}">Request This Donor</a>`}</article>`};
let req=null;
const sosBox=()=>`<div class="sos"><h4>Emergency? Talk to us now</h4><p>Donors aren't called directly,<br>to keep them safe from fraud. We connect you.</p><a class="btn navy full" href="tel:+88${CONFIG.helpline.replace(/-/g,'')}">${icon(I.phone)}${CONFIG.helpline}</a><a class="btn green full" target="_blank" rel="noopener" href="https://wa.me/88${CONFIG.helpline.replace(/-/g,'')}"><img src="img/whatsapp.svg" alt="">WhatsApp</a></div>`;
function showDonors(){
  const box=$('#donors');if(!box||!donors)return;
  if(!searched){box.innerHTML=sosBox();return}
  const has=(d,v)=>!v||(d.area||HOME).toLowerCase().includes(v.toLowerCase());
  // only the exact blood group: never suggest a different one
  const match=(district,upazila)=>donors.filter(d=>bloodGroup(d.group)==find.group&&has(d,district)&&has(d,upazila));
  const cards=(l,k)=>`<div data-list="${k}">`+l.slice(0,shown[k]).map(donorCard).join('')+`<div class="stack">`+(l.length>shown[k]?`<button class="btn" data-more="${k}">Show More</button>`:'')+(shown[k]>1&&l.length>1?`<button class="btn" data-less="${k}">Show Less</button>`:'')+'</div></div>';
  const results=(district,upazila)=>{
    const list=match(district,upazila),free=list.filter(d=>!isOff(d)),off=list.filter(isOff);
    const place=esc(upazila||district||'All areas');
    return `<p class="count"><b>(${find.group})</b> ${place}.<br>Found <b>${free.length}</b> Available Donors and <b>${off.length}</b> Unavailable Donors.</p>${cards(free,'free')}${sosBox()}${off.length?`<p class="count"><b>(${find.group})</b> ${place}. <b>${off.length}</b> Unavailable Donors</p>${cards(off,'off')}`:''}`;
  };
  if(match(find.district,find.upazila).some(d=>!isOff(d))){box.innerHTML=results(find.district,find.upazila);return}
  const options=Object.keys(GEO).map(x=>`<option ${x==find.wide?'selected':''}>${x}</option>`).join('');
  box.innerHTML=`<p class="count"><b>(${find.group})</b> No donor is available in <b>${esc(find.upazila||find.district||'any area')}</b> right now.</p><div class="none"><svg viewBox="0 0 72 72"><path d="M36 8C28 21 17 32 17 45a19 19 0 0038 0C55 32 44 21 36 8z"/><path class="slash" d="M4 4l64 64"/></svg><b>Try a wider area</b></div><label>Select District<select name="wide"><option value="">All districts</option>${options}</select></label>${results(find.wide,'')}`;
}
const HOME='Narayanganj Sadar, Narayanganj';
function render(){
  const r=location.hash.slice(1)||'home',v=views[r]?r:'home';
  $('#app').innerHTML=views[v]();$('#menu').hidden=true;$('#burger').setAttribute('aria-expanded',false);
  const tab={request:'blood',donor:'blood',pay:'join',pending:isMember()?'join':'donate',welcome:'join',receipt:'donate',project:'home',submitted:'blood',registered:'blood'}[v]||v;
  for(const id of ['#top','#bottom'])$(id).innerHTML=NAV.map(([h,t])=>`<a href="#${h}" class="${h==tab?'on':''} ${h}">${icon(I[h])&&(id=='#bottom'?icon(I[h]):'')}${t}</a>`).join('');
  $('#bottom').style.setProperty('--i',NAV.findIndex(n=>n[0]==tab));$('#bottom').dataset.tab=tab;
  if(v=='request'&&picked)$('[name=group]').value=find.group;
  if(v=='home'){slides=PROJECTS;at=0}
  if(v=='blood'){const s=$('[name=district]'),u=$('[name=upazila]');s.value=find.district;u.innerHTML='<option value="">All upazilas</option>'+(GEO[find.district]||[]).map(x=>`<option>${x}</option>`).join('');u.value=find.upazila;donors?showDonors():loadDonors()}
  scrollTo({top:0,behavior:'instant'});
}
$('#menu').innerHTML=[...NAV,['request','Request for Blood'],['donor','Become a Donor']].map(([h,t])=>`<a href="#${h}">${t}</a>`).join('');
$('#burger').onclick=e=>{const m=$('#menu');m.hidden=!m.hidden;e.currentTarget.setAttribute('aria-expanded',!m.hidden)};
addEventListener('input',e=>{if(e.target.id=='amount'||e.target.id=='sent')setAmt(e.target.value);if(e.target.name=='district')$('[name=upazila]').innerHTML='<option value="">Select</option>'+(GEO[e.target.value]||[]).map(x=>`<option>${esc(x)}</option>`).join('');if(e.target.name=='has'){$('#has-yes').disabled=e.target.value!='yes';$('#has-no').disabled=e.target.value!='no'}if(e.target.name=='wide'){find.wide=e.target.value;shown.free=shown.off=1;showDonors()}if(e.target.name=='bank')pickBank(+e.target.value);if(e.target.id=='also')$('#extra').hidden=!e.target.checked;e.target.classList.remove('bad')});
function pickBank(i){
  bank=i;$('#chosen').textContent=BANKS[i][0];
  $$('.bank').forEach((c,n)=>{c.classList.toggle('on',n==i);$('input',c).checked=n==i});
}
addEventListener('click',e=>{const c=e.target.closest('.bank');if(c&&!e.target.closest('button'))pickBank(+c.dataset.bank)});
addEventListener('click',async e=>{
  const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
  if(d.donor)picked=d.donor;
  if('back'in d){skip=true;const to=trail.pop()||'home';if(location.hash.slice(1)==to)skip=false;else location.hash=to}
  if(d.find){find.group=find.group==d.find?'':d.find;$$('[data-find]').forEach(b=>b.classList.toggle('on',b.dataset.find==find.group));if(!find.group){searched=false;showDonors()}}
  if(t.id=='go'&&!find.group)toast('Please select a blood group');
  else if(t.id=='go'){find.district=$('[name=district]').value;find.upazila=$('[name=upazila]').value;shown.free=shown.off=1;searched=true;find.wide=find.upazila?find.district:'';showDonors()}
  if(d.more){shown[d.more]+=3;showDonors()}
  if(d.less){shown[d.less]=1;showDonors();$(`[data-list=${d.less}]`).scrollIntoView({block:'start',behavior:'smooth'})}
  if('read'in d){const open=!$('#about-project').classList.toggle('clamp');t.textContent=open?'Read less':'Read more';t.setAttribute('aria-expanded',open)}
  if(d.scroll)$('#'+d.scroll).scrollIntoView({behavior:'smooth'});
  if(d.link)CONFIG[d.link]?open(CONFIG[d.link],'_blank','noopener'):toast('Link not added yet');
  if(d.copy)navigator.clipboard.writeText(d.copy.replace(/[-\s]/g,'')).then(()=>toast('Number copied'),()=>toast('Press and hold the number to copy'));
  if(d.method||d.kind){
    method=d.method||method;kind=d.kind||kind;
    const y=scrollY,amount=$('#amount')?.value,app=$('#app');
    app.dataset.still=1;app.classList.remove('enter');render();
    if(amount)setAmt(amount);
    scrollTo({top:y,behavior:'instant'});
  }
  if(d.group){$$('[data-group]').forEach(b=>b.classList.toggle('on',b==t));$('[name=group]').value=d.group}
  if(d.amt)setAmt(d.amt);
  if(d.cat){slides=PROJECTS.filter(p=>d.cat=='All Projects'||p[0]==d.cat);at=0;$$('[data-cat]').forEach(b=>b.classList.toggle('green',b==t));t.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});showSlide()}
  if(t.id=='prev'||t.id=='next')move(t.id=='next'?1:-1);
});
// dd/mm/yyyy and 12-hour time for WhatsApp messages
const dmy=v=>v?v.split('-').reverse().join('/'):'';
const ampm=v=>{if(!v)return '';const[h,m]=v.split(':');return `${String(h%12||12).padStart(2,'0')}:${m} ${h<12?'AM':'PM'}`};
// prefilled WhatsApp text for a form; forms not listed here send nothing
function whatsappMessage(d){
  const lines={
    'blood-request':()=>['🩸 NEW BLOOD REQUEST','',
      `Patient Name: ${d.patient}`,`Blood Group: ${d.group}`,`Units Needed: ${d.units}`,
      `Patient Problem: ${d.problem}`,`Hospital Name: ${d.hospital}`,`Contact Mobile: ${d.mobile}`,
      `Donation Date: ${dmy(d.date)}`,`Donation Time: ${ampm(d.time)}`,
      d.donor?`Requested Donor: ${d.donor}`:null,
      '',`Reference: ${d.ref}`,'','Please review this blood request.']
  }[d.type];
  return lines?lines().filter(x=>x!==null).join('\n'):'';
}
addEventListener('submit',async e=>{
  e.preventDefault();const f=e.target,data=Object.fromEntries(new FormData(f));let ok=true;
  for(const i of f.querySelectorAll('input,select')){
    if(i.matches(':disabled')){i.classList.remove('bad');continue}
    const bad=!i.checkValidity()||(i.type=='tel'&&i.value&&!/^01[3-9]\d{8}$/.test(i.value.replace(/[\s-]/g,'')));
    i.classList.toggle('bad',bad);if(bad)ok=false;
  }
  if(!ok){
    const first=f.querySelector('.bad');
    first.scrollIntoView({behavior:'smooth',block:'center'});first.focus({preventScroll:true});
    const label=(first.closest('label')?.firstChild?.textContent||'').trim();
    return toast(first.type=='tel'?'Enter an 11-digit mobile number, like 01712345678':first.type=='checkbox'?'Please tick the confirmation box':`Please fill in: ${label||'the highlighted field'}`);
  }
  const needsGroup=f.dataset.type=='donor'||$('#also')?.checked;
  if(needsGroup&&!data.group)return toast('Please select your blood group');
  if($('#also')?.checked&&!data.fit)return toast('Please confirm your age and weight');
  if(method=='Bank'&&data.holder)data.from=`${data.holder} ••••${data.digits}`;
  if(f.dataset.next=='pending'&&!data.txn&&!data.from)return toast('Enter a transaction ID or your number');
  if($('#amount')){if(!$('#amount').checkValidity())return toast('Minimum amount is 100');data.amount=$('#amount').value}
  data.amount||='';data.type=f.dataset.type;
  // carry the member's name and number from the join form to the payment record
  if(data.type=='member'){member={name:data.name,mobile:data.mobile,district:data.district,upazila:data.upazila};try{localStorage.setItem('member',JSON.stringify(member))}catch{}}
  if(data.type=='membership-payment')Object.assign(data,member);
  data.ref='AWF-'+Date.now().toString(36).toUpperCase();
  if(f.dataset.next=='pending'){data.method=`${method=='Bkash'?'bKash':method} · ${kind}`;data.to=PAY[method][kind];if(method=='Bank'){data.method='Bank · '+BANKS[bank][0];data.to=BANKS[bank][1]}data.from||='';data.at=Date.now()}
  const b=f.querySelector('button:not([type])');b.disabled=true;
  
  // Open WhatsApp now, while the click is still "fresh", so the browser does not block it
  const message=whatsappMessage(data);
  const whatsappURL=message&&`https://wa.me/88${CONFIG.helpline.replace(/-/g,'')}?text=${encodeURIComponent(message)}`;
  const whatsappTab=message?window.open(whatsappURL,'_blank'):null;
  if(whatsappTab)whatsappTab.opener=null;

  if(data.type=='member'){
    if(urlFor(data.type))fetch(urlFor(data.type),{method:'POST',body:JSON.stringify(data),keepalive:true}).catch(()=>{}); // details also go with the payment record
    b.disabled=false;location.hash='pay';return;
  }

  const label=b.textContent;b.textContent='Please wait…';

  if(urlFor(data.type)){
    try{
      const response=await fetch(urlFor(data.type),{
        method:'POST',
        body:JSON.stringify(data)
      });

      const result=await response.json();
      if(!result.ok)throw new Error('Save failed');

    }catch(error){
  b.disabled=false;b.textContent=label;
  return toast(message?'WhatsApp opened, but request saving failed. Please try again.':'Could not save. Check your internet and try again.');
}
  }

  b.disabled=false;b.textContent=label;
  toast(message?'Press Send in WhatsApp to finish':CONFIG.saveUrl?'Submitted':'Demo mode: nothing was saved');

  if(f.dataset.next=='pending'){last=data;keep()}
  if(data.type=='blood-request')req=data;
  if(data.type=='donor')donorReg=data;

  if(f.dataset.next){
    location.hash=f.dataset.next;
  }else{
    f.reset();
    location.hash='home';
  }
  // pop-up blocked: open WhatsApp in this tab instead
  if(message&&!whatsappTab)location.href=whatsappURL;
});

const trail=[];let skip=false,route=location.hash.slice(1)||'home';
// remember the latest donation so the donor can return for the receipt
function keep(){try{localStorage.setItem('donation',JSON.stringify(last))}catch{}}
try{const saved=JSON.parse(localStorage.getItem('donation'));if(saved?.at)last=saved}catch{}
async function checkStatus(){
  if(location.hash!='#pending'||!last||last.verified||!urlFor(last.type))return;
  try{const r=await(await fetch(`${urlFor(last.type)}?ref=${last.ref}`)).json();if(r.status=='verified'||r.status=='matched'){last.verified=true;last.unmatched=false;keep();location.hash=isMember()?'welcome':'receipt'}
    else{const bad=r.status=='rejected'||r.status=='unmatched';if(!!last.unmatched!=bad){last.unmatched=bad;keep();render()}}}catch{}
}
setInterval(checkStatus,30000);setTimeout(checkStatus,500);addEventListener('hashchange',checkStatus);
addEventListener('hashchange' ,()=>{if(!skip)trail.push(route);skip=false;route=location.hash.slice(1)||'home';render()});render();