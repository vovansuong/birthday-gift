import './BirthdayLetter.css';

function BirthdayLetter() {
  return (
    <section className="birthday-letter-section" id="birthday-letter">
      <p className="letter-eyebrow">A LETTER FROM MY HEART</p>

      <div className="birthday-letter">
        <div className="letter-decoration">✿</div>

        <p className="birthday-letter-to">
          To. jindeokpuk ♡
        </p>

        <h2>생일 축하해!</h2>

        <div className="birthday-letter-content">
          <p>오늘은 네가 세상에 태어난 소중한 날이네.</p>

          <p>
            이렇게 작은 공간을 만들어서 너에게 선물할 수 있다는 게
            나에게도 참 특별한 일이야.
          </p>

          <p>
            너의 사진과 영상들을 하나씩 모으면서,
            평범한 순간들도 누군가에게는 참 소중한 추억이 될 수 있다는 생각을 했어.
          </p>

          <p>
            앞으로 네가 걸어갈 길에 예쁜 일들이 더 많이 찾아왔으면 좋겠어.
          </p>

          <p>
            가끔은 힘든 날도 있겠지만, 그럴 때마다 너무 걱정하지 말고
            네 자신을 잘 챙겨줬으면 해.
          </p>

          <p>그리고 네가 웃는 날이 지금보다 더 많아졌으면 좋겠어.</p>

          <p>이 선물이 너에게 작은 기쁨으로 남았으면 좋겠다.</p>

          <p>오늘도, 그리고 앞으로의 모든 날도 행복하길 바라.</p>
        </div>

        <div className="birthday-letter-signature">
          <p>언제나 너의 행복을 응원할게.</p>
          <span>From. Someone who wishes you happiness ♡</span>
        </div>

        <div className="letter-bottom-decoration">♡</div>
      </div>
    </section>
  );
}

export default BirthdayLetter;