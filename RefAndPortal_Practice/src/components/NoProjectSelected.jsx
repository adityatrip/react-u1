import noProjectImage from '../assets/no-projects.png';
import Button from './Button.jsx';

export default function NoProjectSelected({onStartAddProject}) {
    return <div className="mt-24 text-center w-2/3">
        <img
            className="object-contain w-16 h-16 mx-auto"
            src={noProjectImage}
            alt="No project Selected image"></img>
        <h2 className="my-4 text-xl font-bold text-stone-500">No Project Selected.</h2>
        <p className="text-stone-400 mb-4">Select a project or get started with new one.</p>
        <p>
            <Button onClick={onStartAddProject}>Create a new project</Button>
        </p>
    </div>
}