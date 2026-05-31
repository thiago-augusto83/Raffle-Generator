import style from "../TicketPreview/TicketPreview.module.css";

const TicketPreview = ({ formData, raffleNumber }) => {
  // FormatPrice - Formata o valor do input price
  const formatPrice = (value) => {
    if (!value) return "";

    // Remove tudo que não é número ou vírgula/ponto
    const cleaned = String(value).replace(/[^\d.,]/g, "");

    // Troca vírgula por ponto para o parseFloat funcionar
    const normalized = cleaned.replace(",", ".");

    const number = parseFloat(normalized);

    if (isNaN(number)) return "";

    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(number);
  };

  const formattedDate = formData.drawDate
    ? new Date(formData.drawDate).toLocaleDateString("pt-BR")
    : "";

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
              {/* Se existir um subtitle, retorna o subtitle. Caso contrário retorna undefined. */}
              {/* Se não tiver subtitle, não mostra nada */}
              {/* Se existir um subtitle, mostra o <p> com o subtitle */}
              {formData.subtitle && (
                <p className={style.subtitle}>{formData.subtitle}</p>
              )}
            </div>

            <div className={style.numberBox}>
              <p className={style.number}>{raffleNumber}</p>
            </div>
          </header>

          <section className={style.section}>
            {/* Se existir uma descrição, retorna a descrição. Caso contrário retorna undefined. */}
            {/* Se não tiver descrição, não mostra nada */}
            {/* Se existir uma descrição, mostra o <p> com a descrição */}
            <p className={style.description}>
              {formData.description ||
                "Nenhuma informação complementar informada."}
            </p>
            <p className={style.prize}>Prêmio: {formData.prize}</p>
          </section>

          <footer className={style.footer}>
            <p className={style.drawDate}>Sorteio: {formattedDate}</p>
            <p className={style.price}>{formatPrice(formData.price)}</p>
          </footer>
        </div>
      </div>
    </>
  );
};

export { TicketPreview };
