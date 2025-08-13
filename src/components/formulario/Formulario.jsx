import { useState } from "react";
import Botao from "../Botao/Botao";


import './formulario.css'

function Formulario() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
  
    const handleSubmit = (e) => {
      e.preventDefault();
      alert(`Email: ${email} | Senha: ${senha}`);
    };
  
    return (
      <form className="form" onSubmit={handleSubmit}>
        <h1>Login</h1>
        <input
          type="email"
          placeholder="Digite seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Digite sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />
        <Botao />
      </form>
    );
  };

  export default Formulario;