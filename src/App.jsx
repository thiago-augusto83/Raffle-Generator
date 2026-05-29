import { useState } from "react";
import style from "./App.module.css";
import { Form } from "./components/Form";
import { Modal } from "./components/Modal";
import { TicketPreview } from "./components/TicketPreview";

const App = () => {
  const [tickets, setTickets] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    description: "",
    prize: "",
    drawDate: "",
    price: "",
    quantity: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generateTickets = (quantity) => {
    const generatedTickets = [];

    for (let i = 1; i <= quantity; i++) {
      generatedTickets.push({
        number: String(i).padStart(4, "0"),
      });
    }

    return generatedTickets;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const quantity = Number(formData.quantity);
    const generatedTickets = generateTickets(quantity);

    setTickets(generatedTickets);
    setIsModalOpen(true);
  };

  return (
    <main className={style.mainContainer}>
      <header className={style.mainHeader}>
        <h1 className={style.title}>Gerador de Rifas</h1>

        <p className={style.description}>
          Preencha os dados e gere seu PDF pronto para imprimir
        </p>
      </header>

      <Form
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
      />

      {isModalOpen && (
        <Modal>
          <TicketPreview formData={formData} raffleNumber="0001" />
        </Modal>
      )}
    </main>
  );
};

export { App };
