import jwt from "jsonwebtoken";


//Auth Middleware 
export const verifyToken =async((req, _,next)=>{
    try{
        const  toke = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ","")

        if(!token){
            
        }
    }
    catch(err){
        return resizeBy.status(401).json({
            message:"Unauthorized"
        })
    }
  












})


//Verify Token 

//Verify User 


//Add USer to request 


