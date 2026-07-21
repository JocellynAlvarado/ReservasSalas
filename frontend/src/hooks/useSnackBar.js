import { useState } from "react";

export default function useSnackbar(){

    const [snackbar,setSnackbar] = useState({
        open:false,
        message:"",
        type:"success"
    });


    const showSnackbar = (
        message,
        type="success"
    ) => {

        setSnackbar({
            open:true,
            message,
            type
        });


        setTimeout(()=>{

            setSnackbar({
                open:false,
                message:"",
                type:"success"
            });

        },3000);

    };


    return {
        snackbar,
        showSnackbar
    };

}