// import axios from "axios";
import axios from 'axios';
import config from "./config";
import { profileStore } from '../Page/Store/profileStore';
export const request=  (url="" ,method= "",data= "" )=>{
     let { access_token } = profileStore.getState();                     
    console.log("Token នៅក្នុង Request:", access_token);
    return axios ({
        url:config.base_url+url,
        method : method,
        data :data,
        headers : {
            Accept : "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${access_token}`
        } ,
    }
    ).then(res=>{
        return res.data;
    }).catch((error)=>{
        // console.log(error);
        // throw error; 
        const response = error.response;
        if(response){
            const status = response.status;
            const data = response.data;
            let errors = {};
           if (data && data.errors) {
                Object.keys(data.errors).forEach((key, index) => {
                    errors[key] = {
                        help: data.errors[key][0], // get error message
                        validateStatus: "error",
                        hasFeedback: true,
                    };
                });
            }
        // let formErrors = {};
        // errors = {
        //     name: {
        //         validateStatus: "error",
        //         help:  "Name is required ",   
        //         hasFeedback: true,
        // }
            return {
                status: status,
                errors: errors,
            };
        }
        
    })
};