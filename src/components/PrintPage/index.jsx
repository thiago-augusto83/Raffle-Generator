import { TicketPreview } from "../TicketPreview";
import style from "./PrintPage.module.css";

const PrintPage = ({ formData, tickets, onBack }) => {
  const handlePrint = () => {
    window.print();
  };

  // Agrupa os tickets em páginas de 8
  const pages = [];
  for (let i = 0; i < tickets.length; i += 8) {
    pages.push(tickets.slice(i, i + 8));
  }

  return (
    <div className={style.container}>
      <div className={style.buttonsContainer}>
        <button className={style.btnOnBack} onClick={onBack}>
          Voltar
        </button>
        <button className={style.btnOnPrint} onClick={handlePrint}>
          Imprimir
        </button>
      </div>

      {pages.map((pageTickets, pageIndex) => (
        <div key={pageIndex} className={style.a4Page}>
          {pageTickets.map((ticket) => (
            <TicketPreview
              key={ticket.number}
              formData={formData}
              raffleNumber={ticket.number}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export { PrintPage };
