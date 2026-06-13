/**
 * server.js — API REST do portfólio com MySQL
 *
 *  Instale as dependências:
 *    npm install express cors mysql2
 *
 *  Configure suas credenciais abaixo (ou use variáveis de ambiente).
 *
 *  Depois rode:
 *    node server.js
 */

const express  = require('express');
const cors     = require('cors');
const mysql    = require('mysql2/promise');

const app  = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.'));   // serve index.html, style.css, scripts.js

// ═══════════════════════════════════════════════════════════
//  Conexão com o banco
// ═══════════════════════════════════════════════════════════
const pool = mysql.createPool({
    host:     process.env.DB_HOST     || 'localhost',
    user:     process.env.DB_USER     || 'root',       // seu usuário MySQL
    password: process.env.DB_PASS     || 'sua_senha',  // sua senha MySQL
    database: process.env.DB_NAME     || 'portfolio_db',
    waitForConnections: true,
    connectionLimit:    10
});

// Testa a conexão ao iniciar
pool.getConnection()
    .then(conn => { conn.release(); console.log('✅  Conectado ao MySQL'); })
    .catch(err  => { console.error('❌  Erro ao conectar:', err.message); process.exit(1); });

// ═══════════════════════════════════════════════════════════
//  PERFIL
// ═══════════════════════════════════════════════════════════

app.get('/api/profile', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM profile WHERE id = 1');
        if (!rows.length) return res.status(404).json({ error: 'Perfil não encontrado.' });
        res.json(rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/profile', async (req, res) => {
    const { name, role, location, email, bio, github, linkedin } = req.body;
    try {
        await pool.query(
            'UPDATE profile SET name=?, role=?, location=?, email=?, bio=?, github=?, linkedin=? WHERE id=1',
            [name, role, location, email, bio, github, linkedin]
        );
        const [rows] = await pool.query('SELECT * FROM profile WHERE id = 1');
        res.json({ message: 'Perfil atualizado.', profile: rows[0] });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ═══════════════════════════════════════════════════════════
//  COMPETÊNCIAS TÉCNICAS (skills)
// ═══════════════════════════════════════════════════════════

app.get('/api/skills', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM skills ORDER BY id');
        res.json({ total: rows.length, skills: rows });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/skills', async (req, res) => {
    const { title, items } = req.body;
    if (!title || !items)
        return res.status(400).json({ error: 'Campos obrigatórios: title, items.' });
    try {
        const [result] = await pool.query(
            'INSERT INTO skills (title, items) VALUES (?, ?)', [title, items]
        );
        const [rows] = await pool.query('SELECT * FROM skills WHERE id = ?', [result.insertId]);
        res.status(201).json({ message: 'Competência adicionada.', skill: rows[0] });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/skills/:id', async (req, res) => {
    const { title, items } = req.body;
    try {
        await pool.query(
            'UPDATE skills SET title = COALESCE(?, title), items = COALESCE(?, items) WHERE id = ?',
            [title ?? null, items ?? null, req.params.id]
        );
        const [rows] = await pool.query('SELECT * FROM skills WHERE id = ?', [req.params.id]);
        if (!rows.length) return res.status(404).json({ error: 'Competência não encontrada.' });
        res.json({ message: 'Competência atualizada.', skill: rows[0] });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/skills/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM skills WHERE id = ?', [req.params.id]);
        if (!rows.length) return res.status(404).json({ error: 'Competência não encontrada.' });
        await pool.query('DELETE FROM skills WHERE id = ?', [req.params.id]);
        res.json({ message: 'Competência removida.', skill: rows[0] });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ═══════════════════════════════════════════════════════════
//  PROJETOS
// ═══════════════════════════════════════════════════════════

app.get('/api/projects', async (req, res) => {
    try {
        const { category } = req.query;
        let query  = 'SELECT * FROM projects';
        let params = [];
        if (category) { query += ' WHERE category = ?'; params = [category]; }
        query += ' ORDER BY id';
        const [rows] = await pool.query(query, params);
        res.json({ total: rows.length, projects: rows });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/projects/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM projects WHERE id = ?', [req.params.id]);
        if (!rows.length) return res.status(404).json({ error: 'Projeto não encontrado.' });
        res.json(rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/projects', async (req, res) => {
    const { title, description, category, tech, demo_url, github_url } = req.body;
    if (!title || !description || !category)
        return res.status(400).json({ error: 'Campos obrigatórios: title, description, category.' });
    try {
        const [result] = await pool.query(
            'INSERT INTO projects (title, description, category, tech, demo_url, github_url) VALUES (?,?,?,?,?,?)',
            [title, description, category, tech || null, demo_url || null, github_url || null]
        );
        const [rows] = await pool.query('SELECT * FROM projects WHERE id = ?', [result.insertId]);
        res.status(201).json({ message: 'Projeto criado.', project: rows[0] });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/projects/:id', async (req, res) => {
    const { title, description, category, tech, demo_url, github_url } = req.body;
    try {
        await pool.query(
            `UPDATE projects SET
               title       = COALESCE(?, title),
               description = COALESCE(?, description),
               category    = COALESCE(?, category),
               tech        = COALESCE(?, tech),
               demo_url    = COALESCE(?, demo_url),
               github_url  = COALESCE(?, github_url)
             WHERE id = ?`,
            [title, description, category, tech, demo_url, github_url, req.params.id]
        );
        const [rows] = await pool.query('SELECT * FROM projects WHERE id = ?', [req.params.id]);
        if (!rows.length) return res.status(404).json({ error: 'Projeto não encontrado.' });
        res.json({ message: 'Projeto atualizado.', project: rows[0] });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/projects/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM projects WHERE id = ?', [req.params.id]);
        if (!rows.length) return res.status(404).json({ error: 'Projeto não encontrado.' });
        await pool.query('DELETE FROM projects WHERE id = ?', [req.params.id]);
        res.json({ message: 'Projeto removido.', project: rows[0] });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ─── índice de rotas ──────────────────────────────────────
app.get('/api', (req, res) => {
    res.json({
        message: 'API REST — Portfólio Rodolfo F Venâncio',
        routes: {
            profile:  { 'GET /api/profile': 'Dados do desenvolvedor', 'PUT /api/profile': 'Atualiza perfil' },
            skills:   { 'GET /api/skills': 'Lista', 'POST /api/skills': 'Adiciona', 'PUT /api/skills/:id': 'Atualiza', 'DELETE /api/skills/:id': 'Remove' },
            projects: { 'GET /api/projects': 'Lista', 'POST /api/projects': 'Cria', 'PUT /api/projects/:id': 'Atualiza', 'DELETE /api/projects/:id': 'Remove' }
        }
    });
});

app.listen(PORT, () => {
    console.log(`\n🚀  Servidor rodando em http://localhost:${PORT}`);
    console.log(`📋  Rotas em http://localhost:${PORT}/api\n`);
});