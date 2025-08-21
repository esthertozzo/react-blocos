import Navbar from "./components/Navbar"
import Card from "./components/Card"
import Footer from "./components/Footer"

export default function App(){
  const itens = [
    { id:1, titulo: 'Titulo 1', texto: 'Texto do card 1' },
    { id:2, titulo: 'Titulo 2', texto: 'Texto do card 2' },
    { id:3, titulo: 'Titulo 3', texto: 'Texto do card 3' },
  ]

  return(
    <>
    <Navbar></Navbar>
      <main className="container">
        <h1>Meu Site com React</h1>

        <div className="grid">
          {itens.map(({ id, titulo, texto }) => (
            <Card key={id} titulo={titulo} texto={texto}></Card>
          ))}
        </div>
      </main>
      <Footer></Footer>
    </>
  )
}