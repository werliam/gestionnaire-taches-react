function UneTaches({ tache, onSupprimerTache, onModifierStateTache }) {


    return (
        <li>
            <input type="checkbox" id={tache.id} name={tache.id} checked={tache.fait} onChange={() => onModifierStateTache(tache.id)} />
            <label
                htmlFor={tache.id}
                style={{ textDecoration: tache.fait ? "line-through" : "none" }}
            > 
            {tache.laTache}
            </label>
            <button onClick={() => onSupprimerTache(tache.id)}>supprimer</button>
        </li >

    )
}



export default UneTaches