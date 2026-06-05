import style from "./PrintPage.module.css";

const PrintPage = ({ formData, tickets }) => {
  console.log("Form Data", formData);
  console.log("Tickets", tickets);

  return (
    <div className={style.a4Page}>
      <h1>Print Page</h1>
    </div>
  );
};

export { PrintPage };
