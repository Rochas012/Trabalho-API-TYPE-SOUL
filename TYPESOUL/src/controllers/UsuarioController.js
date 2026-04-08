const Usuario = require('../models/Usuario');

class UsuarioController {
    static async create(req, res) {
        try {
            const { Name, Race, Level } = req.body;
            if ( Name || !Race || !Level) {
                return res.status(400).json({ message: "Dados inválidos." });
            }
            
            const UsuarioData = {
             Name,
                Race,
                Level
            };
            const newUsuario = await Usuario.create(UsuarioData);
            return res.status(201).json({ message: 'Usuario criada com sucesso', data: newUsuario });

        } catch (error) {
            return res.status(500).json({ message: 'Erro ao criar Usuario', error: error.message });
        }
    }

    static async getAll(req, res) {
        try {
            const Usuario = await Usuario.find();
            return res.status(200).json({ data: Usuario });
        } catch (error) {
            return res.status(500).json({ message: 'Erro ao encontrar Usuarios', error: error.message });
        }
    }

    static async getById(req, res) {
        try {
            const { id } = req.params;
            const Usuario = await Usuario.findById(id);
            if (!Usuario) {
                return res.status(404).json({ message: 'Usuario não encontrada' });
            }
            return res.status(200).json({ data: Usuario });
        } catch (error) {
            return res.status(500).json({ message: 'Erro ao encontrar Usuario', error: error.message });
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
                return res.status(404).json({ message: 'Usuario não encontrada' });
            }
            return res.status(200).json({ message: 'Usuario atualizada com sucesso', data: updatedUsuario });
        } catch (error) {
            return res.status(500).json({ message: 'Erro ao atualizar Usuario', error: error.message });
        }
    }

    static async delete(req, res) {
        try {
            const { id } = req.params;
            const deletedUsuario = await Usuario.findByIdAndDelete(id);
            if (!deletedUsuario) {
                return res.status(404).json({ message: 'Usuario não encontrada' });
            }
            return res.status(200).json({ message: 'Usuario deletada com sucesso' });
        } catch (error) {
            return res.status(500).json({ message: 'Erro ao deletar Usuario', error: error.message });
        }
    }
}

module.exports = UsuarioController;
