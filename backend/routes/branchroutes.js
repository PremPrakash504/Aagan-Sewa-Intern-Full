import express from "express";
import { isLogin } from "../middlewares/login.js";
import { authorizeRoles } from "../middlewares/isAuth.js";
import {
  addBranch,
  addDistrict,
  addProvince,
  deleteBranch,
  deleteDistrict,
  getAllBranches,
  getAllDistricts,
  getAllPDB,
  getALLProvince,
  getBranchesByDistrict,
  updateBranch,
} from "../controller/branch.controller.js";
const branchRouter = express.Router();
branchRouter.post(
  "/add-province",
  isLogin,
  authorizeRoles("admin"),
  addProvince
);
branchRouter.get("/get-province", getALLProvince);
branchRouter.post(
  "/add-district",
  isLogin,
  authorizeRoles("admin"),
  addDistrict
);
branchRouter.get("/get-district", getAllDistricts);
branchRouter.get("/get-branches/:district_id",getBranchesByDistrict)
branchRouter.delete(
  "/delete-district/:district_id",
  isLogin,
  authorizeRoles("admin"),
  deleteDistrict
);
branchRouter.post("/add-branch", isLogin, authorizeRoles("admin"), addBranch);
branchRouter.get("/get-branch", getAllBranches);
branchRouter.delete(
  "/delete-branch/:branch_id",
  isLogin,
  authorizeRoles("admin"),
  deleteBranch
);
branchRouter.patch(
  "/update-branch/:id",
  isLogin,
  authorizeRoles("admin"),
  updateBranch
);
branchRouter.get("/pdb", getAllPDB);
export default branchRouter;
