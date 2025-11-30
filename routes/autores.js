const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET - Obtener todos los autores
router.get('/', (req, res) => {
    const query = 'SELECT * FROM authors ORDER BY nombre';
    
    db.query(query, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

// GET - Obtener un autor por ID
router.get('/:id', (req, res) => {
    const query = 'SELECT * FROM authors WHERE id = ?';
    
    db.query(query, [req.params.id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        
        if (results.length === 0) {
            return res.status(404).json({ error: 'Autor no encontrado' });
        }
        
        res.json(results[0]);
    });
});

// POST - Crear un nuevo autor
router.post('/', (req, res) => {
    const { nombre, email, imagen } = req.body;
    
    if (!nombre || !email) {
        return res.status(400).json({ error: 'Nombre y email son requeridos' });
    }
    
    const query = 'INSERT INTO authors (nombre, email, imagen) VALUES (?, ?, ?)';
    
    db.query(query, [nombre, email, imagen || null], (err, result) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'El email ya está registrado' });
            }
            return res.status(500).json({ error: err.message });
        }
        
        res.status(201).json({
            message: 'Autor creado exitosamente',
            id: result.insertId
        });
    });
});

// GET - Obtener todos los posts de un autor específico
router.get('/:id/posts', (req, res) => {
    const query = `
        SELECT 
            posts.id,
            posts.titulo,
            posts.descripcion,
            posts.fecha_creacion,
            posts.categoria,
            authors.id as autor_id,
            authors.nombre as autor_nombre,
            authors.email as autor_email,
            authors.imagen as autor_imagen
        FROM posts
        INNER JOIN authors ON posts.author_id = authors.id
        WHERE authors.id = ?
        ORDER BY posts.fecha_creacion DESC
    `;
    
    db.query(query, [req.params.id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        
        if (results.length === 0) {
            // Verificar si el autor existe
            const checkAutor = 'SELECT * FROM authors WHERE id = ?';
            db.query(checkAutor, [req.params.id], (err, autorResults) => {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }
                
                if (autorResults.length === 0) {
                    return res.status(404).json({ error: 'Autor no encontrado' });
                }
                
                return res.json({
                    autor: autorResults[0],
                    posts: []
                });
            });
            return;
        }
        
        // Formatear la respuesta
        const autor = {
            id: results[0].autor_id,
            nombre: results[0].autor_nombre,
            email: results[0].autor_email,
            imagen: results[0].autor_imagen
        };
        
        const posts = results.map(post => ({
            id: post.id,
            titulo: post.titulo,
            descripcion: post.descripcion,
            fecha_creacion: post.fecha_creacion,
            categoria: post.categoria
        }));
        
        res.json({
            autor: autor,
            posts: posts
        });
    });
});

module.exports = router;
