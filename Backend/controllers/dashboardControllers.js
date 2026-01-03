export async function dashboardCheck(req,res)
{
    // Add user information to verify token is being processed
    const userData = {
        userId: req.user.id,
        userEmail: req.user.email,
        tokenInfo: {
            iat: req.user.iat,
            exp: req.user.exp
        }
    };

    res.status(200).json({
        msg: 'Success',
        user: userData
    });
}