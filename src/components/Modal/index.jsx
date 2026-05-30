import style from "../Modal/Modal.module.css";

const Modal = ({ children, onClose, onGeneratePdf }) => {
  return (
    <>
      <div className={style.overlay}>
        <div className={style.modal}>
          {children}
          {/* Box que vai conter os botões */}
          <div className={style.buttonsBox}>
            <button onClick={onGeneratePdf} className={style.buttonPDF}>
              Gerar PDF
            </button>
            <button onClick={onClose} className={style.buttonReturn}>
              Voltar
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export { Modal };
