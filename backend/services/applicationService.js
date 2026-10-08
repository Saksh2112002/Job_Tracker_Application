const Application = require("../models/Application");

const getApplications = async () => {
    return await Application.find().sort({
        createAt: -1
    });
};

const getApplicationById = async (id) =>{
 return await Application.findById(id);
};

const createApplication = async (data) => {
   return await Application.create(data);
};

const updateApplication = async (id, data) =>{
    return await Application.findByIdAndUpdate(
        id,
        data,
        {new: true}
    );
};

const deleteApplication = async (id) => {
    return await Application.findByIdAndDelete(id);
};

module.exports = {
    getApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication
};

