import style from "../TicketPreview/TicketPreview.module.css";

const TicketPreview = ({ formData, raffleNumber }) => {
  return (
    <>
      {/* Box que vai conter todas as informações do bilhete */}
      <div className={style.ticketBox}>
        {/* Box lateral que vai conter o canhoto do bilhete */}
        <div className={style.leftSide}>
          <p className={style.number}>{raffleNumber}</p>{" "}
          <p className={style.name}>Nome: _________________</p>{" "}
          <p className={style.fone}>Contato: (__)_____ - _____</p>
        </div>

        {/* Box que vai conter os dados do form */}
        <div className={style.rightSide}>
          <header className={style.header}>
            <div className={style.titleSubtitle}>
              <p className={style.title}>{formData.title}</p>
              <p className={style.subtitle}>{formData.subtitle}</p>
            </div>

            <div className={style.numberBox}>
              <p className={style.number}>{raffleNumber}</p>
            </div>
          </header>

          <section className={style.section}>
            <p className={style.description}>{formData.description}</p>{" "}
            <p className={style.prize}>Prêmio: {formData.prize}</p>
          </section>

          <footer className={style.footer}>
            <p className={style.drawDate}>Sorteio: {formData.drawDate}</p>
            <p className={style.price}>R${formData.price}</p>
          </footer>
        </div>
      </div>
    </>
  );
};

export { TicketPreview };
