import style from "../Modal/Modal.module.css";

const Modal = ({ children }) => {
  return (
    <>
      <div className={style.overlay}>
        <div className={style.modal}>
            {children}
        </div>
      </div>
    </>
  );
};

export { Modal };
