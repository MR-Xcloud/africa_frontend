import { toast as sonnerToast, Toaster as SonnerToaster } from "sonner";

const toast = {
  success: (message) => sonnerToast.success(message),
  error: (message) => sonnerToast.error(message),
};

const Toaster = SonnerToaster;

export { Toaster, toast };
