import QuadroTarefas from './components/quadro-terefas'


export default function App(){

  return(
    <main style={{ display: 'flex',
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center',
      gap: '60px',
      }}>
      <h1 style={{ textAlign: 'center', fontWeight: 'bold'}}>
        Status do Projeto
      </h1>
      <QuadroTarefas />
    </main>
  )
}