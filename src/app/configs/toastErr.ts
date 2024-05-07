import { Message } from 'primeng/api';

export const toastErr = (message?: string | undefined) => {
  let toastMessage: Message = {
    severity: 'error',
    summary: 'خطا !',
    detail: message,
    life: 5000,
  };
  return toastMessage;
};
