import React, { useMemo, useState } from 'react';
import { questions } from './data';

const allCards = questions.flatMap(q => q.recall.map(([front,back],i)=>({id:q.id+'-'+i,qid:q.id,front,back})));
function App(){
  const [qid,setQid]=useState(2);
  const [tab,setTab]=useState('map');
  const [open,setOpen]=useState({});
  const [cardIndex,setCardIndex]=useState(0);
  const [revealed,setRevealed]=useState(false);
  const [status,setStatus]=useState(()=>JSON.parse(localStorage.getItem('philo-status')||'{}'));
  const [randomCard,setRandomCard]=useState(null);
  const q=questions.find(x=>x.id===qid)||questions[0];
  const cards=useMemo(()=>allCards.filter(c=>c.qid===qid),[qid]);
  const card=cards[cardIndex%cards.length];
  const done=Object.values(status).filter(x=>x==='remembered').length;
  function mark(value){const next={...status,[card.id]:value};setStatus(next);localStorage.setItem('philo-status',JSON.stringify(next));}
  function chooseQuestion(id){setQid(id);setOpen({});setCardIndex(0);setRevealed(false);setRandomCard(null);}
  function nextCard(){setCardIndex(i=>(i+1)%cards.length);setRevealed(false);}
  function random(){const c=allCards[Math.floor(Math.random()*allCards.length)];setRandomCard(c);setRevealed(false);setTab('random');}
  const activeCard=tab==='random'?(randomCard||allCards[0]):card;
  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#"><span className="brand-mark">Φ</span><span>PHILOSOPHY<span className="brand-sub">ACTIVE RECALL</span></span></a><span className="top-note">Học bằng cấu trúc · Nhớ bằng từ khóa</span></header>
    <main>
      <section className="hero"><div><p className="eyebrow">STUDY SYSTEM / 2026</p><h1>Hiểu cấu trúc.<br/><em>Nhớ đúng trọng tâm.</em></h1><p className="hero-copy">Không cần học thuộc cả trang. Nắm khung ý, gọi lại từ khóa, rồi mở từng lớp kiến thức.</p></div><div className="progress-card"><span className="progress-label">ĐÃ ĐÁNH DẤU NHỚ</span><strong>{done}<small> / {allCards.length}</small></strong><div className="progress-track"><i style={{width:(done/allCards.length*100)+'%'}}/></div><span className="progress-foot">Tiến độ lưu trên trình duyệt này</span></div></section>
      <section className="question-strip"><div><span className="eyebrow">NGÂN HÀNG CÂU HỎI</span><h2>Chọn câu cần ôn</h2></div><div className="question-pills">{questions.map(x=><button key={x.id} className={qid===x.id?'pill active':'pill'} onClick={()=>chooseQuestion(x.id)}><b>C{x.id}</b><span>{x.marks} điểm</span></button>)}</div></section>
      <section className="selected-question"><div><span className="eyebrow">CÂU {q.id} · {q.marks} ĐIỂM</span><h2>{q.title}</h2></div><div className="tabbar"><button className={tab==='map'?'tab active':''} onClick={()=>setTab('map')}>Sơ đồ ý</button><button className={tab==='recall'?'tab active':''} onClick={()=>{setTab('recall');setRandomCard(null)}}>Ôn nhớ</button><button className="tab random-tab" onClick={random}>↗ Ngẫu nhiên</button></div></section>
      {tab==='map'&&<section className="content-grid"><div className="outline-panel"><div className="panel-heading"><div><span className="eyebrow">01 / KNOWLEDGE MAP</span><h3>Khung bài làm</h3></div><span className="muted">{q.sections.length} phần</span></div><ol className="structure-list">{q.structure.map((s,i)=><li key={i}><span className="list-num">{String(i+1).padStart(2,'0')}</span>{s}</li>)}</ol><div className="section-list">{q.sections.map((s,i)=><article className="section-card" key={i}><button className="section-toggle" onClick={()=>setOpen(o=>({...o,[i]:!o[i]}))}><span><small>PHẦN {i+1}{s.marks?' · '+s.marks:''}</small><b>{s.title}</b></span><span className="toggle-icon">{open[i]?'−':'+'}</span></button>{open[i]&&<div className="section-body"><ul>{s.points.map((p,j)=><li key={j}>{p}</li>)}</ul><div className="keyword-row"><span>TỪ KHÓA</span>{s.keywords.map(k=><i key={k}>{k}</i>)}</div></div>}</article>)}</div></div><aside className="side-panel"><div className="side-block"><span className="eyebrow">NHỚ NHANH</span><h3>{q.short}</h3><p>{q.id===2?'2 mặt → 4 lý do.':q.id===3?'3 cặp đối lập: liên hệ / cô lập, phát triển / tĩnh tại, bên trong / bên ngoài.':'5 phần → 3 nội dung phân tích → 3 ý nghĩa.'}</p></div><div className="side-block link-block"><span className="eyebrow">KIẾN THỨC LIÊN KẾT</span>{q.links.map((x,i)=><p key={i}>↳ {x}</p>)}</div><button className="primary-btn" onClick={()=>setTab('recall')}>Bắt đầu tự kiểm tra <span>→</span></button></aside></section>}
      {tab==='recall'&&<section className="recall-wrap"><div className="recall-intro"><span className="eyebrow">02 / ACTIVE RECALL</span><h3>Tự nhớ trước, mở đáp án sau.</h3><p>Đừng nhìn tài liệu ngay. Hãy thử nói thành tiếng hoặc nhẩm lại các ý chính.</p></div><div className="flashcard"><div className="flashcard-top"><span>CÂU {q.id} · THẺ {cardIndex+1}/{cards.length}</span><span className="status-dot">● Ôn tập</span></div><h2>{card.front}</h2>{revealed?<div className="answer-box"><span>ĐÁP ÁN GỢI NHỚ</span><p>{card.back}</p></div>:<div className="hint">Tự trả lời trong đầu rồi mới mở đáp án.</div>}<button className="primary-btn reveal-btn" onClick={()=>setRevealed(v=>!v)}>{revealed?'Ẩn đáp án':'Hiện đáp án'}</button><div className="recall-actions"><button className="soft-btn" onClick={()=>mark('review')}>Cần ôn lại</button><button className="soft-btn" onClick={()=>mark('learning')}>Đang nhớ</button><button className="remember-btn" onClick={()=>mark('remembered')}>Đã nhớ ✓</button></div><div className="card-nav"><button onClick={()=>{setCardIndex(i=>(i-1+cards.length)%cards.length);setRevealed(false)}}>← Trước</button><button onClick={nextCard}>Thẻ tiếp theo →</button></div></div></section>}
      {tab==='random'&&<section className="recall-wrap"><div className="recall-intro"><span className="eyebrow">03 / RANDOM RECALL</span><h3>Trộn câu hỏi, kiểm tra trí nhớ.</h3><p>Thẻ được lấy ngẫu nhiên từ Câu 2, 3 và 4.</p></div><div className="flashcard"><div className="flashcard-top"><span>CÂU {activeCard.qid} · NGẪU NHIÊN</span><span className="status-dot">● Tự kiểm tra</span></div><h2>{activeCard.front}</h2>{revealed?<div className="answer-box"><span>ĐÁP ÁN GỢI NHỚ</span><p>{activeCard.back}</p></div>:<div className="hint">Tự trả lời trước khi mở đáp án.</div>}<button className="primary-btn reveal-btn" onClick={()=>setRevealed(v=>!v)}>{revealed?'Ẩn đáp án':'Hiện đáp án'}</button><div className="card-nav"><button onClick={()=>mark('review')}>Cần ôn lại</button><button onClick={()=>mark('remembered')}>Đã nhớ ✓</button><button onClick={random}>Lấy thẻ khác ↗</button></div></div></section>}
      <footer><span>PHILOSOPHY / ACTIVE RECALL</span><span>3 câu đã được đưa vào ngân hàng · Có thể bổ sung dần đến câu 17</span></footer>
    </main>
  </div>
}
export default App;
