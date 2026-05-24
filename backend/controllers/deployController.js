import Deployment from "../models/Deployment.js";
import { deployQueue } from "../queue/deployQueue.js";


// CREATE DEPLOYMENT
export const createDeployment = async (req, res) => {
  try {

    const { clientName, domain, image } = req.body;

    const deployment = await Deployment.create({
      clientName,
      domain,
      image,
      status: "pending",
    });

    await deployQueue.add("deploy-job", {
      deploymentId: deployment._id,
    });

    res.status(200).json({
      success: true,
      message: "Deployment started",
      deployment,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};



// GET DEPLOYMENT STATUS
export const getDeploymentStatus = async (req, res) => {
  try {

    const deployment = await Deployment.findById(req.params.id);

    if (!deployment) {
      return res.status(404).json({
        success: false,
        message: "Deployment not found",
      });
    }

    res.status(200).json({
      success: true,
      deployment,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};