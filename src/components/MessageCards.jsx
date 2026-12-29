import { useState } from 'react';
import './MessageCards.css';
import ScrollReveal from './ScrollReveal';
const messages = [
  {
    id: 1,
    title: '첫 번째 편지',
    icon: '🌷',
    message: '너의 하루하루가 작은 행복으로 가득했으면 좋겠어.',
  },
  {
    id: 2,
    title: '두 번째 편지',
    icon: '🧸',
    message: '힘든 날에도 너 자신을 잊지 말고 소중히 여겨줘.',
  },
  {
    id: 3,
    title: '세 번째 편지',
    icon: '🎀',
    message: '지금처럼 너만의 아름다운 모습으로 빛나길 바라.',
  },
  {
    id: 4,
    title: '네 번째 편지',
    icon: '🌸',
    message: '앞으로 만날 모든 순간이 너에게 좋은 추억이 되길.',
  },
];

function MessageCards() {
  const [openedMessage, setOpenedMessage] = useState(null);

  return (
    <section className="messages-section" id="messages">
      <p className="messages-eyebrow">LITTLE NOTES FOR YOU</p>

      <h2>너에게 전하고 싶은 이야기</h2>

      <p className="messages-description">
        작은 카드 안에 따뜻한 마음을 담았어 ♡
      </p>

      <div className="message-grid">
        {messages.map((item) => (
          <button
            className={`message-card ${
              openedMessage === item.id ? 'opened' : ''
            }`}
            key={item.id}
            onClick={() =>
              setOpenedMessage(
                openedMessage === item.id ? null : item.id
              )
            }
          >
            <span className="message-icon">{item.icon}</span>

            <span className="message-title">{item.title}</span>

            {openedMessage === item.id ? (
              <span className="message-content">
                {item.message}
              </span>
            ) : (
              <span className="message-hint">
                눌러서 열어봐 ♡
              </span>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}

export default MessageCards;