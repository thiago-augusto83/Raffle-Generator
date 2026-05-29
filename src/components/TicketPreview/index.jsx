import style from "../TicketPreview/TicketPreview.module.css";

const TicketPreview = ({ formData, raffleNumber }) => {
  return (
    <>
      <div className={style.previewBox}>
        <div className={style.receiptContainer}>
          <p className={style.number}>{raffleNumber}</p>
          <p className={style.name}>Thiago Gomes da Silva</p>
        </div>

        <div className={style.previewContainer}>
          <h1 className={style.title}>{formData.title}</h1>
          <p className={style.subtitle}>{formData.subtitle}</p>
          <p className={style.description}>{formData.description}</p>
          <p className={style.prize}>{formData.prize}</p>
          <p className={style.drawDate}>{formData.drawDate}</p>
          <p className={style.price}>{formData.price}</p>

          {/* <p className={style.quantity}>{formData.quantity}</p> */}
        </div>
      </div>
    </>
  );
};

export { TicketPreview };
