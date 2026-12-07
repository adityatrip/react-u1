import {forwardRef, useImperativeHandle, useRef } from 'react';

const ResultModal = forwardRef(function ({result, targetTime}, ref) {
    // for ref prop, in older version of react 19, we have to use forwardRef, as it will throw an error.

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

    return <dialog ref={dialog} className="result-modal">
        <h2>You {result}</h2>
        <p>The target time was <strong>{targetTime} seconds</strong>.</p>
        <p>You stopped the timer with <strong>x seconds left</strong>.</p>
        <form method="dialog">
            <button>Close</button>
        </form>
    </dialog>
});

export default ResultModal;