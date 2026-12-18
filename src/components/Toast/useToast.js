import { createContext, useContext } from "react";

export const ToastContext = createContext(null);

// In any component:  const { showToast } = useToast();   showToast("Saved!");
export function useToast() {
    return useContext(ToastContext);
}