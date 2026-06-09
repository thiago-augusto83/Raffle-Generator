import { useState } from "react";
import style from "./App.module.css";
import { Form } from "./components/Form";
import { Modal } from "./components/Modal";
import { TicketPreview } from "./components/TicketPreview";
import { PrintPage } from "./components/PrintPage";

const App = () => {
  const [tickets, setTickets] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPrintMode, setIsPrintMode] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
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

    if (
      !formData.title ||
      !formData.prize ||
      !formData.drawDate ||
      !formData.price ||
      !formData.quantity
    ) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }

    // PARA O FUTURO
    //     const requiredFields = [
    //   formData.title,
    //   formData.prize,
    //   formData.drawDate,
    //   formData.price,
    //   formData.quantity,
    // ];

    // const hasEmptyField = requiredFields.some(
    //   (field) => !field
    // );

    // if (hasEmptyField) {
    //   alert("Preencha todos os campos obrigatórios.");
    //   return;
    // }

    const quantity = Number(formData.quantity);
    const generatedTickets = generateTickets(quantity);

    setTickets(generatedTickets);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleGeneratePdf = () => {
    setIsPrintMode(true);
    console.log("Generate PDF");
  };

  const handleClosePrintPage = () => {
    setIsPrintMode(false);
  };

  if (isPrintMode) {
    return (
      <PrintPage
        formData={formData}
        tickets={tickets}
        onBack={handleClosePrintPage}
      />
    );
  }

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
        <Modal onClose={handleCloseModal} onGeneratePdf={handleGeneratePdf}>
          {/* raffleNumber={tickets[0]?.number} */}
          {/* Peque o primeiro número do array de tickets e passe para o componente TicketPreview */}
          {/* Optional chaining: se existir um ticket na posição 0, retorna o number.
          Caso contrário retorna undefined. */}
          <TicketPreview
            formData={formData}
            raffleNumber={tickets[0]?.number}
          />
        </Modal>
      )}
    </main>
  );
};

export { App };
