import { create } from 'zustand';

type MessageType = 'error' | 'success';

type LoginState = {
  message: string;
  messageType: MessageType;
  showMessage: (message: string, messageType: MessageType) => void;
};

export const useLoginStore = create<LoginState>((set) => ({
  message: '',
  messageType: 'error',
  showMessage: (message, messageType) => set({ message, messageType }),
}));
