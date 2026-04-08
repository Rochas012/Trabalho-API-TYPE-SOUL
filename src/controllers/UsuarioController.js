const Usuario = require('../models/Usuario');

class UsuarioController {

    static async create(req, res) {
        try {
            const { Name, Race, Level } = req.body;
            
            if (!Name || !Race || !Level) {
                return res.status(400).json({ message: "Dados inválidos." });
            }
            
            const UsuarioData = {
                Name,
                Race,
                Level
            };
            
            const newUsuario = await Usuario.create(UsuarioData);
            
            return res.status(201).json({ 
                message: 'Usuario criado com sucesso', 
                data: newUsuario 
            });

        } catch (error) {
            return res.status(500).json({ 
                message: 'Erro ao criar Usuario', 
                error: error.message 
            });
        }
    }

    static async getAll(req, res) {
        try {
            const usuarios = await Usuario.find();
            return res.status(200).json({ data: usuarios });
        } catch (error) {
            return res.status(500).json({ 
                message: 'Erro ao encontrar Usuarios', 
                error: error.message 
            });
        }
    }

    static async getById(req, res) {
        try {
            const { id } = req.params;
            const usuario = await Usuario.findById(id);
            
            if (!usuario) {
                return res.status(404).json({ message: 'Usuario não encontrado' });
            }
            
            return res.status(200).json({ data: usuario });
        } catch (error) {
            return res.status(500).json({ 
                message: 'Erro ao encontrar Usuario', 
                error: error.message 
            });
        }
    }

    static async update(req, res) {
        try {
            const { id } = req.params;
            const { Name, Race, Level } = req.body;
            
            const updatedData = {
                Name,
                Race,
                Level
            };
            
            const updatedUsuario = await Usuario.findByIdAndUpdate(id, updatedData, { new: true });
            
            if (!updatedUsuario) {
                return res.status(404).json({ message: 'Usuario não encontrado' });
            }
            
            return res.status(200).json({ 
                message: 'Usuario atualizado com sucesso', 
                data: updatedUsuario 
            });
        } catch (error) {
            return res.status(500).json({ 
                message: 'Erro ao atualizar Usuario', 
                error: error.message 
            });
        }
    }

    static async delete(req, res) {
        try {
            const { id } = req.params;
            const deletedUsuario = await Usuario.findByIdAndDelete(id);
            
            if (!deletedUsuario) {
                return res.status(404).json({ message: 'Usuario não encontrado' });
            }
            
            return res.status(200).json({ 
                message: 'Usuario deletado com sucesso' 
            });
        } catch (error) {
            return res.status(500).json({ 
                message: 'Erro ao deletar Usuario', 
                error: error.message 
            });
        }
    }
}

module.exports = UsuarioController;