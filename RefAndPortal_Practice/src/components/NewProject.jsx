import  Input  from './Input.jsx';
import Button from './Button.jsx';
import { useRef } from 'react';

export default function NewProject({action}) {

    const title = useRef();
    const description = useRef();
    const dueDate = useRef();

    function logDetails() {
        const enteredTitle = title.current.value;
        const enteredDesc = description.current.value;
        const enteredDueDate = dueDate.current.value
        console.log(enteredTitle, enteredDesc, enteredDueDate);

        action({
            title: enteredTitle,
            description: enteredDesc,
            dueDate: enteredDueDate
        });
    }

    return <div className='w-[35rem] mt-16'>
        <menu className="flex items-center justify-end gap-4 my-4">
            <li>
                <button className="text-stone-800 hover:text-stone-950">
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
}