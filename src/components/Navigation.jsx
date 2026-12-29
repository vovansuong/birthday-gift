import './Navigation.css';

const menuItems = [
  { label: '처음', target: 'home' },
  { label: '추억', target: 'memories' },
  { label: '편지', target: 'messages' },
  { label: '생일 편지', target: 'birthday-letter' },
  { label: '마지막', target: 'final' },
];

function Navigation() {
  const goToSection = (target) => {
    document.getElementById(target)?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <nav className="navigation">
      <div className="navigation-logo">♡ jindeokpuk</div>

      <div className="navigation-menu">
        {menuItems.map((item) => (
          <button
            key={item.target}
            onClick={() => goToSection(item.target)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default Navigation;