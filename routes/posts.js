const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET - Obtener todos los posts con información del autor
router.get('/', (req, res) => {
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
        ORDER BY posts.fecha_creacion DESC
    `;
    
    db.query(query, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        
        // Formatear la respuesta para incluir el objeto autor
        const posts = results.map(post => ({
            id: post.id,
            titulo: post.titulo,
            descripcion: post.descripcion,
            fecha_creacion: post.fecha_creacion,
            categoria: post.categoria,
            autor: {
                id: post.autor_id,
                nombre: post.autor_nombre,
                email: post.autor_email,
                imagen: post.autor_imagen
            }
        }));
        
        res.json(posts);
    });
});

// GET - Obtener un post por ID con información del autor
router.get('/:id', (req, res) => {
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
        WHERE posts.id = ?
    `;
    
    db.query(query, [req.params.id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        
        if (results.length === 0) {
            return res.status(404).json({ error: 'Post no encontrado' });
        }
        
        const post = results[0];
        res.json({
            id: post.id,
            titulo: post.titulo,
            descripcion: post.descripcion,
            fecha_creacion: post.fecha_creacion,
            categoria: post.categoria,
            autor: {
                id: post.autor_id,
                nombre: post.autor_nombre,
                email: post.autor_email,
                imagen: post.autor_imagen
            }
        });
    });
});

// POST - Crear un nuevo post
router.post('/', (req, res) => {
    const { titulo, descripcion, categoria, author_id } = req.body;
    
    if (!titulo || !descripcion || !categoria || !author_id) {
        return res.status(400).json({ error: 'Todos los campos son requeridos' });
    }
    
    const query = 'INSERT INTO posts (titulo, descripcion, categoria, author_id) VALUES (?, ?, ?, ?)';
    
    db.query(query, [titulo, descripcion, categoria, author_id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        
        res.status(201).json({
            message: 'Post creado exitosamente',
            id: result.insertId
        });
    });
});

module.exports = router;
