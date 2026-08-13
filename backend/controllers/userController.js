const User = require("../models/user");


// ==================== UPDATE PROFILE ====================

const updateProfile = async (req, res) => {
    try {

        const {
            userId,
            age,
            height,
            weight,
            goal,
            fitnessLevel,
            workoutDays
        } = req.body;

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User ID is required"
            });
        }

        const user = await User.findByIdAndUpdate(
            userId,
            {
                age,
                height,
                weight,
                goal,
                fitnessLevel,
                workoutDays
            },
            {
                new: true
            }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.json({
            success: true,
            message: "Profile updated successfully",
            user: {
                id: user._id.toString(),
                name: user.name,
                email: user.email,
                age: user.age,
                height: user.height,
                weight: user.weight,
                goal: user.goal,
                fitnessLevel: user.fitnessLevel,
                workoutDays: user.workoutDays
            }
        });

    } catch (error) {

        console.error("Update profile error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// ==================== GET PROFILE ====================

const getProfile = async (req, res) => {
    try {

        const user = await User.findById(
            req.params.id
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.json({
            success: true,
            user: {
                id: user._id.toString(),
                name: user.name,
                email: user.email,
                age: user.age,
                height: user.height,
                weight: user.weight,
                goal: user.goal,
                fitnessLevel: user.fitnessLevel,
                workoutDays: user.workoutDays
            }
        });

    } catch (error) {

        console.error("Get profile error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


module.exports = {
    updateProfile,
    getProfile
};