import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { useLoginStore } from './loginStore';

function openForm() {
  const user = userEvent.setup();
  render(<App />);
  return {
    user,
    phone: screen.getByRole('textbox', { name: 'Телефон' }),
    password: screen.getByLabelText('Пароль'),
    remember: screen.getByRole('checkbox', { name: 'Запомнить меня' }),
    submit: screen.getByRole('button', { name: 'Войти' }),
  };
}

beforeEach(() => {
  localStorage.clear();
  useLoginStore.setState(useLoginStore.getInitialState());
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('Форма входа', () => {
  it('показывает сообщение для пустых полей', async () => {
    const { user, submit, phone, password } = openForm();
    await user.click(submit);
    expect(screen.getByRole('status').textContent).toBe('Заполните телефон и пароль');
    expect(phone.getAttribute('aria-invalid')).toBe('true');
    expect(password.getAttribute('aria-invalid')).toBe('true');
  });

  it('проверяет формат телефона и длину пароля', async () => {
    const { user, phone, password, submit } = openForm();
    await user.type(phone, '123');
    await user.type(password, '12345');
    await user.click(submit);
    expect(screen.getByRole('status').textContent).toContain('Введите телефон');

    await user.clear(phone);
    await user.type(phone, '+79991234567');
    await user.click(submit);
    expect(screen.getByRole('status').textContent).toContain('не короче 6 символов');
    expect(phone.hasAttribute('aria-invalid')).toBe(false);
    expect(password.getAttribute('aria-invalid')).toBe('true');
  });

  it('отклоняет неправильный пароль и не запоминает телефон', async () => {
    const { user, phone, password, remember, submit } = openForm();
    await user.type(phone, '+79991234567');
    await user.type(password, 'wrong123');
    await user.click(remember);
    await user.click(submit);
    expect(screen.getByRole('status').textContent).toBe('Неверный телефон или пароль');
    expect(localStorage.length).toBe(0);
  });

  it('показывает успешный вход и запоминает только телефон', async () => {
    const { user, phone, password, remember, submit } = openForm();
    await user.type(phone, '8 (999) 123-45-67');
    await user.type(password, 'dodo1234');
    await user.click(remember);
    await user.click(submit);
    expect(screen.getByRole('status').textContent).toBe('Добро пожаловать! 🍕');
    expect(localStorage.getItem('phone')).toBe('+79991234567');
    expect(localStorage.length).toBe(1);

    cleanup();
    useLoginStore.setState(useLoginStore.getInitialState());
    const reopened = openForm();
    expect(reopened.phone).toHaveProperty('value', '+79991234567');
    expect(reopened.remember).toHaveProperty('checked', true);
    expect(reopened.password).toHaveProperty('value', '');
  });

  it('удаляет сохранённый телефон при входе без галочки', async () => {
    localStorage.setItem('phone', '+79991234567');
    const { user, password, remember, submit } = openForm();
    await user.click(remember);
    await user.type(password, 'dodo1234');
    await user.click(submit);
    expect(screen.getByRole('status').textContent).toBe('Добро пожаловать! 🍕');
    expect(localStorage.getItem('phone')).toBeNull();
  });

  it('даёт войти, если браузер запретил сохранение', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Хранилище недоступно');
    });
    const { user, phone, password, remember, submit } = openForm();
    await user.type(phone, '+79991234567');
    await user.type(password, 'dodo1234');
    await user.click(remember);
    await user.click(submit);
    expect(screen.getByRole('status').textContent).toBe(
      'Вход выполнен, но браузер запретил запоминание телефона',
    );
  });

  it.each(['MAX', 'VK'])('показывает сообщение для кнопки %s', async (name) => {
    const { user } = openForm();
    await user.click(screen.getByRole('button', { name: `Войти через ${name}` }));
    expect(screen.getByRole('status').textContent).toBe(`Вход через ${name} пока не работает`);
  });
});
