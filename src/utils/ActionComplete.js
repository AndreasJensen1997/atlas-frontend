
export function goToActionComplete(navigate, message, subtitle, navigateTo) {
    navigate("/action-complete", { replace: true, state: { message, subtitle, navigateTo } });
}