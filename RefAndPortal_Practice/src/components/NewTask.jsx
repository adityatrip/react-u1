import {useState} from 'react';

export default function NewTask() {
    const [enteredTask, setEnteredTask] = useState();

    function handleChange(event) {
        setEnteredTask(event.target.value);
    }

    return <div className="flex items-center gap-4">
        <input
            type='text'
            onChange={handleChange}
            value={enteredTask}
            className="w-64 px-2 py-1 rounded-sm bg-stone-200 border-b-2 border-stone-300 text-stone-600 focus:outline-none focus:border-stone-600"></input>
        <button className="text-stone-700 hover:text-stone-950">Add Task</button>
    </div>
}
