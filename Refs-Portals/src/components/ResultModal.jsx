export default function ResultModal({ref, result, targetTime}) {
    // for ref prop, in older version of react 19, we have to use forwardRef, as it will throw an error.
    return <dialog ref={ref} className="result-modal">
        <h2>You {result}</h2>
        <p>The target time was <strong>{targetTime} seconds</strong>.</p>
        <p>You stopped the timer with <strong>x seconds left</strong>.</p>
        <form method="dialog">
            <button>Close</button>
        </form>
    </dialog>
}