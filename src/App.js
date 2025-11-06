import React, { useState } from 'react';
import TransferList from './components/TransferList';

function App() {
  const [refreshFlag, setRefreshFlag] = useState(false);

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>🚘 ExecTransfer - Sistema Web</h1>
          <p className="subtitle">Gerenciamento de transfers executivos</p>
        </div>
        <button className="button" onClick={() => setRefreshFlag(!refreshFlag)}>Atualizar</button>
      </header>
      <TransferList refreshFlag={refreshFlag} />
      <footer className="footer">
        <p>© 2025 ExecTransfer. Desenvolvido para ambiente de demonstração.</p>
      </footer>
    </div>
  );
}

export default App;
