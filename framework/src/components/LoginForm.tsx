import { useState } from 'react';
import type { SubmitEvent } from 'react';
import {
  checkCredentials,
  cleanPhone,
  normalizePhone,
  validatePassword,
  validatePhone,
} from '../login';
import { useLoginStore } from '../loginStore';
import { LoginField } from './LoginField';

const storageKey = 'phone';

function readSavedPhone(): string | null {
  try {
    return localStorage.getItem(storageKey) ?? '';
  } catch {
    return null;
  }
}

export function LoginForm() {
  const [savedPhone] = useState(readSavedPhone);
  const [phoneError, setPhoneError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const { message, messageType, showMessage } = useLoginStore();

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const phone = cleanPhone(String(data.get('phone') ?? ''));
    const password = String(data.get('password') ?? '');

    setPhoneError(false);
    setPasswordError(false);

    if (phone === '' || password === '') {
      setPhoneError(phone === '');
      setPasswordError(password === '');
      showMessage('Заполните телефон и пароль', 'error');
      return;
    }

    if (!validatePhone(phone)) {
      setPhoneError(true);
      showMessage('Введите телефон в формате +7 (999) 123-45-67', 'error');
      return;
    }

    if (!validatePassword(password)) {
      setPasswordError(true);
      showMessage('Пароль должен быть не короче 6 символов', 'error');
      return;
    }

    if (!checkCredentials(phone, password)) {
      setPasswordError(true);
      showMessage('Неверный телефон или пароль', 'error');
      return;
    }

    try {
      if (data.has('remember')) {
        localStorage.setItem(storageKey, normalizePhone(phone));
      } else {
        localStorage.removeItem(storageKey);
      }
    } catch {
      showMessage('Вход выполнен, но браузер запретил запоминание телефона', 'success');
      return;
    }

    showMessage('Добро пожаловать! 🍕', 'success');
  }

  const storageMessage =
    savedPhone === null ? 'Браузер запретил хранение данных. Войти можно без запоминания.' : '';

  return (
    <form className="login-form" onSubmit={onSubmit} noValidate>
      <LoginField
        id="phone"
        label="Телефон"
        type="tel"
        placeholder="+7 (___) ___-__-__"
        autoComplete="tel"
        defaultValue={savedPhone ?? ''}
        invalid={phoneError}
        onChange={() => setPhoneError(false)}
      />
      <LoginField
        id="password"
        label="Пароль"
        type="password"
        placeholder="Пароль"
        autoComplete="current-password"
        invalid={passwordError}
        onChange={() => setPasswordError(false)}
      />
      <label className="remember">
        <input type="checkbox" name="remember" defaultChecked={Boolean(savedPhone)} />
        <span>Запомнить меня</span>
      </label>
      <p className={`message message--${messageType}`} id="message" role="status">
        {message || storageMessage}
      </p>
      <p className="legal">Продолжая, вы соглашаетесь с условиями наших юридических документов.</p>
      <button className="btn" type="submit">
        Войти
      </button>
    </form>
  );
}
