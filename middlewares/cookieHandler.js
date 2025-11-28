const AUTH_TOKEN_COOKIE = 'auth';

const oneYear = 365 * 24 * 60 * 60 * 1000;
 const expirationDate = new Date(Date.now()+oneYear);

const cookieHandler = (res,token)=>{
    res.cookie(AUTH_TOKEN_COOKIE,token,{
        httpOnly:true,
        secure:false,
        sameSite:"strict",
        expires:expirationDate,
    });
};

export default cookieHandler;