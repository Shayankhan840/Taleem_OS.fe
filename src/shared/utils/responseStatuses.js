
const resStatus = (code, toast, errMsg) => {
    if (code == 409) {
        return toast("use already existed")
        
    }
    else if (code == 400) {
        return toast(errMsg)
    }
    else if (code == 429) {
        return toast("This is on cooldown period")
    };
}
export default resStatus;