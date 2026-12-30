import Project from "../models/Project.js";

export const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find();
        res.status(200).json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) {
            return res.status(404).json({ message: "Projet introuvable" });
        }
        res.status(200).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createProject = async (req, res) => {
    try {
        const {name, description} = req.body;
        if (!name || !description) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const project = new Project({name, description});
        await project.save();
        res.status(201).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!project) {
            return res.status(404).json({ message: "Project introuvable" });
        }
        res.status(200).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.id);
        if (!project) {
            return res.status(404).json({ message: "Projet introuvable" });
        }
        res.status(200).json({ message: "Project supprimé avec succès" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const uploadProjectImage = async(req, res) => {
    try {
        const { id } = req.params;

        if (!req.file) {
            return res.status(400).json({ message: "Aucune image reçue"});
        }

        const project = await Project.findById(id);
        if(!project) {
            return res.status(404).json({ message: "Projet introuvable"})
        }

        project.picture = `/uploads/${req.file.filename}`;

        await project.save();

        return res.status(200).json({ message: "Image ajoutée au projet avec succès", project})

    } catch (error) {
        console.error(error);

        res.status(500).json({ message: "Erreur lors de l'upload"});
    }
};