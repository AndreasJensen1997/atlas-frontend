// ===== IMPORTS =====
import "./OnboardingPage.css";
import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageTransition from "../../components/PageTransition/PageTransition.jsx";
import ProgressTracker from "../../components/onboarding/ProgressTracker.jsx";
import OnboardingStep from "../../components/onboarding/OnboardingStep.jsx";
import ExamplePicker from "../../components/onboarding/ExamplePicker.jsx";
import ConceptTree from "../../components/onboarding/ConceptTree.jsx";
import { STEPS, TOTAL_STEPS, LAST_STEP } from "../../components/onboarding/OnboardingSteps.jsx";
import { useFetch } from "../../hooks/useFetch.js";
import { getCurrentUser } from "../../api/CurrentUser.js";
import RegisterSuccess from "../../components/registerSuccess/RegisterSuccess.jsx";
import MentionHowTo from "../../components/onboarding/MentionHowTo.jsx";

function OnboardingPage(props) {

    // ===== HOOKS =====
    const navigate = useNavigate();

    // ===== STATE =====

    // 0 = "Account created", 1 to 6 = the tutorial, 7 = "Your Atlas awaits"
    const [tutorialProgress, setTutorialProgress] = useState(0);
    const [direction, setDirection] = useState(1); // 1 = moving forward, -1 = moving back

    // ===== DATA =====

    // If this call fails, the welcome simply has no name in it
    const { data: user } = useFetch(getCurrentUser);

    // ===== DERIVED VALUES =====
    const firstName = user?.name?.split(" ")[0];

    // ===== HANDLERS =====
    const go = useCallback((to) => {
        const next = Math.max(0, Math.min(LAST_STEP, to));
        setDirection(next >= tutorialProgress ? 1 : -1);
        setTutorialProgress(next);
    }, [tutorialProgress]);

    // RegisterSuccess calls setTutorialProgress((prev) => prev + 1) itself, so it gets a version that understands that
    const advanceFromSuccess = (update) => go(typeof update === "function" ? update(tutorialProgress) : update);

    // ===== EFFECTS =====

    // ← and → move between steps. Enter continues, unless a button or link has focus (then Enter presses it).
    useEffect(() => {
        if (tutorialProgress === 0) return;

        function onKeyDown(event) {
            if (event.altKey || event.ctrlKey || event.metaKey) return;

            if (event.key === "ArrowRight") go(tutorialProgress + 1);
            if (event.key === "ArrowLeft" && tutorialProgress > 1) go(tutorialProgress - 1);
            const onSomethingClickable = event.target.closest?.("button, a, input, textarea, select");
            if (event.key === "Enter" && !onSomethingClickable) {
                if (tutorialProgress === LAST_STEP) navigate("/home");
                else go(tutorialProgress + 1);
            }
        }

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [go, navigate, tutorialProgress]);

    // ===== RENDER =====

    // The buttons most steps share
    const next = (label = "Continue") => (
        <button type="button" className="ob-btn ob-btn--primary" onClick={() => go(tutorialProgress + 1)}>
            {label}
        </button>
    );
    const back = (
        <button type="button" className="ob-btn ob-btn--secondary" onClick={() => go(tutorialProgress - 1)}>
            Go back
        </button>
    );

    function renderStep() {
        const step = STEPS[tutorialProgress - 1];

        if (step.id === "welcome") {
            return (
                <OnboardingStep
                    title={firstName ? `Welcome to Atlas, ${firstName}!` : "Welcome to Atlas!"}
                    description="Your account is created. Let's get you up to speed."
                    actions={<>
                        {next("Begin tutorial")}
                        <Link to="/home" className="ob-btn ob-btn--secondary">Skip</Link>
                    </>}
                    tutorialProgress={tutorialProgress}
                />
            );
        }

        if (step.id === "intro") {
            return (
                <OnboardingStep title={step.title} description={step.lead} actions={<>{next()}{back}</>}>
                    <ul className="ob-points">
                        {step.points.map((point) => (
                            <li key={point.title} className="ob-point">
                                <strong className="ob-point__title">{point.title}</strong>
                                <span className="ob-point__text">{point.text}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="ob-closing">{step.closing}</p>
                </OnboardingStep>
            );
        }

        if (step.id === "mentions") {
            return (
                <OnboardingStep title={step.title} description={step.description} actions={<>{next()}{back}</>}>
                    <MentionHowTo />
                </OnboardingStep>
            );
        }

        if (step.id === "complete") {
            return (
                <OnboardingStep
                    variant="complete"
                    title="Your Atlas awaits!"
                    description="You're all set. Start writing your Atlas today."
                    actions={<>
                        <Link to="/home" className="ob-btn ob-btn--primary">Get started</Link>
                        {back}
                    </>}
                >
                    <ConceptTree />
                    <p className="ob-aside">Or <Link to="/create/chapter">write your first chapter</Link></p>
                </OnboardingStep>
            );
        }

        // chapters, stories, memories, artifacts
        return (
            <OnboardingStep title={step.title} description={step.description} actions={<>{next()}{back}</>}>
                {/* key: a new picker for each step, so a selection never carries over */}
                <ExamplePicker key={step.id} examples={step.examples} kind={step.concept} />
            </OnboardingStep>
        );
    }

    return (
        <PageTransition>
            <div className="ob-page">
                {tutorialProgress === 0 ? (
                    <RegisterSuccess
                        soundOn={props.soundOn}
                        soundLevel={props.soundLevel}
                        setTutorialProgress={advanceFromSuccess}
                        message="Account successfully created!" />
                ) : (
                    <>
                        {/* ===== PROGRESS AND SKIP ===== */}
                        <header className="ob-top">
                            <ProgressTracker
                                current={Math.min(tutorialProgress, TOTAL_STEPS)}
                                total={TOTAL_STEPS}
                                labels={STEPS.slice(0, TOTAL_STEPS).map((step) => step.label)}
                            />
                            {tutorialProgress > 1 && tutorialProgress < LAST_STEP && (
                                <Link to="/home" className="ob-skip">Skip<span> tutorial</span></Link>
                            )}
                        </header>

                        {/* ===== STEP ===== */}
                        <main className="ob-main">
                            {/* key: a new element for each step, so the slide animation plays every time */}
                            <div key={tutorialProgress} className={`ob-slide ob-slide--${direction > 0 ? "forward" : "back"}`}>
                                {renderStep()}
                            </div>
                        </main>

                        {/* ===== KEYBOARD HINT ===== */}
                        <p className="ob-hint" aria-hidden="true">Use the ← → arrow keys to move between steps</p>
                    </>
                )}
            </div>
        </PageTransition>
    );
}

export default OnboardingPage;
