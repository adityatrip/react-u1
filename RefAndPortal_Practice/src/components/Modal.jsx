import { createPortal } from 'react-dom';
import {forwardRef, useImperativeHandle, useRef} from 'react'

const Modal = forwardRef( function ({ children, btnCaption }, ref) {

    const dialog = useRef();

    useImperativeHandle(ref, () => {
        return {
            open() {
                dialog.current.showModal();
            }
        }
    });

    return createPortal(<dialog ref={dialog}>
        {children}
        <form method='dialog'>
            <button>{btnCaption}</button>
        </form>
    </dialog>,
    document.getElementById('modal-root')
)}
)

export default Modal;
/**
 * Prompt to ask: if portal's purpose is to show the popup, then at the desired html element, then we can just put it there. What is the necessity of portals in react. What advantage it gives for us.
 */