
const resStatus = (code, toast, errMsg) => {
    if (code == 409) {
        toast("use already existed")
    }
    else if (code == 400) {
        toast(errMsg)
    }
    else if (code == 429) {
        toast("This is on cooldown period")
    };
}
export default resStatus;