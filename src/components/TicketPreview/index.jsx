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
          <p className={style.number}>{raffleNumber}</p>
          <p className={style.name}>Nome: ________________</p>
          <p className={style.fone}>Contato: (__)_____ - ____</p>
          <p className={style.endereco}>Endereço: _____________</p>
          <p>_______________________</p>
        </div>

        {/* Box que vai conter os dados do form */}
        <div className={style.rightSide}>
          <header className={style.header}>
            <p className={style.prize}>Prêmio: {formData.prize}</p>
          </header>

          <section className={style.section}>
            <div className={style.titleBox}>
              <p className={style.title}>{formData.title}</p>
            </div>
            {/* Box que vai conter o preço da rifa */}
            <div className={style.priceBox}>
              <p className={style.price}>
                Valor da rifa: {formatPrice(formData.price)}
              </p>
            </div>

            <div className={style.descriptionBox}>
              {/* Se existir uma descrição, retorna a descrição. Caso contrário retorna undefined. */}
              {/* Se não tiver descrição, não mostra nada */}
              {/* Se existir uma descrição, mostra o <p> com a descrição */}
              <p className={style.description}>
                {formData.description ||
                  "Nenhuma informação complementar informada."}
              </p>
            </div>
          </section>

          <footer className={style.footer}>
            <p className={style.drawDate}>Sorteio dia: {formattedDate}</p>
            <div className={style.numberBox}>
              <p className={style.number}>{raffleNumber}</p>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
};

export { TicketPreview };
