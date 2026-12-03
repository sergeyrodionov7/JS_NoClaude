import { useLoginStore } from '../loginStore';

const socialNames = ['MAX', 'VK'];

export function SocialButtons() {
  const showMessage = useLoginStore((state) => state.showMessage);

  return (
    <div className="social-actions">
      {socialNames.map((name) => (
        <button
          className="btn btn-secondary"
          key={name}
          type="button"
          onClick={() => showMessage(`Вход через ${name} пока не работает`, 'error')}
        >
          Войти через {name}
        </button>
      ))}
    </div>
  );
}
