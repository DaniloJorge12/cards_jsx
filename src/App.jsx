import Card from './components/Card'
import grey from './assets/grey.png'
import cristina from './assets/cristina.png'
import derek from './assets/derek.png'
import burk from './assets/burk.png'

function App() {

  const medicos = [
    {
      id: 1,
      nome: "Grey",
      tipo: "Residente",
      imagem: grey
    },
    {
      id: 2,
      nome: "Cristina",
      tipo: "Residente",
      imagem: cristina
    },
    {
      id: 3,
      nome: "Derek",
      tipo: "Cirurgiao",
      imagem: derek
    },
    {
      id: 4,
      nome: "Burk",
      tipo: "Cirurgiao",
      imagem: burk
    }
  ]

  return (
    <>
      <h1>Grey's Anatomy</h1>

      {medicos.map((medico) => (
        <Card
          key={medico.id}
          image={medico.imagem}
          nome={medico.nome}
          tipo={medico.tipo}
        />
      ))}

    </>
  )
}

export default App