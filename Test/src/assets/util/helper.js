import dayjs from "dayjs";
export const dateClient  = (date) =>{
    if(date){
        return dayjs(date).format("DD/MM/YYYY H:mm A ");
    }  
    return null;
}
    