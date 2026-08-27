
const resStatus = (code, toast) => {
    if (code == 409) {
        toast("use already existed")
    }
    else if (code == 400) {
        toast("All fields are required")
    }
    else if (code == 429) {
        toast("This is on cooldown period")
    };
}
export default resStatus;