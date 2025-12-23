import jwt from 'jsonwebtoken';


const Auth = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
        return res.status(401).json({ message: 'Access Denied. No token provided.' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        // console.log(req.user.id);
        // req.user = await User.findById(decoded.id); 
        // console.log(req.user);
        

        next();
    } catch (error) {
        res.status(400).json({ message: 'Invalid token.' });
    }
};

export { Auth };