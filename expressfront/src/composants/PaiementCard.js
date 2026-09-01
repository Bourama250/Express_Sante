import React, { useState } from "react";

const PaiementCard = ({ amount = 0 }) => {
  const [paymentInfo, setPaymentInfo] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setPaymentInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="w-full max-w-md rounded-2xl bg-slate-900 p-5 text-white shadow-lg ring-1 ring-slate-800">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">
          Paiement
        </p>
        <h3 className="mt-1 text-xl font-bold">Carte de paiement</h3>
      </div>

      <div className="mb-4 rounded-xl bg-slate-800 p-4">
        <span className="text-sm text-slate-300">Montant</span>
        <p className="text-2xl font-semibold">{amount} FCFA</p>
      </div>

      <div className="space-y-3">
        <input
          type="text"
          name="cardName"
          value={paymentInfo.cardName}
          onChange={handleInputChange}
          placeholder="Nom du titulaire"
          className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-400"
        />

        <input
          type="text"
          name="cardNumber"
          value={paymentInfo.cardNumber}
          onChange={handleInputChange}
          placeholder="Numéro de carte"
          className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-400"
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            name="expiry"
            value={paymentInfo.expiry}
            onChange={handleInputChange}
            placeholder="MM/AA"
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-400"
          />

          <input
            type="password"
            name="cvv"
            value={paymentInfo.cvv}
            onChange={handleInputChange}
            placeholder="CVV"
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-400"
          />
        </div>
      </div>

      <button
        type="button"
        className="mt-4 w-full rounded-lg bg-emerald-500 px-4 py-2 font-semibold text-slate-900 transition hover:bg-emerald-400"
      >
        Payer maintenant
      </button>
    </div>
  );
};

export default PaiementCard;
