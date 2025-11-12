import express from "express";
import dotenv from "dotenv";
import { pool } from "./db";
import { NotificacaoModel } from "./models/Notificacao";
import { LeituraMensagemModel } from "./models/LeituraMensagem";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());


app.post("/notificacoes", async (req, res) => {
  try {
    const notif = new NotificacaoModel(req.body);
    const query = `
      INSERT INTO notificacoes
      (id_notificacao, id_usuario, id_mensagem, tipo_notificacao, status)
      VALUES ($1,$2,$3,$4,$5)
      RETURNING *;
    `;
    const values = [
      notif.id_notificacao,
      notif.id_usuario,
      notif.id_mensagem,
      notif.tipo_notificacao,
      notif.status,
    ];
    const result = await pool.query(query, values);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});


app.get("/notificacoes", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM notificacoes");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});


app.put("/notificacoes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const result = await pool.query(
      "UPDATE notificacoes SET status=$1 WHERE id_notificacao=$2 RETURNING *",
      [status, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});


app.delete("/notificacoes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "DELETE FROM notificacoes WHERE id_notificacao=$1 RETURNING *",
      [id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});


app.post("/leituras", async (req, res) => {
  try {
    const leitura = new LeituraMensagemModel(req.body);
    const query = `
      INSERT INTO leitura_mensagem
      (id_leitura, id_mensagem, id_usuario)
      VALUES ($1,$2,$3)
      RETURNING *;
    `;
    const values = [
      leitura.id_leitura,
      leitura.id_mensagem,
      leitura.id_usuario,
    ];
    const result = await pool.query(query, values);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});


app.get("/leituras", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM leitura_mensagem");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});


app.put("/leituras/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { data_hora_leitura } = req.body;
    const result = await pool.query(
      "UPDATE leitura_mensagem SET data_hora_leitura=$1 WHERE id_leitura=$2 RETURNING *",
      [data_hora_leitura, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});


app.delete("/leituras/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "DELETE FROM leitura_mensagem WHERE id_leitura=$1 RETURNING *",
      [id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));

