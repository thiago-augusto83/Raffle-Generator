import style from "./Form.module.css";

const Form = ({ formData, handleChange, handleSubmit }) => {
  return (
    <form className={style.form} onSubmit={handleSubmit}>
      {/* ── DADOS DO EVENTO ── */}
      <div className={style.section}>
        <div className={style.sectionHeader}>
          <span>DADOS DO EVENTO</span>
        </div>

        <label htmlFor="title">Título da Rifa:</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Ex: Rifa Beneficente Escola Primavera."
        />

        <label htmlFor="subtitle">Subtitulo:</label>
        <input
          type="text"
          id="subtitle"
          name="subtitle"
          value={formData.subtitle}
          onChange={handleChange}
          placeholder="Ex: Em prol da reforma da quadra."
        />

        <label htmlFor="description">Descrição da ação / evento:</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Descreva a causa, evento ou destino dos recursos arrecadados..."
        ></textarea>

        <label htmlFor="prize">Prêmio(s):</label>
        <input
          type="text"
          id="prize"
          name="prize"
          value={formData.prize}
          onChange={handleChange}
          placeholder="Ex: Smartphone, Cesta Básica, Tablet..."
        />
      </div>

      {/* ── PRÊMIO E SORTEIO ── */}
      <div className={style.section}>
        <div className={style.sectionHeader}>
          <span>PRÊMIO E SORTEIO</span>
        </div>

        <div className={style.row3}>
          <div className={style.field}>
            <label htmlFor="drawDate">Data do Sorteio:</label>
            <input
              type="date"
              name="drawDate"
              value={formData.drawDate}
              onChange={handleChange}
              id="drawDate"
            />
          </div>

          <div className={style.field}>
            <label htmlFor="price">Valor da Rifa:</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              id="price"
              placeholder="R$0,00"
            />
          </div>

          <div className={style.field}>
            <label htmlFor="quantity">Número de Rifas:</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              id="quantity"
              placeholder="Ex: 100"
            />
          </div>
        </div>
      </div>

      {/* BOTÃO SUBMIT */}
      <div className={style.section}>
        <button className={style.btnSubmit} type="submit">
          Visualizar Rifa
        </button>
      </div>
    </form>
  );
};

export { Form };
