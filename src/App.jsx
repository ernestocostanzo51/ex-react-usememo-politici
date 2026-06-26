import { useState, useEffect, useMemo } from 'react'



function App() {
  
  async function resOBJ(link) {
    const res = await fetch(link)
    const obj = await res.json()
    return obj
  }

  const[ricerca , setRicerca] = useState("")
  const [politicians , setPolitician] = useState([])
  const [positionSelected , setPositionSelected] = useState("")
  const posizioniGrezze = politicians.map(p => p.position)
  const allPosition = posizioniGrezze.filter((pos, index) => posizioniGrezze.indexOf(pos) === index)
 



  
 useEffect(() =>{
  const fetchDati = async() => {
    const dati = await resOBJ("http://localhost:3333/politicians")
    setPolitician(dati)
  }
    fetchDati()
 } , [])

 const politiciFiltrati = useMemo(() => {
  return politicians.filter(politician => {

    const politicianName = politician.name.toLowerCase().startsWith(ricerca.toLowerCase())
    const politicianPosition = positionSelected === "" || politician.position === positionSelected
    
    return politicianName && politicianPosition
  })
}, [ricerca, politicians, positionSelected])

  return (
    <>
    <main>
      <div className='zona-ricerca'>
          <input type='text' placeholder='ricerca' value={ricerca} onChange={(e) => setRicerca(e.target.value)}></input>
         <select value={positionSelected} onChange={(e) => setPositionSelected(e.target.value)}>
            <option value="">Tutte le posizioni</option>
            {
              allPosition.map((p) => (
                <option value={p} key={p}>{p}</option>
              ))
            }
          </select>
      </div>
      <div className='lista-politici'>
        {
          politiciFiltrati.map(politician => (
            <div className='card'>
              <img className='img-politician' src={politician.image}></img>
              <h3 className='name'>{politician.name}</h3>
              <h5 className='position'>{politician.position}</h5>
              <p className='bio'>{politician.biography}</p>
            </div>
          ))
        }
      </div>
    </main>


    </>
  )
}

export default App
