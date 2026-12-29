
import { useState } from 'react';
import './Envelope.css';

function Envelope({ onContinue }) {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <section className="envelope-section">

      {!isOpened ? (
        <div className="envelope-wrapper">
          <p className="envelope-title">
            jindeokpuk에게 보내는 작은 편지
          </p>

          <div
            className="envelope-box"
            onClick={() => setIsOpened(true)}
          >
            <div className="envelope-back"></div>

            <div className="letter-preview">
              <span>Dear jindeokpuk ♡</span>
              <p>오늘은 특별한 날이야.</p>
            </div>

            <div className="envelope-flap"></div>
            <div className="envelope-front"></div>

            <div className="envelope-seal">
              ♡
            </div>
          </div>

          <p className="envelope-hint">
            편지를 눌러 열어봐 ♡
          </p>
        </div>
      ) : (
        <div className="letter-card">
          <p className="letter-to">
            To. jindeokpuk
          </p>

          <h2>안녕, jindeokpuk ♡</h2>

          <div className="letter-content">
            <p>
              오늘은 너를 위해 작은 편지를 준비했어.
            </p>

            <p>
              이 작은 공간에 너의 예쁜 순간들과
              따뜻한 마음을 하나씩 담아봤어.
            </p>

            <p>
              천천히 둘러보면서
              기분 좋은 시간이 되었으면 좋겠어.
            </p>
          </div>

          <p className="letter-signature">
            언제나 행복하길 바라 ♡
          </p>

          <button
            className="continue-button"
            onClick={onContinue}
          >
            추억 보러 가기 →
          </button>
        </div>
      )}

    </section>
  );
}

export default Envelope;
