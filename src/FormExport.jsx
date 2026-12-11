function FormExport({compte,setFiltre,onCreeTache,texte,setTexte }) {



    return (

        <>
            <div>
                <p>tache restante : {compte}</p>
                <button onClick={() => setFiltre("tout")}>tout</button>
                <button onClick={() => setFiltre("pasfini")}>pasfini</button>
                <button onClick={() => setFiltre("fini")}>fini</button>
            </div>

            <label>veuiller mettre votre tache ici :</label>
            <form onSubmit={onCreeTache}>
                <input value={texte} type='text' onChange={(e) => setTexte(e.target.value)} />
                <input type="submit" value="crée" />
            </form>

        </>

    )
}

export default FormExport 