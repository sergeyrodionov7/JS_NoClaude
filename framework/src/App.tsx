import { LoginForm } from './components/LoginForm';
import { SocialButtons } from './components/SocialButtons';
import logo from './media/dodo.png';
import closeIcon from './media/out.png';
import video from './media/fon.mp4';

export default function App() {
  return (
    <>
      <header className="site-header">
        <p className="head">Dodo Pizza 🍕 вход</p>
      </header>
      <main className="hero">
        <video autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
          <source src={video} type="video/mp4" />
        </video>
        <section className="main" aria-labelledby="login-title">
          <div className="card">
            <div className="row">
              <img src={logo} alt="Додо Пицца" className="logo" />
              <img src={closeIcon} alt="" className="close-icon" aria-hidden="true" />
            </div>
            <h1 id="login-title">Укажите телефон и пароль</h1>
            <p className="card-subtitle">Чтобы войти в профиль</p>
            <LoginForm />
            <SocialButtons />
          </div>
        </section>
      </main>
      <footer className="site-footer">© 2023 Dodo Pizza. Все права не защищены.</footer>
    </>
  );
}
