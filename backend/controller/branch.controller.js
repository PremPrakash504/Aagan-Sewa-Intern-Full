import db from "../config/db.connect.js";
// add province
export const addProvince = async (req, res) => {
  const { province_name } = req.body;
  try {
    const [existingProvince] = await db.query(
      "SELECT province_name FROM province WHERE province_name = ?",
      [province_name]
    );

    if (existingProvince.length > 0) {
      return res.status(400).json({ mesaage: "Province already exists" });
    }
    await db.query("INSERT INTO province (province_name) VALUES(?)", [
      province_name,
    ]);
    res.status(201).json({
      message: "Province added successfully",
    });
  } catch (error) {
    console.log("Failed to add province", error);
  }
};
// get all province
export const getALLProvince = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT 
  p.province_id,
  p.province_name,
  GROUP_concat(d.district_name) as district_name
FROM province p
LEFT JOIN district d 
  ON p.province_id = d.province_id
GROUP BY 
  p.province_id,
  p.province_name;
`
    );
    res.status(200).json({
      message: "Successfully retrieved all provinces with districts",
      data: rows,
    });
  } catch (error) {
    console.error("Failed to get all data", error);
  }
};

// delete province
export const deleteProvince = async (req, res) => {
  const { id } = req.params;

  try {
    const [existingProvince] = await db.query(
      "SELECT province_id FROM province WHERE province_id = ?",
      [id]
    );

    if (existingProvince.length === 0) {
      return res.status(404).json({
        message: "Province does not exist",
      });
    }

    const [result] = await db.query(
      "DELETE FROM province WHERE province_id = ?",
      [id]
    );

    res.status(200).json({
      message: `Province deleted successfully with id ${id}`,
    });
  } catch (error) {
    console.error("Failed to delete province", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

// add district
export const addDistrict = async (req, res) => {
  try {
    const { district_name, province_id } = req.body;
    const [existingProvince] = await db.query(
      "SELECT* FROM province WHERE province_id=?",
      [province_id]
    );
    if (existingProvince.length === 0) {
      return res.status(400).json({ message: "Province doesnot exist" });
    }

    const [existingDistrict] = await db.query(
      "SELECT *FROM district WHERE district_name=?",
      [district_name]
    );
    if (existingDistrict.length > 0) {
      return res.status(400).json({ message: "District already exists" });
    }
    await db.query(
      "INSERT INTO district (district_name,province_id) VALUES(?,?)",
      [district_name, province_id]
    );
    res.status(201).json({
      message: "District added successfully",
    });
    console.log(req.body);
  } catch (error) {
    console.log(error);
  }
};
// get district
export const getAllDistricts = async (req, res) => {
  try {
    const [rows] = await db.query(`SELECT 
  district_id, district_name FROM district

`);
    res.status(200).json({
      message: "Sucesssfully retrieved all districts",
      data: rows,
    });
  } catch (error) {
    console.error("Failed to get all data", error);
  }
};
export const getBranchesByDistrict = async (req, res) => {
  try {
    const { district_id } = req.params;
    const [rows] = await db.query(
      `SELECT branch_id, branch_name, LOWER(REPLACE(branch_name,' ','-')) as branch_slug FROM branch WHERE district_id=?`,
      [district_id]
    );
    res.status(200).json({
      message: "Successfully retrieved branches",
      data: rows,
    });
  } catch (error) {
    console.error("Failed to get branches by district", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
// delete district
export const deleteDistrict = async (req, res) => {
  const { id } = req.params;

  try {
    const [existingDistrict] = await db.query(
      "SELECT district_id FROM district WHERE district_id = ?",
      [id]
    );

    if (existingDistrict.length === 0) {
      return res.status(404).json({
        message: "District does not exist",
      });
    }

    const [result] = await db.query(
      "DELETE FROM district WHERE district_id = ?",
      [id]
    );

    res.status(200).json({
      message: `District deleted successfully with id ${id}`,
    });
  } catch (error) {
    console.error("Failed to delete district", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};
// add branch
export const addBranch = async (req, res) => {
  try {
    const { branch_name, remarks, district_id } = req.body;
    const [existingDistrict] = await db.query(
      "SELECT * FROM district WHERE district_id=?",
      [district_id]
    );
    if (existingDistrict.length == 0) {
      return res.status(400).json({ message: "District does not exist" });
    }
    const [existingbranch] = await db.query(
      "SELECT* FROM branch WHERE branch_id=?",
      [branch_name]
    );
    if (existingbranch > 0) {
      return res.status(400).json({ message: "This branch already exists" });
    }

    await db.query(
      "INSERT INTO branch(branch_name,remarks,district_id) VALUES(?,?,?)",
      [branch_name, remarks, district_id]
    );
    res.status(201).json({ message: "Branch added Successfully" });
  } catch (error) {
    console.log("error", error);
  }
};
// get branch by district
export const getAllBranches = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT d.district_name,b.branch_id,b.branch_name,b.remarks FROM branch b LEFT JOIN district d ON b.district_id=d.district_id"
    );
    res.status(200).json({
      message: "sucessfully retrieved all branch name",
      data: rows,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
// delete branch
export const deleteBranch = async (req, res) => {
  const { id } = req.params;

  try {
    const [existingBranch] = await db.query(
      "SELECT branch_id FROM branch WHERE branch_id = ?",
      [id]
    );

    if (existingBranch.length === 0) {
      return res.status(404).json({
        message: "Branch does not exist",
      });
    }

    const [result] = await db.query("DELETE FROM branch WHERE branch_id = ?", [
      id,
    ]);

    res.status(200).json({
      message: `Branch deleted successfully with id ${id}`,
    });
  } catch (error) {
    console.error("Failed to delete branch", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};
// update branch
export const updateBranch = async (req, res) => {
  try {
    const { id } = req.params;
    const { branch_name, district_id, remarks } = req.body;

    const [existing] = await db.execute(
      "SELECT * FROM branch WHERE branch_id = ?",
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        message: `Branch not found with id ${id}`,
      });
    }

    const oldbranch = existing[0];
    const updatedBranchName = branch_name || oldbranch.branch_name;
    const updatedDistrictId = district_id || oldbranch.district_id;
    const updatedRemarks = remarks || oldbranch.remarks;

    if (district_id && district_id !== oldbranch.district_id) {
      const [districtExists] = await db.execute(
        "SELECT district_id FROM district WHERE district_id = ?",
        [district_id]
      );
      if (districtExists.length === 0) {
        return res.status(404).json({ message: "District does not exist" });
      }
    }

    if (branch_name && branch_name !== oldbranch.branch_name) {
      const [nameCheck] = await db.execute(
        "SELECT branch_id FROM branch WHERE branch_name = ? AND branch_id != ?",
        [branch_name, id]
      );
      if (nameCheck.length > 0) {
        return res.status(409).json({
          message: "Branch name already exists",
        });
      }
    }

    await db.execute(
      `UPDATE branch 
       SET branch_name = ?, district_id = ?, remarks = ?
       WHERE branch_id = ?`,
      [updatedBranchName, updatedDistrictId, updatedRemarks, id]
    );

    return res.status(200).json({
      message: "Branch updated successfully",
    });
  } catch (error) {
    console.log("Server error", error);
  }
};
export const getAllPDB = async (req, res) => {
  const { province_id, district_id } = req.query;
  console.log(req.query);
  try {
    let query = "";
    let params = [];

    if (province_id && !district_id) {
      // Get districts based on province_id
      query = "SELECT * FROM district WHERE province_id = ?";
      params = [province_id];
    } else if (district_id) {
      // Get branches based on district_id
      query = "SELECT * FROM branch WHERE district_id = ?";
      params = [district_id];
    } else {
      return res
        .status(400)
        .json({ message: "Please provide province_id or district_id" });
    }
    const [results] = await db.query(query, params);

    res.status(200).json({
      message: "Data fetched successfully",
      data: results,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
