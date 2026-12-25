import  Input  from './Input.jsx';
import Button from './Button.jsx';
import { useRef } from 'react';
import Modal from './Modal.jsx';

export default function NewProject({action, cancelAction}) {

    const modalRef = useRef();
    const title = useRef();
    const description = useRef();
    const dueDate = useRef();

    function logDetails() {
        const enteredTitle = title.current.value;
        const enteredDesc = description.current.value;
        const enteredDueDate = dueDate.current.value
        console.log(enteredTitle, enteredDesc, enteredDueDate);

        if (enteredTitle.trim() === '' || enteredDesc.trim() === '' || enteredDueDate.trim() === '') {
            modalRef.current.open();
            return;
        }

        action({
            title: enteredTitle,
            description: enteredDesc,
            dueDate: enteredDueDate
        });
    }

    return <>
    <Modal ref={modalRef} btnCaption='Close'>
        <h2 className='my-4 text-xl font-bold text-stone-700'>Invalid Input</h2>
        <p className="text-stone-600 mb-4">Please check entered values. It looks like something is empty.</p>
    </Modal>
        <div className='w-[35rem] mt-16'>
            <menu className="flex items-center justify-end gap-4 my-4">
                <li>
                    <button onClick={cancelAction} className="text-stone-800 hover:text-stone-950">
                        Cancel
                    </button>
                </li>
                <li>
                    <Button onClick={logDetails}>Save</Button>
                </li>
            </menu>
            <div>
                <Input type='text' label="Title" isTextArea={false} ref={title} />
                <Input label="Description" isTextArea ref={description} />
                <Input type="date" label="Due Date" isTextArea={false} ref={dueDate}/>
            </div>
        </div>
    </>
}