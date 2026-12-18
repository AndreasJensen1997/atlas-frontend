// ===== IMPORTS =====
import "./RegisterSuccess.css";
import { useEffect } from "react";
import LoadProcessBar from "../progressBars/LoadProgressBar/LoadProcessBar.jsx";
import AtlasSoundTest from "../../assets/AtlasSoundTest.mp3";

function RegisterSuccess({ message, soundOn, soundLevel, setTutorialProgress }) {

    // ===== EFFECTS =====

    // Runs once when the screen opens: plays a sound, then moves on after 3 seconds
    useEffect(() => {
        if (soundOn) {
            const audio = new Audio(AtlasSoundTest);
            audio.volume = soundLevel;
            audio.play();
        }

        const timer = setTimeout(() => {
            setTutorialProgress((prevProgress) => prevProgress + 1);
        }, 3000);

        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ===== RENDER =====
    return (
        <div className="account-created">
            <div className="account-created__container">
                <div className="account-created__circle" />
                <h1 className="account-created__title">{message}</h1>
                <div>
                    <LoadProcessBar />
                </div>
            </div>
        </div>
    );
}

export default RegisterSuccess;
