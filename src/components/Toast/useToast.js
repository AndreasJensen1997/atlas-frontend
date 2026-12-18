// ===== IMPORTS =====
import { createContext, useContext } from "react";

// ===== CONTEXT =====
export const ToastContext = createContext(null);

// ===== HOOK =====

// In any component: const { showToast } = useToast(); showToast("sound", "Saved!");
export function useToast() {
    return useContext(ToastContext);
}
