import { TicketPreview } from "../TicketPreview";
import style from "./PrintPage.module.css";

const PrintPage = ({ formData, tickets, onBack }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={style.a4Page}>
      {tickets.slice(0, 8).map((ticket) => (
        <TicketPreview
          key={ticket.number}
          formData={formData}
          raffleNumber={ticket.number}
        />
      ))}

      <div className={style.buttonsContainer}>
        <button className={style.btnOnBack} onClick={onBack}>
          Voltar
        </button>
        <button className={style.btnOnPrint} onClick={handlePrint}>
          Imprimir
        </button>
      </div>
    </div>
  );
};

export { PrintPage };
