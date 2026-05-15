import './App.css'
import { useState } from 'react'

export default function App() {
  const [pagina, setPagina] = useState('dashboard')
  const [mes, setMes] = useState('Janeiro')
  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')
  const [logado, setLogado] = useState(false)
  const [usuarioLogado, setUsuarioLogado] = useState('')
  const [erro, setErro] = useState('')

  const usuarios: Record<string, string> = {
    'Gabriel Silva': '1234',
    Jessica: '1234',
    ELY: '1234',
    JOZIANE: '1234',
    FLAVIA: '1234',
    'GABRIEL SOUSA': '1234',
    DIOCASSIA: '1234',
    MARIA: '1234',
    admin: 'admin123',
  }

  const funcionarios = [
    'Gabriel Silva',
    'Jessica',
    'ELY',
    'JOZIANE',
    'FLAVIA',
    'GABRIEL SOUSA',
    'DIOCASSIA',
    'MARIA',
  ]

  const grupos = [
    {
      nome: 'GRUPO 1',
      pessoas: 'Gabriel Silva / Jessica',
    },
    {
      nome: 'GRUPO 2',
      pessoas: 'ELY / JOZIANE',
    },
    {
      nome: 'GRUPO 3',
      pessoas: 'FLAVIA / GABRIEL SOUSA',
    },
    {
      nome: 'GRUPO 4',
      pessoas: 'DIOCASSIA / MARIA',
    },
  ]

  const padrao = [
    {
      manha: 'GRUPO 4 - DIOCASSIA / MARIA',
      noite: 'GRUPO 3 - FLAVIA / GABRIEL SOUSA',
    },
    {
      manha: 'GRUPO 2 - ELY / JOZIANE',
      noite: 'GRUPO 4 - DIOCASSIA / MARIA',
    },
    {
      manha: 'GRUPO 1 - Gabriel Silva / Jessica',
      noite: 'GRUPO 2 - ELY / JOZIANE',
    },
    {
      manha: 'GRUPO 3 - FLAVIA / GABRIEL SOUSA',
      noite: 'GRUPO 1 - Gabriel Silva / Jessica',
    },
  ]

  const meses: Record<string, number> = {
    Janeiro: 31,
    Fevereiro: 28,
    Março: 31,
    Abril: 30,
    Maio: 31,
    Junho: 30,
    Julho: 31,
    Agosto: 31,
    Setembro: 30,
    Outubro: 31,
    Novembro: 30,
    Dezembro: 31,
  }

  const escala = Array.from({
    length: meses[mes],
  }).map((_, index) => {
    const dia = index + 1
    const escalaDia = padrao[index % padrao.length]

    return {
      dia,
      manha: escalaDia.manha,
      noite: escalaDia.noite,
    }
  })

  const meusDias = escala.filter(
    (item) =>
      item.manha.includes(usuarioLogado) ||
      item.noite.includes(usuarioLogado)
  )

  const fazerLogin = () => {
    if (usuarios[usuario] && usuarios[usuario] === senha) {
      setLogado(true)
      setUsuarioLogado(usuario)
      setPagina(usuario === 'admin' ? 'dashboard' : 'meusDias')
      setErro('')
    } else {
      setErro('Usuário ou senha inválidos')
    }
  }

  const sair = () => {
    setLogado(false)
    setUsuario('')
    setSenha('')
    setUsuarioLogado('')
    setPagina('dashboard')
  }

  if (!logado) {
    return (
      <div className="app">
        <div
          className="caixa"
          style={{
            maxWidth: '450px',
            margin: 'auto',
            width: '100%',
          }}
        >
          <h1 className="titulo" style={{ textAlign: 'center' }}>
            Sistema RH
          </h1>

          <p className="sub" style={{ textAlign: 'center' }}>
            Login Premium Operacional
          </p>

          <input
            type="text"
            placeholder="Usuário"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            style={{
              width: '100%',
              padding: '16px',
              borderRadius: '16px',
              border: 'none',
              marginBottom: '15px',
              fontSize: '16px',
            }}
          />

          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            style={{
              width: '100%',
              padding: '16px',
              borderRadius: '16px',
              border: 'none',
              marginBottom: '15px',
              fontSize: '16px',
            }}
          />

          {erro && (
            <div
              style={{
                background: '#ef4444',
                padding: '14px',
                borderRadius: '16px',
                marginBottom: '15px',
                textAlign: 'center',
              }}
            >
              {erro}
            </div>
          )}

          <button
            onClick={fazerLogin}
            style={{
              width: '100%',
              padding: '16px',
              borderRadius: '16px',
              border: 'none',
              background: 'linear-gradient(135deg, #2563eb, #06b6d4)',
              color: 'white',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            Entrar
          </button>

          <div
            style={{
              marginTop: '25px',
              fontSize: '14px',
              color: '#94a3b8',
              textAlign: 'center',
            }}
          >
            <p>Admin: admin / admin123</p>
            <p>Funcionários: nome / 1234</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <div className="menu">
        <h1 className="logo">RH</h1>

        <p className="sub">
          Logado: {usuarioLogado}
        </p>

        {usuarioLogado !== 'admin' && (
          <button onClick={() => setPagina('meusDias')}>
            👤 Meus Dias
          </button>
        )}

        <button onClick={() => setPagina('dashboard')}>
          📊 Dashboard
        </button>

        <button onClick={() => setPagina('escala')}>
          📅 Escala
        </button>

        <button onClick={() => setPagina('funcionarios')}>
          👥 Funcionários
        </button>

        <button onClick={() => setPagina('grupos')}>
          🧩 Grupos
        </button>

        {usuarioLogado === 'admin' && (
          <button onClick={() => setPagina('config')}>
            ⚙️ Configurações
          </button>
        )}

        <button className="sair" onClick={sair}>
          Sair
        </button>
      </div>

      <div className="conteudo">
        {pagina === 'dashboard' && (
          <>
            <h1 className="titulo">Dashboard</h1>

            <p className="sub">Sistema RH Premium 2026</p>

            <div className="cards">
              <div className="card azul">
                <p>Funcionários</p>
                <h2>{funcionarios.length}</h2>
              </div>

              <div className="card roxo">
                <p>Plantões no mês</p>
                <h2>{escala.length}</h2>
              </div>

              <div className="card verde">
                <p>Grupos</p>
                <h2>{grupos.length}</h2>
              </div>
            </div>
          </>
        )}

        {pagina === 'meusDias' && (
          <>
            <h1 className="titulo">Meus Dias</h1>

            <p className="sub">
              {usuarioLogado} — {mes} 2026
            </p>

            <div
              style={{
                display: 'flex',
                gap: '10px',
                flexWrap: 'wrap',
                marginTop: '20px',
                marginBottom: '20px',
              }}
            >
              {Object.keys(meses).map((mesNome) => (
                <button
                  key={mesNome}
                  onClick={() => setMes(mesNome)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '14px',
                    border: 'none',
                    background:
                      mes === mesNome
                        ? '#2563eb'
                        : 'rgba(255,255,255,0.1)',
                    color: 'white',
                    cursor: 'pointer',
                  }}
                >
                  {mesNome}
                </button>
              ))}
            </div>

            <div className="cards">
              {meusDias.map((item) => (
                <div className="card verde" key={item.dia}>
                  <p>Dia</p>
                  <h2>{item.dia}</h2>

                  <br />

                  <p>
                    Turno:{' '}
                    {item.manha.includes(usuarioLogado)
                      ? 'MANHÃ'
                      : 'NOITE'}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}

        {pagina === 'escala' && (
          <>
            <h1 className="titulo">Escala Operacional</h1>

            <p className="sub">
              {mes} 2026 — escala automática
            </p>

            <div
              style={{
                display: 'flex',
                gap: '10px',
                flexWrap: 'wrap',
                marginTop: '20px',
                marginBottom: '20px',
              }}
            >
              {Object.keys(meses).map((mesNome) => (
                <button
                  key={mesNome}
                  onClick={() => setMes(mesNome)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '14px',
                    border: 'none',
                    background:
                      mes === mesNome
                        ? '#2563eb'
                        : 'rgba(255,255,255,0.1)',
                    color: 'white',
                    cursor: 'pointer',
                  }}
                >
                  {mesNome}
                </button>
              ))}
            </div>

            <div className="cards">
              {escala.map((item) => (
                <div className="card azul" key={item.dia}>
                  <p>Dia</p>
                  <h2>{item.dia}</h2>

                  <br />

                  <p>🌅 MANHÃ</p>
                  <p>{item.manha}</p>

                  <br />

                  <p>🌙 NOITE</p>
                  <p>{item.noite}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {pagina === 'funcionarios' && (
          <>
            <h1 className="titulo">Funcionários</h1>

            <p className="sub">Equipe Operacional</p>

            <div className="cards">
              {funcionarios.map((nome) => (
                <div className="card roxo" key={nome}>
                  <p>Funcionário</p>

                  <h2 style={{ fontSize: '28px' }}>
                    {nome}
                  </h2>
                </div>
              ))}
            </div>
          </>
        )}

        {pagina === 'grupos' && (
          <>
            <h1 className="titulo">Grupos</h1>

            <p className="sub">Divisão das equipes</p>

            <div className="cards">
              {grupos.map((grupo) => (
                <div className="card verde" key={grupo.nome}>
                  <p>{grupo.nome}</p>

                  <h2 style={{ fontSize: '28px' }}>
                    {grupo.pessoas}
                  </h2>
                </div>
              ))}
            </div>
          </>
        )}

        {pagina === 'config' && (
          <>
            <h1 className="titulo">Configurações</h1>

            <div className="caixa">
              <p>🌙 Tema Escuro</p>
              <br />

              <p>🔔 Notificações</p>
              <br />

              <p>📱 Aplicativo Mobile</p>
              <br />

              <p>💾 Backup Online</p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}