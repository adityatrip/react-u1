export default function TabButton({isSelected, children, ...restProps}) {

    return <li>
        <button className={isSelected ? "active" : ""} {...restProps} >
            {children}
        </button>
    </li>
}