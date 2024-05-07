import { Message } from 'primeng/api';

export const toastSuccess = (message?: string | undefined) => {
  let toastMessage: Message = {
    severity: 'success',
    summary: 'موفق !',
    detail: message,
    life: 5000,
  };
  return toastMessage;
};
