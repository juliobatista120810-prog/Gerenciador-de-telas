
import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'

function Perfil({ nome, profissao, idade, descricao, foto }) {
  const [curtidas, setCurtidas] = useState(36)

  return (
    <div className="perfil">
      <div className="foto">
        <img src={foto} alt={nome} />
      </div>

      <p>
        {nome} - {profissao} - {idade} anos - {descricao}
      </p>

      <div className="curtidas">
        <span>{curtidas}</span>

        <button onClick={() => setCurtidas(curtidas + 1)}>
          ❤️
        </button>
      </div>
    </div>
  )
}

function MeuPerfil() {
  return (
    <Perfil
      nome="Julio"
      profissao="Estudante"
      idade="16"
      descricao="Desenvolvedor"
      foto="https://i.pravatar.cc/300?img=12"
    />
  )
}

function OutrosPerfis() {
  return (
    <div className="lista-perfis">
      <Perfil nome="Aluno 1" profissao="Programador" idade="16" descricao="Estudante" foto="https://i.pravatar.cc/300?img=11" />
      <Perfil nome="Aluno 2" profissao="Designer" idade="17" descricao="Criativo" foto="https://i.pravatar.cc/300?img=5" />
      <Perfil nome="Aluno 3" profissao="Estudante" idade="15" descricao="Tecnologia" foto="https://i.pravatar.cc/300?img=15" />
      <Perfil nome="Aluno 4" profissao="Programador" idade="16" descricao="Desenvolvedor" foto="https://i.pravatar.cc/300?img=13" />
      <Perfil nome="Aluno 5" profissao="Designer" idade="17" descricao="Web" foto="https://i.pravatar.cc/300?img=8" />
      <Perfil nome="Aluno 6" profissao="Estudante" idade="16" descricao="Informática" foto="https://i.pravatar.cc/300?img=14" />
    </div>
  )
}

function Main() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<MeuPerfil />} />
        <Route path="/perfis" element={<OutrosPerfis />} />
      </Routes>
    </main>
  )
}

export default Main
