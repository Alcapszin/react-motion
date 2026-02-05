import './App.css'
import { WelcomeCard, InteractiveButton, StaggeredList, ToastAlert } from './components'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>📚 Atividade Prática: Animações com Framer Motion</h1>
        <p>Explore os 4 desafios de animações interativas</p>
      </header>

      <main className="app-main">
        {/* Parte 1: Fundamentos e Ciclo de Vida */}
        <section className="section">
          <div className="section-header">
            <h2>Parte 1: Fundamentos e Ciclo de Vida</h2>
            <span className="section-number">1/4</span>
          </div>
          <WelcomeCard />
        </section>

        {/* Parte 2: Interação e Gestos do Usuário */}
        <section className="section">
          <div className="section-header">
            <h2>Parte 2: Interação e Gestos do Usuário</h2>
            <span className="section-number">2/4</span>
          </div>
          <InteractiveButton />
        </section>

        {/* Parte 3: Orquestração e Reutilização (Variants) */}
        <section className="section">
          <div className="section-header">
            <h2>Parte 3: Orquestração e Reutilização (Variants)</h2>
            <span className="section-number">3/4</span>
          </div>
          <StaggeredList />
        </section>

        {/* Parte 4: Animação de Saída (Unmounting) */}
        <section className="section">
          <div className="section-header">
            <h2>Parte 4: Animação de Saída (Unmounting)</h2>
            <span className="section-number">4/4</span>
          </div>
          <ToastAlert />
        </section>
      </main>

      <footer className="app-footer">
        <p>💡 Consulte a documentação do Framer Motion para entender cada propriedade utilizada.</p>
        <p>📝 Código comentado com referências às propriedades da documentação.</p>
      </footer>
    </div>
  )
}

export default App
