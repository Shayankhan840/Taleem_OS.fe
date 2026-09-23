
const resStatus = (code, toast, errMsg, setLoader) => {
    if (code == 409) {
        return toast("use already existed")
        setLoader(false);
    }
    else if (code == 400) {
        return toast(errMsg)
        setLoader(false);
    }
    else if (code == 429) {
        return toast("This is on cooldown period")
        setLoader(false);
    };
}
export default resStatus;