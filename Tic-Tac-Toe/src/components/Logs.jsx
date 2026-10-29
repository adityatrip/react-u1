

export default function Logs({turns}) {
    // const turn = turns.length > 0 ? turns[0] : [];

    return (<ol id='log'>
        {turns.map(t => <li key={`${t.square.row}${t.square.col}`}>
            {t.player} selected at {t.square.row}, {t.square.col}
            </li>) }
    </ol>)
}