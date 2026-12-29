import './FinalPage.css';

function FinalPage() {
  return (
    <section className="final-section" id="final">
      <div className="final-petals">
        <span>🌸</span>
        <span>♡</span>
        <span>🌷</span>
        <span>♡</span>
        <span>🌸</span>
        <span>✿</span>
      </div>

      <div className="final-content">
        <p className="final-eyebrow">
          THE END OF A LITTLE GIFT
        </p>

        <div className="final-flower">🌷</div>

        <h2>
          언제나 행복하길
          <br />
          바랄게
        </h2>

        <p className="final-message">
          이 작은 선물이 너에게
          <br />
          따뜻한 기억으로 남았으면 좋겠어.
        </p>

        <p className="final-recipient">
          Dear jindeokpuk ♡
        </p>

        <div className="final-divider">──── ♡ ────</div>

        <p className="final-thankyou">
          이 순간을 함께해 줘서 고마워.
        </p>

        <button
          className="back-to-top"
          onClick={() => {
            window.scrollTo({
              top: 0,
              behavior: 'smooth',
            });
          }}
        >
          처음으로 돌아가기 ↑
        </button>
      </div>

      <p className="final-footer">
        Made with love, just for you.
      </p>
    </section>
  );
}

export default FinalPage;