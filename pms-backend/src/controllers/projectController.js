import Project from "../models/projectsModel.js";
import Resource from "../models/resourceModel.js";
import { successResponse, errorResponse } from "../utils/response.js";

export const createProject = async (req, res) => {
  console.log("✌️req --->", req);
  try {
    const { name, startDate, endDate, budget, allocatedBudget, resources } =
      req.body;

    const conflict = await Project.findOne({
      $or: [
        {
          startDate: { $lte: new Date(endDate) },
          endDate: { $gte: new Date(startDate) },
        },
      ],
    });
    if (conflict) {
      return errorResponse(
        res,
        400,
        "Project schedule conflicts with an existing project."
      );
    }

    if (allocatedBudget > budget) {
      return errorResponse(res, 400, "Allocated budget exceeds total budget.");
    }

    const project = await Project.create({
      name,
      startDate,
      endDate,
      budget,
      allocatedBudget,
      resources,
    });

    return successResponse(
      res,
      "All projects fetched successfully",
      201,
      project
    );
  } catch (err) {
    return errorResponse(res, 500, err.message);
  }
};

export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().populate("resources");
    // console.log("✌️projects --->", projects);
    return successResponse(
      res,
      "All projects fetched successfully",
      200,
      projects
    );
  } catch (err) {
    return errorResponse(res, 500, err.message);
  }
};

export const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("✌️id --->", id);
    const { name, startDate, endDate, budget, allocatedBudget, resources } =
      req.body;

    const conflict = await Project.findOne({
      _id: { $ne: id },
      startDate: { $lte: new Date(endDate) },
      endDate: { $gte: new Date(startDate) },
    });

    if (conflict) {
      return errorResponse(
        res,
        400,
        "Project schedule conflicts with an existing project."
      );
    }

    if (allocatedBudget > budget) {
      return errorResponse(res, 400, "Allocated budget exceeds total budget.");
    }

    const updated = await Project.findByIdAndUpdate(
      id,
      {
        name,
        startDate,
        endDate,
        budget,
        allocatedBudget,
        resources,
      },
      { new: true }
    );

    if (!updated) {
      return errorResponse(res, 404, "Project not found.");
    }

    return successResponse(res, "Project updated successfully.", 200, updated);
  } catch (err) {
    return errorResponse(res, 500, err.message);
  }
};

export const deleteProject = async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  try {
    console.log("✌️req.params.id --->", req.params.id);
    return successResponse(res, "Project deleted successfully.", 200);
  } catch (err) {
    return errorResponse(res, 500, err.message);
  }
};
