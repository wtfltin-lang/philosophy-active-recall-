import React from 'react';
import { createRoot } from 'react-dom/client';
import { subjects } from './subjects.js';
import './home.css';

function Home() {
  return (
    <main className="archive-shell">
      <header className="archive-header">
        <a className="archive-brand" href="/" aria-label="Knowledge Archive home">
          <span className="archive-mark">Φ</span>
          <span><b>KNOWLEDGE ARCHIVE</b><small>PERSONAL STUDY SYSTEM</small></span>
        </a>
        <span className="archive-index">INDEX / 001</span>
      </header>

      <section className="archive-hero">
        <p className="archive-kicker">A PERSONAL KNOWLEDGE SYSTEM</p>
        <h1>Học có cấu trúc.<br /><em>Nhớ có phương pháp.</em></h1>
        <p className="archive-intro">Không gian học tập tập trung. Mỗi môn có trang riêng, cấu trúc riêng và phương pháp ôn tập phù hợp với hình thức thi.</p>
      </section>

      <section className="subject-section" aria-labelledby="subject-heading">
        <div className="section-index"><span>01 / SUBJECT INDEX</span><span>{String(subjects.length).padStart(2, '0')} SUBJECT</span></div>
        <h2 id="subject-heading">Môn học</h2>
        <div className="subject-list">
          {subjects.map((subject, index) => (
            <a className="subject-entry" href={subject.href} key={subject.id}>
              <span className="entry-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="entry-main"><b>{subject.title}</b><small>{subject.description}</small></span>
              <span className="entry-meta"><i>{subject.examLabel}</i><small>OPEN SUBJECT ↗</small></span>
            </a>
          ))}
        </div>
        <p className="future-note"><span>+</span> Các môn học khác sẽ được bổ sung tại đây khi cần.</p>
      </section>

      <footer className="archive-footer"><span>Φ / KNOWLEDGE ARCHIVE</span><span>BUILT FOR LEARNING</span></footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<Home />);
