const titles={"index": "LoveTap.Me \u00b7 Turn a tap into a fan", "dreamchasers": "DreamChasers | LoveTap.Me", "creators": "Creator guide | LoveTap.Me", "pay": "Tap to Pay | LoveTap.Me", "pendant": "Pendant | LoveTap.Me", "faq": "FAQ | LoveTap.Me"};

const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
$('#nav').onclick=()=>menu(false);
document.onkeydown=e=>{if(e.key==='Escape')menu(false)};
all('[data-product]').forEach(b=>b.onclick=()=>$('dialog').showModal());
if($('.close')) $('.close').onclick=()=>$('dialog').close();

if($('#send')){let amount='$24.00',step=0;
function render(){
$('#total').textContent=amount;
$('#prompt').innerHTML=['Choose a sample amount','Review the sale','Tap to Pay in <a class="partner" href="https://squareup.com/i/E820305E64" target="_blank" rel="sponsored noopener noreferrer" title="Sign up through LoveTap (opens in a new tab)">Square</a>','Demo complete'][step];
$('#send').textContent=['Review '+amount,'Preview checkout handoff','Simulate a card tap','Start again ↻'][step];
$('output').textContent=['Simulation only. No card needed.','Check the total. Choose another amount to edit.','',amount+' simulated. No charge was made.'][step];
if(step===2) $('output').innerHTML='In a live sale, select Tap to Pay in <a class="partner" href="https://squareup.com/i/E820305E64" target="_blank" rel="sponsored noopener noreferrer" title="Sign up through LoveTap (opens in a new tab)">Square</a>. No real card needed.';
}
all('.amounts button').forEach(b=>b.onclick=()=>{all('.amounts button').forEach(x=>x.setAttribute('aria-pressed',x===b));amount=b.textContent+'.00';step=0;render()});
$('#send').onclick=()=>{step=(step+1)%4;render()};
}
if($('#follow')){function toggleDemo(id,off,on){
const button=$(id);
button.onclick=()=>{
const active=button.getAttribute('aria-pressed')!=='true';
button.setAttribute('aria-pressed',String(active));
button.textContent=active?on:off;
$('#sample').textContent='Demo only. Changes reset on reload. No messages or RSVPs are sent.';
};
}
toggleDemo('#follow','Follow','Following');
toggleDemo('#love','\u2661 48','\u2665 49');
toggleDemo('#rsvp','RSVP','Going \u2713');
}
if($('#first')){const steps=['#first','#second','#third'];
const stories={
 nightlife:steps.map(key=>$(key).textContent),
 band:['Share one band profile from the stage and the merch table so fans can find your music and tour dates.','Post a rehearsal clip on your socials, then ask your DreamChasers followers which deep cut should make the set list.','Give each gig its own invitation. Compare referral activity and RSVPs to see where fans heard about the show.'],
 busker:['Invite passersby who stop for a song to follow your street performances through your profile link.','Tell the story behind the song that drew a crowd. Ask listeners for a cover request.','Post your next public performance and let listeners save the date. A chance encounter can become a regular audience.'],
 style:["End a styling reel with an invitation to follow your DreamChasers page for the full look.", "Post two outfit ideas. Ask fans which one you should recreate during a live tutorial.", "Share the tutorial date, collect RSVPs and compare which invitations brought people to your event page."],
 music:['Link to your profile from a rehearsal clip so listeners can find your next gig.','Post a shortlist of songs and ask fans which one they want to hear live.','Attach the show date to your set list update. Fans can RSVP and add the show to their calendars.'],
 video:['Give listeners one place to follow you across episodes and guest appearances.','Ask for questions for your next guest. Review the notes and pick a few to feature.','Invite fans to a live recording. Compare referrals from your shared links when planning the next episode.']
};
for(const key of Object.keys(stories)){
 $('#'+key).onclick=()=>{
  for(const name of Object.keys(stories)) $('#'+name).setAttribute('aria-pressed',String(name===key));
  steps.forEach((target,index)=>$(target).textContent=stories[key][index]);
 };
}

}

const links=all('#nav a');
function showPage(){
 const parts=location.hash.slice(1).split('/');
 const current=document.querySelector('[data-page="'+(Object.hasOwn(titles,parts[0])?parts[0]:'index')+'"]');
 all('[data-page]').forEach(el=>el.hidden=el!==current);
 document.title=titles[current.dataset.page];
 menu(false);
 for(const link of links){
 if(link.getAttribute('href')==='#'+current.dataset.page)link.setAttribute('aria-current','page');
 else link.removeAttribute('aria-current');
 }
 const target=parts[1]&&document.getElementById(parts[1]);
 if(target&&current.contains(target)) target.scrollIntoView();
 else window.scrollTo(0,0);
 current.focus({preventScroll:true});
}
if(document.querySelector('[data-page]')){
 window.addEventListener('hashchange',showPage);
 showPage();
}
