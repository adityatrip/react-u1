export default function Button({ children, ...props }) {
    return <button
        className="px-4 py-2 rounded-md bg-stone-700 text-stone-200"
        {...props}>
            {children}
    </button>
}
