import { use, useState } from 'react'
import './App.css'

import UneTaches from './UneTaches'
import FormExport from './FormExport'

function App() {
  const [tache, setTache] = useState([])
  const [texte, setTexte] = useState("")
  const [filtre, setFiltre] = useState("tout");

  function creeTache(e) {
    e.preventDefault()

    if (!(texte.trim())) {
      return;
    }
    const UneTache = {
      id: Date.now(),
      laTache: texte,
      fait: false
    }

    setTache([...tache, UneTache])
    setTexte("")
  }

  function supprimerTache(id) {
    console.log("sup")
    setTache(tache.filter((T) => T.id !== id))
  }

  function modifierStateTache(id) { setTache(tache.map((t) => t.id === id ? { ...t, fait: !t.fait } : t)) }


  const compte = tache.filter((t) => t.fait === false).length

  const fitreTacheAffiche = tache.filter((t) => {
    if (filtre === "pasfini") return t.fait === false;
    if (filtre === "fini") return t.fait === true;
    return true;
  });

  return (
    <>
      <FormExport compte={compte} setFiltre={setFiltre} onCreeTache={creeTache} texte={texte} setTexte={setTexte} />

      <ul>
        {fitreTacheAffiche.length
          ?
          fitreTacheAffiche.map((t) =>
            <UneTaches key={t.id} tache={t} onSupprimerTache={supprimerTache} onModifierStateTache={modifierStateTache} />
          )
          :
          <li>pas de tache</li>
        }
      </ul>

    </>
  )
}

export default App
