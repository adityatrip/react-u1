import { forwardRef, useImperativeHandle, useRef } from 'react';
import { createPortal } from 'react-dom';

const ResultModal = forwardRef(function ({ targetTime, remainingTime, onReset}, ref) {
    // for ref prop, in older version of react 19, we have to use forwardRef, as it will throw an error.

    const userLost = remainingTime <= 0;
    const formattedRemainingTime = (remainingTime / 1000).toFixed(2);
    const score = Math.round((1-(remainingTime/(targetTime * 1000))) * 100);

    const dialog = useRef(null);

    useImperativeHandle(ref, () => {
        return {
            "open": function () {
                dialog.current.showModal();
            } 
        }
    });
    // above code is written to expose a method open, which will open the dialog, or is responsible for opening ResultModal.
    // This helps in detatching the opening logic from TimerChallenge.jsx and other devs have to change ResultModal.jsx only.

    return createPortal(<dialog ref={dialog} className="result-modal">
        {userLost && <h2>You lost</h2>}
        {!userLost && <h2>Your score: {score}</h2>}
        <p>The target time was <strong>{targetTime} seconds</strong>.</p>
        <p>You stopped the timer with <strong>{formattedRemainingTime} seconds left</strong>.</p>
        <form method="dialog" onSubmit={onReset}>
            <button>Close</button>
        </form>
    </dialog>, 
    document.getElementById('modal'))
});

export default ResultModal;