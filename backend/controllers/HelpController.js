import { Help } from "../models/help.js"

const help = async (req, res) => {
    try {
        const { question } = req.body;
        console.log(req.user);
        
        
        if (!question) {
            return res.status(400).json({
                message: "Question is required",
                success: false
            });
        }
        const newHelp = new Help({
            question,
            createdBy: req.user?.id
        });
        await newHelp.save();
        res.status(201).json({ massage: "Resolve your problum in 24 Hours", success: true })
    } catch (err) {
        res.status(500).json({ massage: "internal server error", success: false })
    }
}

export { help }
