import NewTask from "./NewTask";

export default function Tasks() {
    return <section>
        <h2 className="mb-4 text-2xl font-bold text-stone-700">Tasks</h2>
        <NewTask />
        <p className="my-4 text-stone-800">This project does not have any tasks.</p>
        <ul className="p-4 mt-8 rounded-md bg-stone-100">

        </ul>
    </section>
}
