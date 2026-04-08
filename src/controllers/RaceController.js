const Race = require('../models/Race');

class RaceController {

    static async create(req, res) {
        try {
            const { Clan, Race, Grade, Mode } = req.body;

            if (!Clan || !Race || !Grade || !Mode) {
                return res.status(400).json({ 
                    message: "Clan, Race, Grade e Mode são obrigatórios." 
                });
            }

            const newRace = await Race.create({ Clan, Race, Grade, Mode });

            return res.status(201).json({ 
                message: 'Raça criada com sucesso', 
                data: newRace 
            });

        } catch (error) {
            return res.status(500).json({ 
                message: 'Erro ao criar Raça', 
                error: error.message 
            });
        }
    }

    static async getAll(req, res) {
        try {
            const races = await Race.find({ active: true });
            return res.status(200).json({ data: races });
        } catch (error) {
            return res.status(500).json({ 
                message: 'Erro ao buscar Raças', 
                error: error.message 
            });
        }
    }

    static async getById(req, res) {
        try {
            const { id } = req.params;
            const race = await Race.findOne({ _id: id, active: true });

            if (!race) {
                return res.status(404).json({ message: 'Raça não encontrada ou inativa' });
            }

            return res.status(200).json({ data: race });
        } catch (error) {
            return res.status(500).json({ 
                message: 'Erro ao buscar Raça', 
                error: error.message 
            });
        }
    }

    static async update(req, res) {
        try {
            const { id } = req.params;
            const { Clan, Race, Grade, Mode } = req.body;

            const updatedRace = await Race.findOneAndUpdate(
                { _id: id, active: true },
                { Clan, Race, Grade, Mode },
                { new: true }
            );

            if (!updatedRace) {
                return res.status(404).json({ message: 'Raça não encontrada ou inativa' });
            }

            return res.status(200).json({ 
                message: 'Raça atualizada com sucesso', 
                data: updatedRace 
            });
        } catch (error) {
            return res.status(500).json({ 
                message: 'Erro ao atualizar Raça', 
                error: error.message 
            });
        }
    }

  
    static async inactivate(req, res) {
        try {
            const { id } = req.params;

            const race = await Race.findOneAndUpdate(
                { _id: id, active: true },
                { active: false },
                { new: true }
            );

            if (!race) {
                return res.status(404).json({ message: 'Raça não encontrada ou já inativa' });
            }

            return res.status(200).json({ 
                message: 'Raça inativada com sucesso' 
            });
        } catch (error) {
            return res.status(500).json({ 
                message: 'Erro ao inativar Raça', 
                error: error.message 
            });
        }
    }
}

module.exports = RaceController;