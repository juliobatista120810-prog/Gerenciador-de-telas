
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header>
      <h2>WeData</h2>

      <nav>
        <Link to="/">Meu perfil</Link>
        <Link to="/perfis">Outros perfis</Link>
      </nav>
    </header>
  )
}

export default Header
