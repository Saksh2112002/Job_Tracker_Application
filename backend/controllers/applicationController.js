const applicationService =require("../services/applicationService");
const validationApplication = require("../validations/applicationValidation")


const getApplications = async (req, res) =>{

 try{
      
    const applications = await applicationService.getApplications();
     res.json(applications);
 }catch (error) {
         res.status(500).json({
            message: error.message
         });
 }
};

const getApplication = async (req,res) =>{
 try{
    const application = await applicationService.getApplicationById(
        req.params.id
    );
    if(!application) {
       return res.status(404).json({
           message: "Application not found"
       });
    }
    res.json(application);
 }catch (error) {
     
    res.status(500).json({
      message: error.message
    });
 }
};

const createApplication = async (req, res) =>{
    try{
      const error = validationApplication(req.body);

      if (error) {
       return res.status(400).json({
          message: error
       });
      
    
}
    const application = await applicationService.createApplication(
         req.body
    );

        res.status(201).json(application);

} catch (error) {
    
    res.status(500).json({
       message: error.message
    });
}

};

const updateApplication = async (req, res) =>{
  
    try{

        const application = await applicationService.updateApplication(
            req.params.id,
            req.body
        );

    if (!application) {
       return res.status(404).json({
        message : "Application not found"
       });
    }
    res.json(application);
    } catch (error) {
      res.status(500).json({
       message: error.message
      });
    }
};

const deleteApplication = async (req,res)=>{
try{
     const application = await applicationService.deleteApplication(
        req.params.id
     );
    if(!application){
       return res.status(404).json({
        message: "Application not found"
       });
    }
     res.json({
        message: "Application deleted successfully"
     });
} catch (error){
 res.status(500).json({
       message: error.message
 });
}
};
 
module.exports = {
    getApplications,
    getApplication,
    createApplication,
    updateApplication,
    deleteApplication
};

