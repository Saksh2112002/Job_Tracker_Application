const validateApplication = (data) => {

    if (!data.company) {
        return "Company name is required";
    }

    if (!data.position) {
        return "Job position is required";
    }

    if (!data.status) {
        return "Status is required";
    }

    return null;
};

module.exports = validateApplication;