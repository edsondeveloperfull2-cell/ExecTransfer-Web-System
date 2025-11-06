import React, { useEffect, useState } from 'react';

function NewTransferForm({ onCreated }) {
  const [form, setForm] = useState({ cliente: '', origem: '', destino: '', motorista: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const novoTransfer = { ...form, id: Date.now(), status: 'Agendado' };

    fetch('http://localhost:3001/api/transfers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(novoTransfer),
    }).then(() => {
      setForm({ cliente: '', origem: '', destino: '', motorista: '' });
      onCreated();
    }).catch(() => alert('Erro ao criar transfer.'));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input className="input" name="cliente" placeholder="Cliente" value={form.cliente} onChange={handleChange} required />
      <input className="input" name="origem" placeholder="Origem" value={form.origem} onChange={handleChange} required />
      <input className="input" name="destino" placeholder="Destino" value={form.destino} onChange={handleChange} required />
      <input className="input" name="motorista" placeholder="Motorista" value={form.motorista} onChange={handleChange} required />
      <button className="button" type="submit">Cadastrar Transfer</button>
    </form>
  );
}

export default function TransferList({ refreshFlag }) {
  const [transfers, setTransfers] = useState([]);

  const carregarTransfers = () => {
    fetch('http://localhost:3001/api/transfers')
      .then(res => res.json())
      .then(setTransfers)
      .catch(() => alert('Erro ao carregar transfers.'));
  };

  useEffect(() => {
    carregarTransfers();
  }, [refreshFlag]);

  return (
    <div>
      <NewTransferForm onCreated={carregarTransfers} />
      <h3>Lista de Transfers</h3>
      {transfers.map(t => (
        <div key={t.id} className="card">
          <strong>{t.cliente}</strong> — {t.origem} → {t.destino} <br />
          <small>Motorista: {t.motorista} | Status: {t.status}</small>
        </div>
      ))}
    </div>
  );
}
