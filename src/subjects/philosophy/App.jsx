import React, { useMemo, useState, useEffect } from 'react';
import { questions, chapters } from './data';

const modes = [
  {id:'map',label:'Knowledge Map',sub:'Sơ đồ kiến thức',icon:'⌘'},
  {id:'structure',label:'Recall by Structure',sub:'Nhớ theo cấu trúc',icon:'▤'},
  {id:'keyword',label:'Keyword Recall',sub:'Gọi lại từ khóa',icon:'⌗'},
  {id:'concept',label:'Concept Distinction',sub:'Phân biệt khái niệm',icon:'⇄'},
  {id:'random',label:'Random Recall',sub:'Kiểm tra ngẫu nhiên',icon:'↗'},
  {id:'review',label:'Review',sub:'Ôn phần còn yếu',icon:'↻'}
];

const distinctions = [
  {qid:1,title:'Chủ nghĩa duy vật và chủ nghĩa duy tâm',left:'CHỦ NGHĨA DUY VẬT',right:'CHỦ NGHĨA DUY TÂM',a:'Vật chất / tự nhiên có trước, ý thức có sau và do vật chất quyết định.',b:'Ý thức / tinh thần có trước, quyết định vật chất.',cue:'Câu hỏi chốt: cái nào có trước và quyết định cái nào?'},
  {qid:2,title:'Bản thể luận và nhận thức luận',left:'BẢN THỂ LUẬN',right:'NHẬN THỨC LUẬN',a:'Hỏi vật chất hay ý thức có trước và cái nào quyết định cái nào.',b:'Hỏi con người có khả năng nhận thức thế giới và bản chất thế giới hay không.',cue:'Bản thể luận = cái gì có trước; nhận thức luận = có thể biết không?'},
  {qid:1,title:'Duy tâm chủ quan và duy tâm khách quan',left:'DUY TÂM CHỦ QUAN',right:'DUY TÂM KHÁCH QUAN',a:'Đề cao ý thức, cảm giác của cá nhân.',b:'Đề cao tinh thần khách quan / ý niệm tuyệt đối, tồn tại độc lập với cá nhân.',cue:'Chủ quan = cá nhân; khách quan = tinh thần tuyệt đối.'},
  {qid:1,title:'Thuyết khả tri và bất khả tri',left:'KHẢ TRI',right:'BẤT KHẢ TRI',a:'Con người có khả năng nhận thức thế giới và bản chất của nó.',b:'Con người không thể nhận thức bản chất đích thực của thế giới.',cue:'Nhớ được hay không thể biết được bản chất?'},
  {qid:3,title:'Phương pháp biện chứng và siêu hình',left:'BIỆN CHỨNG',right:'SIÊU HÌNH',a:'Xem xét sự vật trong mối liên hệ, vận động, phát triển; nguồn gốc từ mâu thuẫn bên trong.',b:'Xem xét sự vật cô lập, tĩnh tại; nguồn gốc thay đổi từ bên ngoài.',cue:'3 cặp: liên hệ / cô lập · phát triển / tĩnh tại · bên trong / bên ngoài.'},
  {qid:4,title:'Phạm trù vật chất và dạng vật chất cụ thể',left:'PHẠM TRÙ VẬT CHẤT',right:'DẠNG VẬT CHẤT CỤ THỂ',a:'Khái niệm triết học rộng nhất, khái quát thực tại khách quan nói chung.',b:'Những sự vật, dạng tồn tại cụ thể, có giới hạn và có thể sinh ra, mất đi.',cue:'Không đồng nhất vật chất nói chung với một vật thể riêng lẻ.'},
  {qid:4,title:'Vật chất và ý thức trong định nghĩa của Lênin',left:'VẬT CHẤT',right:'Ý THỨC',a:'Thực tại khách quan, tồn tại độc lập với cảm giác; có trước.',b:'Sự phản ánh thực tại khách quan; có sau vật chất.',cue:'Vật chất tác động vào giác quan → cảm giác phản ánh.'}
];

const readStored = (key) => {
  try { return JSON.parse(localStorage.getItem(key) || '{}'); }
  catch { return {}; }
};

function App(){
  const [qid,setQid]=useState(1);
  const [mode,setMode]=useState('map');
  const [expanded,setExpanded]=useState({0:true});
  const [index,setIndex]=useState(0);
  const [revealed,setRevealed]=useState(false);
  const [statuses,setStatuses]=useState(()=>readStored('philo-status-v2'));
  const [weaknesses,setWeaknesses]=useState(()=>readStored('philo-weakness-v2'));
  const [randomCard,setRandomCard]=useState(null);
  const q=questions.find(x=>x.id===qid)||questions[0];
  const rootQuestions=questions.filter(item=>!item.parentId);
  const childQuestions=(q.includedQuestionIds||[]).map(id=>questions.find(item=>item.id===id)).filter(Boolean);
  const displayedSections=[
    ...q.sections,
    ...childQuestions.flatMap(child=>child.sections.map(section=>({...section,title:'Câu '+child.id+' · '+section.title,sourceQuestionId:child.id})))
  ];
  const activeRecallCards=[
    ...q.recall.map((card,i)=>({card,qid:q.id,index:i})),
    ...childQuestions.flatMap(child=>child.recall.map((card,i)=>({card,qid:child.id,index:i})))
  ];

  useEffect(()=>{localStorage.setItem('philo-status-v2',JSON.stringify(statuses));},[statuses]);
  useEffect(()=>{localStorage.setItem('philo-weakness-v2',JSON.stringify(weaknesses));},[weaknesses]);

  const structureCards=useMemo(()=>displayedSections.map((s,i)=>({
    id:q.id+'-structure-'+i,
    front:'Hãy tự trình bày: '+s.title,
    back:s.points,
    keywords:s.keywords||[],
    label:'PHẦN '+(i+1)
  })),[q,displayedSections]);
  const keywordCards=useMemo(()=>displayedSections.flatMap((s,i)=>(s.keywords||[]).map((k,j)=>({
    id:q.id+'-keyword-'+i+'-'+j,
    front:'Từ khóa này thuộc ý nào?\n'+k,
    back:[s.title, ...(s.points||[]).filter(p=>p.toLowerCase().includes(k.toLowerCase().split(':')[0])).slice(0,1)],
    keywords:[k],
    label:'TỪ KHÓA'
  }))),[q,displayedSections]);
  const recallCards=useMemo(()=>activeRecallCards.map(({card:[front,back],qid:sourceId,index:i})=>({
    id:sourceId+'-recall-'+i,front,back:[back],label:sourceId===q.id?'CÂU '+q.id+' · GỢI NHỚ':'CÂU '+sourceId+' · KIẾN THỨC LỒNG TRONG CÂU '+q.id
  })),[q,activeRecallCards]);
  const reviewCards=useMemo(()=>{
    const all=rootQuestions.flatMap(item=>[...item.recall.map(([front,back],i)=>({id:item.id+'-recall-'+i,qid:item.id,front,back:[back],label:'CÂU '+item.id})),...(item.includedQuestionIds||[]).flatMap(childId=>{const child=questions.find(x=>x.id===childId);return child?child.recall.map(([front,back],j)=>({id:child.id+'-recall-'+j,qid:child.id,front,back:[back],label:'CÂU '+child.id+' · LỒNG TRONG CÂU '+item.id})):[]})]);
    const due=all.filter(c=>statuses[c.id]==='review'||statuses[c.id]==='learning');
    return due.length?due:all.filter(c=>statuses[c.id]!=='remembered');
  },[statuses]);
  const activeConcepts=distinctions.filter(d=>d.qid===qid).map((d,i)=>({
    id:'concept-'+d.qid+'-'+i,front:d.title,back:[d.left+': '+d.a,d.right+': '+d.b,d.cue],label:'ĐỐI CHIẾU'
  }));
  const cards=mode==='structure'?structureCards:mode==='keyword'?keywordCards:mode==='concept'?activeConcepts:mode==='review'?reviewCards:recallCards;
  const activeCard=mode==='random'?(randomCard||recallCards[0]):cards.length?cards[index%cards.length]:null;
  const allRecallCards=rootQuestions.flatMap(item=>[...item.recall.map((_,i)=>({id:item.id+'-recall-'+i})),...(item.includedQuestionIds||[]).flatMap(childId=>{const child=questions.find(x=>x.id===childId);return child?child.recall.map((_,i)=>({id:child.id+'-recall-'+i})):[]})]);
  const remembered=allRecallCards.filter(c=>statuses[c.id]==='remembered').length;
  const reviewCount=allRecallCards.filter(c=>statuses[c.id]==='review'||statuses[c.id]==='learning').length;
  const questionCount=questions.length;
  const questionProgress=questions.map(item=>{
    const childCards=(item.includedQuestionIds||[]).flatMap(childId=>{const child=questions.find(x=>x.id===childId);return child?child.recall.map((_,i)=>child.id+'-recall-'+i):[]});
    const total=item.recall.length+childCards.length;
    const done=item.recall.filter((_,i)=>statuses[item.id+'-recall-'+i]==='remembered').length+childCards.filter(id=>statuses[id]==='remembered').length;
    return {...item,done,total};
  });

  function switchMode(next){
    setMode(next);setIndex(0);setRevealed(false);setRandomCard(null);
  }
  function chooseQuestion(id){
    setQid(id);setExpanded({0:true});setIndex(0);setRevealed(false);setRandomCard(null);
  }
  function mark(value){
    if(!activeCard)return;
    setStatuses(old=>({...old,[activeCard.id]:value}));
  }
  function setWeakness(value){
    if(!activeCard)return;
    setWeaknesses(old=>({...old,[activeCard.id]:value}));
    setStatuses(old=>({...old,[activeCard.id]:'review'}));
  }
  function next(){
    if(mode==='random'){
      const pool=rootQuestions.flatMap(item=>[...item.recall.map(([front,back],i)=>({id:item.id+'-recall-'+i,qid:item.id,front,back:[back],label:'CÂU '+item.id})),...(item.includedQuestionIds||[]).flatMap(childId=>{const child=questions.find(x=>x.id===childId);return child?child.recall.map(([front,back],i)=>({id:child.id+'-recall-'+i,qid:child.id,front,back:[back],label:'CÂU '+child.id+' · LỒNG TRONG CÂU '+item.id})):[]})]);
      const c=pool[Math.floor(Math.random()*pool.length)];
      setRandomCard(c);
    } else setIndex(i=>(i+1)%Math.max(cards.length,1));
    setRevealed(false);
  }
  const sectionDone=activeRecallCards.filter(({qid:sourceId,index:i})=>statuses[sourceId+'-recall-'+i]==='remembered').length;
  const currentStatus=activeCard?statuses[activeCard.id]||'new':'new';
  const activeWeakness=activeCard?weaknesses[activeCard.id]||'':'';

  return <div className="app">
    <aside className="sidebar">
      <a className="brand" href="/" aria-label="Back to Knowledge Archive"><span className="brand-mark">Φ</span><div><b>KNOWLEDGE ARCHIVE</b><small>BACK TO SUBJECT INDEX</small></div></a>
      <div className="side-label">WORKSPACE</div>
      <button className={'nav-item '+(mode==='map'?'selected':'')} onClick={()=>switchMode('map')}><span>⌘</span><div><b>Knowledge Map</b><small>Sơ đồ kiến thức</small></div></button>
      <div className="side-label">TRAIN YOUR MEMORY</div>
      {modes.slice(1).map(item=><button key={item.id} className={'nav-item '+(mode===item.id?'selected':'')} onClick={()=>switchMode(item.id)}><span>{item.icon}</span><div><b>{item.label}</b><small>{item.sub}</small></div></button>)}
      <div className="sidebar-bottom"><div className="side-label">YOUR PROGRESS</div><div className="mini-progress"><div><b>{remembered}</b><span>thẻ đã nhớ</span></div><div><b>{reviewCount}</b><span>cần ôn</span></div></div><div className="sidebar-note">Tiến độ được lưu trên trình duyệt này.</div></div>
    </aside>

    <main className="main">
      <header className="topbar"><div><span className="crumb">STUDY SPACE</span><span className="slash"> / </span><span>{modes.find(m=>m.id===mode)?.label}</span></div><div className="top-right"><span className="live-dot"/> PERSONAL STUDY BANK <span className="top-count">{questionCount} / 17 CÂU</span></div></header>
      <div className="page">
        <section className="welcome"><div><span className="eyebrow">PHILOSOPHY · ACTIVE RECALL</span><h1>Hiểu cấu trúc.<br/><em>Gọi lại kiến thức.</em></h1><p>Học theo khung ý, ghi nhớ bằng từ khóa và tự kiểm tra theo từng lớp.</p></div><div className="overview-card"><span className="overline">MEMORY OVERVIEW</span><div className="overview-numbers"><b>{remembered}</b><span>/ {questions.reduce((n,x)=>n+x.recall.length,0)} thẻ đã nhớ</span></div><div className="progress-line"><i style={{width:(remembered/Math.max(questions.reduce((n,x)=>n+x.recall.length,0),1)*100)+'%'}}/></div><div className="overview-foot"><span>{reviewCount} thẻ đang cần ôn</span><span>{Math.round(remembered/Math.max(questions.reduce((n,x)=>n+x.recall.length,0),1)*100)}%</span></div></div></section>

        <section className="question-area"><div className="section-head"><div><span className="eyebrow">KNOWLEDGE BANK</span><h2>Ngân hàng câu hỏi</h2></div><span className="small-muted">Một hệ thống chung · liên kết kiến thức giữa các câu</span></div><div className="chapter-list">{chapters.map(ch=><section className="chapter-block" key={ch.id}><div className="chapter-title">{ch.title}</div>{ch.parts.map(part=><div className="chapter-part" key={part.id}><div className="part-title">{part.title}</div><div className="question-grid">{part.questionIds.filter(id=>!questions.find(x=>x.id===id)?.parentId).map(id=>{const item=questionProgress.find(x=>x.id===id);const children=(item.includedQuestionIds||[]).map(childId=>questionProgress.find(x=>x.id===childId)).filter(Boolean);return <div className="question-family" key={item.id}><button className={'question-card '+(qid===item.id?'current':'')} onClick={()=>chooseQuestion(item.id)}><span className="q-index">Q{String(item.id).padStart(2,'0')} · CÂU ÔN CHÍNH</span><span className="q-name">{item.short}</span><span className="q-score">{item.marks} ĐIỂM</span><div className="q-progress"><i style={{width:(item.done/Math.max(item.total,1)*100)+'%'}}/></div><span className="q-progress-label">{item.done}/{item.total} thẻ nhớ · gồm {children.length} câu thành phần</span></button>{children.length>0&&<div className="nested-questions">{children.map(child=><button key={child.id} className={'nested-question '+(qid===child.id?'current':'')} onClick={()=>chooseQuestion(child.id)}><span>↳ Câu {child.id}</span><b>{child.short}</b><small>{child.marks} điểm · vẫn có thể mở riêng</small></button>)}</div>}</div>})}</div></div>)}</section>)}</div></section>

        <section className="active-heading"><div><span className="eyebrow">{chapters.find(ch=>ch.id===q.chapterId)?.title.toUpperCase()||'CHƯƠNG MỚI'} · {q.parentId?'CÂU THÀNH PHẦN':'CÂU ÔN CHÍNH'} · QUESTION {String(q.id).padStart(2,'0')} · {q.marks} MARKS</span><h2>{q.title}</h2></div><div className="active-tools"><span className="completion">{sectionDone}/{q.recall.length} thẻ đã nhớ</span><button className="outline-btn" onClick={()=>switchMode('random')}>Trộn câu ↗</button></div></section>

        {mode==='map'&&<div className="map-layout"><section className="panel map-panel"><div className="panel-title"><div><span className="eyebrow">01 / KNOWLEDGE MAP</span><h3>Khung kiến thức và luận điểm</h3></div><span className="panel-count">{displayedSections.length} PHẦN</span></div><div className="structure-overview">{q.structure.map((item,i)=><div className="structure-node" key={i}><span>{String(i+1).padStart(2,'0')}</span><b>{item}</b></div>)}</div><div className="map-sections">{displayedSections.map((s,i)=><article className={'map-section '+(s.sourceQuestionId?'nested-map-section':'')} key={i}><button className="map-toggle" onClick={()=>setExpanded(old=>({...old,[i]:!old[i]}))}><span className="map-number">{String(i+1).padStart(2,'0')}</span><span className="map-heading"><small>PHẦN {i+1}{s.marks?' · '+s.marks:''}</small><b>{s.title}</b><em>{s.points.length} luận điểm · {(s.keywords||[]).length} từ khóa</em></span><span className="toggle">{expanded[i]?'−':'+'}</span></button>{expanded[i]&&<div className="map-body"><ol>{s.points.map((point,j)=><li key={j}><span>{String(j+1).padStart(2,'0')}</span><p>{point}</p></li>)}</ol><div className="keyword-cloud"><small>KEYWORDS</small>{(s.keywords||[]).map(k=><i key={k}>{k}</i>)}</div></div>}</article>)}</div></section><aside className="right-rail"><div className="rail-card dark"><span className="eyebrow">RECALL ROUTE</span><h3>{q.short}</h3><p>{q.structure.length} nhánh chính. Bắt đầu từ khung, đi xuống luận điểm, kết thúc bằng từ khóa.</p><button onClick={()=>switchMode('structure')}>Recall by Structure <b>→</b></button></div><div className="rail-card"><span className="eyebrow">LINKED KNOWLEDGE</span>{q.links.map((link,i)=><p className="link-line" key={i}><span>↳</span>{link}</p>)}</div><div className="rail-card"><span className="eyebrow">QUICK STATUS</span><div className="status-row"><span>Đã nhớ</span><b>{sectionDone}/{q.recall.length}</b></div><div className="status-row"><span>Cần ôn</span><b>{q.recall.filter((_,i)=>statuses[q.id+'-recall-'+i]==='review').length}</b></div><button className="rail-action" onClick={()=>switchMode('review')}>Mở danh sách ôn tập →</button></div></aside></div>}

        {mode!=='map'&&<section className="training-layout"><div className="training-main"><div className="training-intro"><span className="eyebrow">{modes.find(m=>m.id===mode)?.label.toUpperCase()}</span><h3>{mode==='structure'?'Nhớ theo từng nhánh kiến thức':mode==='keyword'?'Gọi lại từ khóa, không nhìn đáp án':mode==='concept'?'Nhận diện điểm khác biệt cốt lõi':mode==='review'?'Tập trung vào phần chưa vững':'Trộn câu hỏi từ toàn bộ ngân hàng'}</h3><p>{mode==='structure'?'Đọc tên phần, tự dựng lại các luận điểm theo đúng thứ tự.':mode==='keyword'?'Nhìn từ khóa và tự nói rõ nó đại diện cho ý nào.':mode==='concept'?'Tự phân biệt hai khái niệm trước khi mở phần đối chiếu.':mode==='review'?'Các thẻ đánh dấu cần ôn hoặc đang học sẽ được ưu tiên.':'Mỗi lượt lấy một thẻ từ các câu đã có trong ngân hàng.'}</p></div>
          {activeCard?<div className="recall-card"><div className="recall-top"><span>{activeCard.label||('QUESTION '+qid)} · {mode==='random'?'MIXED':(index+1)+' / '+cards.length}</span><span className={'state-pill '+currentStatus}>{currentStatus==='remembered'?'ĐÃ NHỚ':currentStatus==='review'?'CẦN ÔN':currentStatus==='learning'?'ĐANG HỌC':'CHƯA ĐÁNH DẤU'}</span></div><div className="prompt-label">PROMPT / SELF-TEST</div><h2>{activeCard.front}</h2>{revealed?<div className="answer-panel"><span>GỢI NHỚ / ANSWER</span>{activeCard.back.map((line,i)=><p key={i}>{line}</p>)}{activeCard.keywords?.length>0&&<div className="answer-keywords">{activeCard.keywords.map(k=><i key={k}>{k}</i>)}</div>}</div>:<div className="recall-hint"><span>↳</span> Hãy tự trả lời trước. Khi đã nhớ được ý chính, mới mở gợi ý.</div>}<div className="card-controls"><button className="primary-action" onClick={()=>setRevealed(v=>!v)}>{revealed?'ẨN GỢI Ý':'HIỆN GỢI Ý'} <span>{revealed?'↑':'↓'}</span></button><div className="self-rating"><button onClick={()=>mark('review')}>Cần ôn</button><button onClick={()=>mark('learning')}>Đang nhớ</button><button className="known" onClick={()=>mark('remembered')}>Đã nhớ ✓</button></div></div>
            <div className="weakness-row"><span>ĐIỂM YẾU</span><button className={activeWeakness==='concept'?'chosen':''} onClick={()=>setWeakness('concept')}>Nhầm khái niệm</button><button className={activeWeakness==='keyword'?'chosen':''} onClick={()=>setWeakness('keyword')}>Quên từ khóa</button><button className={activeWeakness==='structure'?'chosen':''} onClick={()=>setWeakness('structure')}>Quên cấu trúc</button></div>
            <div className="card-footer"><span>{activeCard.qid?'ĐANG ÔN CÂU '+activeCard.qid:'ĐANG ÔN CÂU '+qid}</span><div><button onClick={()=>{setIndex(i=>(i-1+Math.max(cards.length,1))%Math.max(cards.length,1));setRevealed(false)}}>← Trước</button><button onClick={next}>{mode==='random'?'Thẻ ngẫu nhiên khác':'Thẻ tiếp theo'} →</button></div></div></div>:<div className="empty-state"><h3>Chưa có thẻ trong mục này</h3><p>Hãy chọn một câu khác hoặc chuyển sang chế độ ôn tập.</p><button onClick={()=>switchMode('map')}>Quay lại Knowledge Map</button></div>}
        </div><aside className="training-rail"><div className="rail-card"><span className="eyebrow">SESSION</span><h3>{mode==='review'?'Review queue':mode==='random'?'Random session':'Recall session'}</h3><div className="session-stat"><b>{mode==='random'?'∞':cards.length}</b><span>thẻ trong lượt</span></div><div className="session-stat"><b>{remembered}</b><span>thẻ đã ghi nhớ</span></div><button className="rail-action" onClick={()=>switchMode('map')}>Quay về sơ đồ →</button></div><div className="rail-card"><span className="eyebrow">REVIEW QUEUE</span><h3>{reviewCards.length} thẻ cần củng cố</h3><p>Những thẻ đánh dấu “Cần ôn” hoặc “Đang nhớ” sẽ được ưu tiên trong mục Review.</p><button className="rail-action" onClick={()=>switchMode('review')}>Mở Review →</button></div></aside></section>}
        <footer className="footer"><span>PHILOSOPHY / ACTIVE RECALL</span><span>SHARED KNOWLEDGE BANK · 01—17</span></footer>
      </div>
    </main>
  </div>
}
export default App;
